"use client";

import Image from "next/image";
import * as m from "framer-motion/m";
import { Section } from "@/components/section";
import { InviteLink } from "@/components/ui/invite-link";
import { easeOutQuart } from "@/lib/animation";
import { siteConfig } from "@/lib/config";
import { cn } from "@/lib/utils";
import { useHydratedReducedMotion } from "@/lib/use-hydrated-reduced-motion";

/** A two-person handoff: one phone shows the code, the other types it in. */
export function Pairing() {
  const reduceMotion = useHydratedReducedMotion();
  const { title, description, screens } = siteConfig.pairing;

  return (
    <Section id="pairing">
      <div className="flex flex-col items-center text-center">
        <h2 className="type-display-2 text-foreground">{title}</h2>
        <p className="mt-5 max-w-[44ch] type-lead text-foreground/75">
          {description}
        </p>
        <div className="mt-3">
          <InviteLink />
        </div>

        {/* The two phones come together once, the way the two people do. */}
        <div className="mt-10 flex w-full justify-center gap-4 sm:gap-8">
          {screens.map((screen, i) => (
            <m.figure
              key={screen.caption}
              initial={{
                transform: `translateX(${i === 0 ? -20 : 20}px)`,
              }}
              // reduced motion: already together, long before anyone scrolls here
              animate={
                reduceMotion ? { transform: "translateX(0px)" } : undefined
              }
              whileInView={{ transform: "translateX(0px)" }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{
                duration: reduceMotion ? 0 : 0.5,
                ease: easeOutQuart,
              }}
              className="w-full max-w-[160px] sm:max-w-[230px]"
            >
              <div className="aspect-[1320/2868] overflow-hidden rounded-[24px] border border-border bg-background shadow-[var(--paper-shadow)] sm:rounded-[34px]">
                {(["light", "dark"] as const).map((theme) => (
                  <Image
                    key={theme}
                    src={theme === "light" ? screen.src : screen.srcDark}
                    alt={screen.alt}
                    width={1320}
                    height={2868}
                    sizes="(min-width: 640px) 230px, 160px"
                    className={cn(
                      "h-full w-full object-cover",
                      theme === "light" ? "dark:hidden" : "hidden dark:block"
                    )}
                    draggable={false}
                  />
                ))}
              </div>
              <figcaption className="mt-4 type-caption text-muted-foreground">
                {screen.caption}
              </figcaption>
            </m.figure>
          ))}
        </div>
      </div>
    </Section>
  );
}
