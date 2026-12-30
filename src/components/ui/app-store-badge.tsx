import { Icons } from "@/components/icons";
import { cn } from "@/lib/utils";

/** The App Store download link, on a hand-cut piece of rose paper. */
export function AppStoreBadge({
  href,
  className,
}: {
  href: string;
  className?: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer noopener"
      aria-label="Download zeile on the App Store"
      className={cn(
        "group relative isolate inline-flex select-none h-[4.25rem] shrink-0 items-center justify-center gap-3 px-7 text-primary-foreground transition-[scale] duration-[160ms] ease-out-quart active:scale-[0.97] motion-reduce:active:scale-100",
        className
      )}
    >
      <svg
        aria-hidden="true"
        viewBox="8 2 243 80"
        preserveAspectRatio="none"
        className="absolute inset-0 -z-10 h-full w-full overflow-visible"
      >
        <path
          d="M14 10 C43 3 80 6 117 4 C164 2 217 3 246 10 C254 23 253 56 246 71 C217 79 177 77 136 80 C91 82 43 79 12 71 C5 57 7 25 14 10 Z"
          className="fill-primary transition-[fill] duration-[160ms] group-hover:fill-[color-mix(in_srgb,var(--rose)_90%,var(--foreground))]"
        />
      </svg>
      <Icons.apple
        className="size-8 -translate-y-px shrink-0"
        aria-hidden="true"
      />
      <span className="flex flex-col items-start gap-1 type-button leading-none whitespace-nowrap">
        <span className="text-xs leading-none">Download on the</span>
        <span className="text-[1.375rem] font-extrabold leading-none tracking-[-0.02em]">
          App Store
        </span>
      </span>
    </a>
  );
}
