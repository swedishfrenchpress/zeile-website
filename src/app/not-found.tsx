import Link from "next/link";
import { Drawing } from "@/components/mockups/drawings";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata = {
  title: "zeile: page not found",
};

export default function NotFound() {
  return (
    <main className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-6 py-16 text-center lg:px-10">
      {/* the missing page, as a little doodle card someone left behind */}
      <div className="relative flex size-44 -rotate-2 items-center justify-center rounded-note border border-rose-hairline bg-canvas-white p-5 shadow-[var(--paper-shadow)]">
        <Drawing name="cat" className="h-full w-full" />
      </div>

      <h1 className="mt-8 type-display-2 text-foreground">
        This page wandered off.
      </h1>
      <p className="mt-5 max-w-[44ch] type-lead text-foreground/75">
        Maybe the cat knocked it over. Everything else is right where it
        should be.
      </p>

      <div className="mt-10">
        <Link
          href="/"
          className={cn(buttonVariants({ variant: "primary", size: "lg" }))}
        >
          Back to zeile
        </Link>
      </div>
    </main>
  );
}
