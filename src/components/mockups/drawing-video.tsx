"use client";

import Image from "next/image";
import { useEffect, useEffectEvent, useRef, useState } from "react";
import { cn } from "@/lib/utils";

export interface DrawingVideoConfig {
  light: { src: string };
  dark: { src: string };
  poster: string;
  posterDark: string;
  finalPoster: string;
  finalPosterDark: string;
  alt: string;
}

export function DrawingVideo({
  video,
  theme,
  still,
  playbackRate = 1,
  onEnded,
  onPlaybackUnavailable,
  className,
}: {
  video: DrawingVideoConfig;
  theme?: "light" | "dark";
  /** skip playback and show the last frame */
  still: boolean;
  playbackRate?: number;
  onEnded?: () => void;
  onPlaybackUnavailable?: () => void;
  className?: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playingSource, setPlayingSource] = useState<string | null>(null);
  // iPhones in Low Power Mode refuse autoplay; show the finished drawing then,
  // so it still matches the widget beside it
  const [blocked, setBlocked] = useState(false);
  const notifyPlaybackUnavailable = useEffectEvent(() => {
    setBlocked(true);
    onPlaybackUnavailable?.();
  });

  useEffect(() => {
    const videoElement = videoRef.current;
    if (!videoElement || still || !theme) return;

    videoElement.defaultPlaybackRate = playbackRate;
    videoElement.playbackRate = playbackRate;
    videoElement.play().catch(notifyPlaybackUnavailable);
  }, [playbackRate, still, theme]);

  const source = theme === "dark" ? video.dark : video.light;
  const finalPoster =
    theme === "dark" ? video.finalPosterDark : video.finalPoster;
  const firstPoster = theme === "dark" ? video.posterDark : video.poster;
  const poster = blocked ? finalPoster : firstPoster;
  const imageSizes = "(min-width: 1024px) 310px, (min-width: 640px) 270px, 250px";

  return (
    <div
      role="img"
      aria-label={video.alt}
      className={cn(
        "relative aspect-[83/180] w-full max-w-[260px] overflow-hidden rounded-[40px] bg-background",
        className
      )}
    >
      {still && theme ? (
        <Image
          src={finalPoster}
          alt=""
          width={498}
          height={1080}
          sizes={imageSizes}
          loading="eager"
          className="h-full w-full object-cover"
          draggable={false}
        />
      ) : still ? (
        <>
          <Image
            src={video.finalPoster}
            alt=""
            width={498}
            height={1080}
            sizes={imageSizes}
            loading="eager"
            className="h-full w-full object-cover dark:hidden"
            draggable={false}
          />
          <Image
            src={video.finalPosterDark}
            alt=""
            width={498}
            height={1080}
            sizes={imageSizes}
            loading="eager"
            className="hidden h-full w-full object-cover dark:block"
            draggable={false}
          />
        </>
      ) : !theme ? (
        <>
          <Image
            src={video.poster}
            alt=""
            width={498}
            height={1080}
            sizes={imageSizes}
            loading="eager"
            className="h-full w-full object-cover dark:hidden"
            draggable={false}
          />
          <Image
            src={video.posterDark}
            alt=""
            width={498}
            height={1080}
            sizes={imageSizes}
            loading="eager"
            className="hidden h-full w-full object-cover dark:block"
            draggable={false}
          />
        </>
      ) : (
        <>
          <Image
            src={poster}
            alt=""
            width={498}
            height={1080}
            sizes={imageSizes}
            loading="eager"
            className={cn(
              "pointer-events-none absolute inset-0 z-10 h-full w-full object-cover transition-opacity duration-200",
              playingSource === source.src && "opacity-0"
            )}
            draggable={false}
          />
          <video
            ref={videoRef}
            className="h-full w-full object-cover"
            muted
            playsInline
            preload="metadata"
            autoPlay
            onPlaying={() => setPlayingSource(source.src)}
            onEnded={onEnded}
            onError={() => {
              setBlocked(true);
              onPlaybackUnavailable?.();
            }}
            aria-hidden
            tabIndex={-1}
          >
            <source src={source.src} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </>
      )}
    </div>
  );
}
