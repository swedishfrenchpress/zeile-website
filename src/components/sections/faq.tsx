import { Section } from "@/components/section";
import { AccordionItem } from "@/components/ui/accordion";
import { siteConfig } from "@/lib/config";

export function FAQ() {
  return (
    <Section id="faq">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,0.6fr)_minmax(0,1fr)] lg:gap-20">
        <h2 className="type-display-2 text-foreground">Questions, answered.</h2>
        <div className="border-t border-border">
          {siteConfig.faqs.map((faq) => (
            <AccordionItem key={faq.question} question={faq.question}>
              {faq.answer}
            </AccordionItem>
          ))}
        </div>
      </div>
    </Section>
  );
}
