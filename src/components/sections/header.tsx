"use client";

import { Logo } from "@/components/logo";
import { ThemeToggle } from "@/components/theme-toggle";
import { buttonVariants } from "@/components/ui/button";
import { siteConfig } from "@/lib/config";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { useEffect, useState } from "react";

/**
 * A plain bar in the page's own color, with a hairline once content slides
 * under it. `ctaAfter` is the id of a download button already on the page: the
 * header keeps its own button back until that one is off screen, so there is
 * only ever one to choose.
 */
export function Header({ ctaAfter }: { ctaAfter?: string }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [showCta, setShowCta] = useState(!ctaAfter);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 4);

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const target = ctaAfter && document.getElementById(ctaAfter);
    if (!target) return;

    const observer = new IntersectionObserver(
      ([entry]) => setShowCta(!entry.isIntersecting),
      // the header itself covers the first 4rem
      { rootMargin: "-64px 0px 0px 0px" }
    );
    observer.observe(target);
    return () => observer.disconnect();
  }, [ctaAfter]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b bg-background pt-[env(safe-area-inset-top)] transition-[border-color] duration-200",
        isScrolled ? "border-border" : "border-transparent"
      )}
    >
      <div className="container-page flex h-16 items-center justify-between gap-4 px-6 lg:px-10">
        <Link
          href="/"
          title="zeile"
          className="flex h-11 shrink-0 items-center gap-2.5"
        >
          <Logo className="size-8 shrink-0" />
          <span className="font-display text-2xl font-extrabold leading-none text-primary">
            {siteConfig.name}
          </span>
        </Link>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <a
            href={siteConfig.links.appStore}
            target="_blank"
            rel="noreferrer noopener"
            aria-label="Get zeile on the App Store"
            inert={!showCta}
            className={cn(
              buttonVariants({ variant: "primary", size: "sm" }),
              "select-none transition-[opacity,background-color,scale]",
              !showCta && "scale-95 opacity-0 motion-reduce:scale-100"
            )}
          >
            {siteConfig.cta}
          </a>
          <ThemeToggle className="-mr-2.5" />
        </div>
      </div>
    </header>
  );
}
