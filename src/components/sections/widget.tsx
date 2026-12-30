"use client";

import { Section } from "@/components/section";
import { HomeScreenVideo } from "@/components/mockups/home-screen-video";
import { siteConfig } from "@/lib/config";
import { useHydratedReducedMotion } from "@/lib/use-hydrated-reduced-motion";

export function Widget() {
  const reduceMotion = useHydratedReducedMotion();
  const { title, description, video } = siteConfig.widget;

  return (
    <Section id="widget">
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="max-w-[36rem] lg:order-last">
          <h2 className="type-display-2 text-foreground">{title}</h2>
          <p className="mt-5 max-w-[42ch] type-lead text-foreground/75">
            {description}
          </p>
        </div>

        <div className="flex justify-center">
          <HomeScreenVideo {...video} reduceMotion={reduceMotion} />
        </div>
      </div>
    </Section>
  );
}
