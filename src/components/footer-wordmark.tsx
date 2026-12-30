"use client";

import { easeOutQuart } from "@/lib/animation";
import { useHydratedReducedMotion } from "@/lib/use-hydrated-reduced-motion";
import * as m from "framer-motion/m";
import { useState } from "react";

/** The wordmark, with a doodled cat hiding behind it. */
export function FooterWordmark({ text }: { text: string }) {
  const reduceMotion = useHydratedReducedMotion();
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [tapped, setTapped] = useState(false);
  const catIsVisible = hovered || focused || tapped;

  return (
    <button
      type="button"
      aria-pressed={tapped}
      aria-label={tapped ? "Hide the doodled cat" : "Reveal a doodled cat"}
      // a tap also fires enter and focus; only a mouse or the keyboard should
      // count here, or the cat would stay out after the second tap
      onPointerEnter={(event) => setHovered(event.pointerType === "mouse")}
      onPointerLeave={() => setHovered(false)}
      onFocus={(event) =>
        setFocused(event.currentTarget.matches(":focus-visible"))
      }
      onBlur={() => setFocused(false)}
      onClick={() => setTapped((current) => !current)}
      className="relative block w-full cursor-pointer text-left"
    >
      <m.span
        // the preference is only known after hydration; a fresh start puts the
        // cat in its resting place instead of leaving it where it would rise from
        key={reduceMotion ? "still" : "rising"}
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[12%] left-[14%] z-0 w-[clamp(3.5rem,8vw,7rem)] text-[var(--doodle-charcoal)]"
        initial={false}
        animate={
          catIsVisible
            ? { opacity: 0.42, transform: "translateY(-42%) rotate(-7deg)" }
            : {
                opacity: 0,
                // reduced motion: the cat stays put and only fades
                transform: reduceMotion
                  ? "translateY(-42%) rotate(-7deg)"
                  : "translateY(20%) rotate(3deg)",
              }
        }
        transition={{
          duration: reduceMotion ? 0.15 : 0.24,
          ease: easeOutQuart,
        }}
      >
        <svg viewBox="0 0 100 100" fill="none" className="h-auto w-full">
          <path
            d="M30 46 L24 18 L40 32 C46 28, 54 28, 60 32 L76 18 L70 46 C78 58, 79 74, 72 86 L28 86 C21 74, 22 58, 30 46 Z M72 84 C90 84, 92 64, 79 60"
            stroke="currentColor"
            strokeWidth={7}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </m.span>
      <span className="type-wordmark relative z-10 block lowercase text-primary select-none">
        {text}
      </span>
    </button>
  );
}
