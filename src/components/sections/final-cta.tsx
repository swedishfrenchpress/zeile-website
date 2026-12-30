import { Section } from "@/components/section";
import { DrawingPlayground } from "@/components/mockups/drawing-playground";
import { DownloadCtas } from "@/components/ui/download-ctas";
import { siteConfig } from "@/lib/config";

/** The visitor draws something, sees it land on a widget, and can go get it. */
export function FinalCta() {
  const { title, description } = siteConfig.finalCta;

  return (
    <Section id="final-cta">
      <DrawingPlayground
        heading={
          <>
            <h2 className="type-display-2 text-foreground">{title}</h2>
            <p className="mt-5 max-w-[42ch] type-lead text-foreground/75">
              {description}
            </p>
          </>
        }
        download={<DownloadCtas align="start" />}
      />
    </Section>
  );
}
