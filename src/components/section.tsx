import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

/** A page section: the shared container width and vertical rhythm. */
export function Section({
  id,
  className,
  children,
}: {
  id?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section id={id}>
      <div
        className={cn(
          "container-page px-6 py-[var(--section-y-base)] lg:px-10",
          className
        )}
      >
        {children}
      </div>
    </section>
  );
}
