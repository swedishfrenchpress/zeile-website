"use client";

import { AnimatePresence } from "framer-motion";
import * as m from "framer-motion/m";
import { useTheme } from "next-themes";
import { useState, useSyncExternalStore } from "react";
import { DrawingVideo } from "@/components/mockups/drawing-video";
import { WidgetCard } from "@/components/mockups/widget-card";
import { DownloadCtas } from "@/components/ui/download-ctas";
import { easeOutQuart } from "@/lib/animation";
import { siteConfig } from "@/lib/config";
import { useHydratedReducedMotion } from "@/lib/use-hydrated-reduced-motion";

const emptySubscribe = () => () => {};

/** The phone sends a drawing, then steps aside as it lands on the widget. */
function HeroMediaSequence({
  theme,
  reduceMotion,
  complete,
  onComplete,
}: {
  theme?: "light" | "dark";
  reduceMotion: boolean;
  complete: boolean;
  onComplete: () => void;
}) {
  // Mounted after the drawing already landed (someone switched theme): go
  // straight to the end instead of playing it all again.
  const [alreadyLanded] = useState(complete);
  const still = reduceMotion || alreadyLanded;
  const { drawingVideo, finalWidgetImage, sender } = siteConfig.hero;
  const landing = {
    duration: reduceMotion ? 0 : 0.5,
    ease: easeOutQuart,
  };

  return (
    <div className="relative mx-auto h-[480px] w-full max-w-[320px] sm:h-[540px] sm:max-w-[440px] min-[900px]:h-[min(640px,calc(100svh-10rem))] min-[900px]:max-w-[520px] lg:h-[min(680px,calc(100svh-9rem))] lg:max-w-[620px]">
      <div className="absolute top-0 left-1/2 z-10 w-[210px] -translate-x-1/2 sm:w-[250px] min-[900px]:w-[clamp(240px,34svh,300px)] lg:w-[clamp(250px,34svh,310px)]">
        <m.div
          initial={false}
          // full transform strings run on the compositor; framer-motion 11
          // animates the x/y/rotate shorthands on the main thread
          animate={{
            transform: complete
              ? "translateX(-14%) rotate(-2deg)"
              : "translateX(0%) rotate(0deg)",
          }}
          transition={landing}
          className="origin-bottom"
        >
          <DrawingVideo
            video={drawingVideo}
            theme={theme}
            still={still}
            onEnded={onComplete}
            onPlaybackUnavailable={onComplete}
            className="max-w-none border border-border shadow-[var(--paper-shadow)]"
          />
        </m.div>
      </div>

      <AnimatePresence initial={false}>
        {complete && (
          <m.div
            key="completed-widget"
            initial={
              reduceMotion
                ? false
                : {
                    opacity: 0,
                    transform: "translateY(48px) scale(0.96) rotate(0deg)",
                  }
            }
            animate={{
              opacity: 1,
              transform: "translateY(0px) scale(1) rotate(4deg)",
            }}
            transition={landing}
            className="absolute top-[210px] right-0 z-20 w-[155px] sm:top-[260px] sm:w-[200px] min-[900px]:top-[42%] min-[900px]:w-[clamp(200px,29svh,260px)] lg:w-[clamp(210px,30svh,280px)]"
          >
            <WidgetCard
              timestamp="now"
              sender={sender}
              image={finalWidgetImage}
              size="medium"
              animate={!still}
              className="w-full text-left"
            />
          </m.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function HeroMedia({ reduceMotion }: { reduceMotion: boolean }) {
  const { resolvedTheme } = useTheme();
  // Lives above the keyed sequence so a theme switch can't undo the landing.
  const [landed, setLanded] = useState(false);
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
    <HeroMediaSequence
      key={theme ?? "unresolved"}
      theme={theme}
      reduceMotion={reduceMotion}
      complete={reduceMotion || landed}
      onComplete={() => setLanded(true)}
    />
  );
}

export function Hero() {
  const reduceMotion = useHydratedReducedMotion();
  const { headline } = siteConfig.hero;

  return (
    <section id="hero" className="overflow-hidden">
      <div className="container-page px-6 pt-10 pb-12 sm:pt-14 sm:pb-16 min-[900px]:py-12 lg:px-10 lg:py-14">
        <div className="grid items-center gap-8 sm:gap-10 min-[900px]:grid-cols-[minmax(0,1fr)_minmax(400px,1fr)] min-[900px]:gap-4 lg:grid-cols-[minmax(0,0.9fr)_minmax(480px,1.1fr)] lg:gap-6">
          {/* Headline, tagline and download render sharp on the server: the
              hero's one authored moment is the drawing landing on the widget. */}
          <div className="flex min-w-0 flex-col items-center text-center min-[900px]:items-start min-[900px]:text-left">
            <h1 className="max-w-[9ch] type-display-1 text-foreground">
              {headline}
            </h1>
            <p className="mt-5 max-w-[36ch] type-lead text-foreground/75 sm:mt-7">
              {siteConfig.tagline}
            </p>
            <DownloadCtas
              id="hero-download"
              align="start"
              className="mt-8 min-[900px]:mt-9"
            />
          </div>

          <HeroMedia reduceMotion={reduceMotion} />
        </div>
      </div>
    </section>
  );
}
