"use client";

import Image from "next/image";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import * as m from "framer-motion/m";

/**
 * A CSS recreation of the zeile Home Screen widget (ZeileWidgetView): blush
 * paper, a soft rose bloom by the heart, "from <name>" in the rounded voice,
 * and the drawing on its white card. The heart pops once when an animated
 * widget arrives; the card itself never changes size.
 */

export function HeartMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 21.35c-.4 0-.79-.14-1.1-.42C7.14 17.56 2.5 13.74 2.5 9.3 2.5 6.42 4.77 4.1 7.6 4.1c1.7 0 3.31.83 4.4 2.2a5.62 5.62 0 0 1 4.4-2.2c2.83 0 5.1 2.32 5.1 5.2 0 4.44-4.64 8.26-8.4 11.63-.31.28-.7.42-1.1.42Z" />
    </svg>
  );
}

interface WidgetCardProps {
  sender: string;
  /** when it arrived; left out while nothing has */
  timestamp?: string | null;
  /** a live drawing (e.g. the visitor's own strokes) on the white card */
  art?: ReactNode;
  /** a real drawing export, used when there is no `art` */
  image?: {
    src: string;
    srcDark?: string;
    alt: string;
    altDark?: string;
    width: number;
    height: number;
  };
  size?: "small" | "medium";
  /** pop the heart as the widget arrives */
  animate?: boolean;
  className?: string;
}

export function WidgetCard({
  sender,
  timestamp,
  art,
  image,
  size = "medium",
  animate = false,
  className,
}: WidgetCardProps) {
  const compact = size === "small";

  const body = art ? (
    <div className="flex aspect-square h-full max-h-full items-center justify-center overflow-hidden rounded-[12px] border border-border bg-canvas-white">
      {art}
    </div>
  ) : image ? (
      <div className="flex h-full w-full items-center justify-center rounded-[12px] border border-border bg-canvas-white p-1.5">
        <Image
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          sizes={compact ? "192px" : "320px"}
          className={cn(
            "h-full w-full object-contain",
            image.srcDark && "dark:hidden"
          )}
          draggable={false}
        />
        {image.srcDark && (
          <Image
            src={image.srcDark}
            alt={image.altDark ?? image.alt}
            width={image.width}
            height={image.height}
            sizes={compact ? "192px" : "320px"}
            className="hidden h-full w-full object-contain dark:block"
            draggable={false}
          />
        )}
      </div>
    ) : null;

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-[22px] border border-black/[0.05] bg-widget-paper shadow-[var(--paper-shadow)] dark:border-white/[0.07]",
        // both sizes are square — the real widget is a square on the Home
        // Screen, and the hero shows it true to shape, just bigger
        compact ? "aspect-square rounded-[18px] p-4" : "aspect-square p-4 sm:p-6",
        className
      )}
    >
      {/* the rose bloom, top-left by the heart — the widget's one flourish */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 14% 0%, var(--rose-wash), transparent 58%)",
        }}
      />

      <div className="relative flex h-full flex-col">
        <div className={cn("flex items-center gap-1.5", compact && "gap-1")}>
          <m.span
            className="inline-flex shrink-0 text-primary"
            initial={animate ? { opacity: 0, transform: "scale(0.8)" } : false}
            animate={{ opacity: 1, transform: "scale(1)" }}
            transition={
              animate
                ? { type: "spring", bounce: 0.25, duration: 0.4, delay: 0.15 }
                : { duration: 0 }
            }
          >
            <HeartMark className={compact ? "size-3" : "size-3.5"} />
          </m.span>
          <span
            className={cn(
              "min-w-0 truncate font-display font-bold text-primary",
              compact ? "text-xs" : "text-sm"
            )}
          >
            from {sender}
          </span>
          {timestamp && (
            <span
              className={cn(
                "ml-auto shrink-0 whitespace-nowrap pl-2 font-medium text-muted-foreground",
                compact ? "text-[10px]" : "text-xs"
              )}
            >
              {timestamp}
            </span>
          )}
        </div>

        <div className={cn("relative flex-1", compact ? "mt-2" : "mt-3")}>
          <div
            className={cn(
              "absolute inset-0 flex items-center",
              image && "justify-center"
            )}
          >
            {body}
          </div>
        </div>
      </div>
    </div>
  );
}
