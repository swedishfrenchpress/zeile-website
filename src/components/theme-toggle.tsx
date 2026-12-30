"use client";

import { cn } from "@/lib/utils";
import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";

const emptySubscribe = () => () => {};

/**
 * Two-state light/dark switch. Until first use the site follows
 * prefers-color-scheme; a click stores an explicit override. CSS picks the
 * icon, so it is right before hydration and changes with the page.
 */
export function ThemeToggle({ className }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme();
  // The active theme is unknowable server-side, so the label waits for it.
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const isDark = mounted && resolvedTheme === "dark";
  const label = `Switch to ${isDark ? "light" : "dark"} theme`;

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={label}
      title={label}
      className={cn(
        "inline-flex size-11 items-center justify-center text-foreground/70 transition-[color,scale] duration-[160ms] ease-out-quart hover:text-foreground active:scale-95 motion-reduce:active:scale-100",
        className
      )}
    >
      <span
        aria-hidden="true"
        className="block size-6 [&_path]:stroke-current [&_path]:stroke-[1.9] [&_path]:[stroke-linecap:round] [&_path]:[stroke-linejoin:round]"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className="size-6 dark:hidden"
        >
          <path d="M12 6.7 C15 6.5 17.3 8.8 17.2 11.8 C17.1 14.8 14.9 17.2 11.9 17.2 C8.9 17.1 6.7 14.9 6.8 11.9 C6.9 9 9.1 6.8 12 6.7 Z M12 1.8 L12 4 M12 20 L12 22.2 M1.8 12 L4 12 M20 12 L22.2 12 M4.7 4.7 L6.2 6.2 M17.8 17.8 L19.3 19.3 M19.3 4.7 L17.8 6.2 M6.2 17.8 L4.7 19.3" />
        </svg>
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className="hidden size-6 dark:block"
        >
          <path d="M16.8 16.7 C12.2 17.7 7.9 14.4 7.7 9.8 C7.6 7.2 8.8 5.1 10.7 3.7 C6.1 4.4 3.1 8.2 3.6 12.7 C4.1 17.2 8.1 20.4 12.7 19.9 C14.8 19.7 16.6 18.5 17.8 16.9 C17.5 16.9 17.2 16.8 16.8 16.7 Z" />
        </svg>
      </span>
    </button>
  );
}
