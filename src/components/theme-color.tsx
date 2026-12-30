"use client";

import { useTheme } from "next-themes";
import { useEffect } from "react";
import { THEME_COLORS } from "@/lib/config";

/**
 * The browser bars follow the phone's own setting through the two theme-color
 * tags. Once someone uses the site's toggle, both tags have to follow that
 * instead, or a dark page sits under a white bar.
 */
export function ThemeColor() {
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    if (resolvedTheme !== "light" && resolvedTheme !== "dark") return;
    const color = THEME_COLORS[resolvedTheme];

    const apply = () => {
      document
        .querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]')
        .forEach((tag) => {
          if (tag.content !== color) tag.content = color;
        });
    };
    apply();

    // Next puts fresh tags in the head after each navigation
    const observer = new MutationObserver(apply);
    observer.observe(document.head, { childList: true });
    return () => observer.disconnect();
  }, [resolvedTheme]);

  return null;
}
