import { Subpage } from "@/components/subpage";
import { CopyEmail } from "@/components/ui/copy-email";
import { siteConfig } from "@/lib/config";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "zeile: contact",
  description:
    "Questions, bugs, or just saying hi: how to reach the person behind zeile.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <Subpage
      title="Say hi."
      intro={
        <p>
          Found a bug, have a question, or just want to talk? Write to me at{" "}
          <CopyEmail
            email={siteConfig.links.email}
            className="text-foreground underline decoration-primary decoration-2 underline-offset-4 transition-colors hover:text-primary"
          />{" "}
          and I&rsquo;ll get back to you.
        </p>
      }
    />
  );
}
