"use client";

import Image from "next/image";
import { useTheme } from "next-themes";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { cn } from "@/lib/utils";

const emptySubscribe = () => () => {};

export interface HomeScreenVideoSource {
  /** H.264 mp4 — universal support, incl. iOS Safari muted autoplay */
  src: string;
  /** optional VP9 webm, offered first for a smaller transfer where supported */
  srcWebm?: string;
}

/** The theme-swapped video pair + first-frame posters. Lives in config.tsx. */
export interface HomeScreenVideoConfig {
  light: HomeScreenVideoSource;
  dark: HomeScreenVideoSource;
  /** first-frame still shown before playback (light theme) */
  poster: string;
  posterDark: string;
  /** last-frame stills, the whole story for reduced motion */
  finalPoster: string;
  finalPosterDark: string;
  /** description of the recording; the wrapper carries role="img" */
  alt: string;
}

const MEDIA_CLASS = "h-full w-full select-none object-cover object-top";

/** Play the add-widget capture a touch faster than real time so it reads briskly. */
const PLAYBACK_RATE = 2;

function ThemedVideo({
  source,
  poster,
  finalPoster,
  played,
  onPlayed,
}: {
  source: HomeScreenVideoSource;
  poster: string;
  finalPoster: string;
  played: boolean;
  onPlayed: () => void;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  // iPhones in Low Power Mode refuse autoplay; show the widget already in place
  const [blocked, setBlocked] = useState(false);
  // mounted after it already played (someone switched theme): rest on the end
  const [alreadyPlayed] = useState(played);

  useEffect(() => {
    const v = ref.current;
    if (!v || alreadyPlayed) return;

    v.muted = true; // Safari autoplay policy: belt-and-braces alongside the attr

    // Only the active theme's clip is mounted. The observer keeps preload="none"
    // meaningful by deferring its transfer until the phone is actually in view;
    // changing theme remounts this element with the matching source.
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          v.currentTime = 0;
          v.playbackRate = PLAYBACK_RATE;
          v.play().catch((error: unknown) => {
            // scrolling away mid-load also rejects; only a refusal counts
            if (error instanceof DOMException && error.name === "NotAllowedError")
              setBlocked(true);
          });
        } else {
          v.pause();
          v.currentTime = 0;
        }
      },
      { threshold: 0.5 }
    );
    io.observe(v);

    // It explains one thing, once. After that it rests on the last frame.
    const stopWatching = () => io.disconnect();
    v.addEventListener("ended", stopWatching);
    return () => {
      io.disconnect();
      v.removeEventListener("ended", stopWatching);
    };
  }, [alreadyPlayed]);

  return (
    <>
      <Image
        src={blocked || alreadyPlayed ? finalPoster : poster}
        alt=""
        width={1320}
        height={2868}
        sizes="300px"
        className={cn(
          MEDIA_CLASS,
          "pointer-events-none absolute inset-0 z-10 transition-opacity duration-200",
          isPlaying && "opacity-0"
        )}
        draggable={false}
      />
      <video
        ref={ref}
        className={MEDIA_CLASS}
        muted
        playsInline
        preload="none"
        onPlaying={() => setIsPlaying(true)}
        onEnded={onPlayed}
        aria-hidden
        tabIndex={-1}
        draggable={false}
      >
        {source.srcWebm ? (
          <source src={source.srcWebm} type="video/webm" />
        ) : null}
        <source src={source.src} type="video/mp4" />
      </video>
    </>
  );
}

/**
 * The zeile widget being added to a real iPhone Home Screen — a screen recording
 * that mounts only the light-mode or dark-mode capture matching the site theme.
 * Reduced motion gets the last frame, with the widget already in place.
 */
export function HomeScreenVideo({
  light,
  dark,
  poster,
  posterDark,
  finalPoster,
  finalPosterDark,
  alt,
  reduceMotion,
}: HomeScreenVideoConfig & { reduceMotion: boolean }) {
  const { resolvedTheme } = useTheme();
  const [played, setPlayed] = useState(false);
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const theme = mounted
    ? resolvedTheme === "dark"
      ? "dark"
      : "light"
    : undefined;

  return (
    <div
      role="img"
      aria-label={alt}
      // Full iPhone screen capture (1320×2868) so the whole add-widget flow stays
      // visible — the "Add Widget" button sits near the bottom of the sheet. The
      // frame's aspect matches the capture, so object-cover never letterboxes.
      className="relative aspect-[1320/2868] w-full max-w-[300px] overflow-hidden rounded-[40px] border border-border bg-background shadow-[var(--paper-shadow)]"
    >
      {reduceMotion || !theme ? (
        <>
          <Image
            src={reduceMotion ? finalPoster : poster}
            alt=""
            width={1320}
            height={2868}
            sizes="300px"
            className={`${MEDIA_CLASS} dark:hidden`}
            draggable={false}
          />
          <Image
            src={reduceMotion ? finalPosterDark : posterDark}
            alt=""
            width={1320}
            height={2868}
            sizes="300px"
            className={`hidden ${MEDIA_CLASS} dark:block`}
            draggable={false}
          />
        </>
      ) : (
        <ThemedVideo
          key={theme}
          source={theme === "dark" ? dark : light}
          poster={theme === "dark" ? posterDark : poster}
          finalPoster={theme === "dark" ? finalPosterDark : finalPoster}
          played={played}
          onPlayed={() => setPlayed(true)}
        />
      )}
    </div>
  );
}
