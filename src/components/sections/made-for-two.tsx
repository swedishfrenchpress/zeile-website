import Image from "next/image";
import { Section } from "@/components/section";
import { siteConfig } from "@/lib/config";
import { cn } from "@/lib/utils";

/** The envelope the app seals every drawing in: a heart on the flap, no padlock. */
function SealedEnvelope({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 48 34"
      fill="none"
      className={cn("overflow-visible", className)}
    >
      <rect
        x="1.5"
        y="1.5"
        width="45"
        height="31"
        rx="4"
        className="fill-canvas-white stroke-foreground/25"
        strokeWidth="1.5"
      />
      <path
        d="M3 3.5 L24 19 L45 3.5"
        className="stroke-foreground/25"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        transform="translate(17.4 12.6) scale(0.55)"
        d="M12 21.2s-7.6-4.7-9.7-9.4C.8 8.4 3 4.4 6.8 4.4c2.2 0 3.7 1.2 5.2 3.1 1.5-1.9 3-3.1 5.2-3.1 3.8 0 6 4 4.5 7.4-2.1 4.7-9.7 9.4-9.7 9.4z"
        className="fill-primary"
      />
    </svg>
  );
}

/** Audience of one: real drawings from a History wall, and the privacy line. */
export function MadeForTwo() {
  const { title, content, privacy, drawings } = siteConfig.madeForTwo;

  return (
    <Section id="made-for-two">
      <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)] lg:gap-20">
        <div className="max-w-[36rem]">
          <h2 className="type-display-2 text-foreground">{title}</h2>
          <p className="mt-5 type-lead text-foreground/75">{content}</p>

          <div className="mt-8 flex items-start gap-4 border-t border-border pt-8">
            <SealedEnvelope className="mt-0.5 h-7 w-10 shrink-0" />
            <p className="type-body-lg text-foreground/75">
              <strong className="font-semibold text-foreground">
                {privacy.title}
              </strong>{" "}
              {privacy.description}
            </p>
          </div>
        </div>

        <ul className="grid grid-cols-3 gap-2 sm:gap-4">
          {drawings.map((drawing) => (
            <li
              key={drawing.src}
              className="overflow-hidden rounded-[14px] border border-border sm:rounded-note"
            >
              <Image
                src={drawing.src}
                alt={drawing.alt}
                width={508}
                height={508}
                sizes="(min-width: 1024px) 210px, 31vw"
                className="aspect-square h-auto w-full"
                draggable={false}
              />
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
