import { FooterWordmark } from "@/components/footer-wordmark";
import { siteConfig } from "@/lib/config";
import Link from "next/link";

export function Footer() {
  const { links, copyright, attribution } = siteConfig.footer;
  const linkClass =
    "inline-block py-2.5 text-foreground/85 underline decoration-border underline-offset-4 transition-colors hover:text-primary hover:decoration-primary";

  return (
    <footer className="border-t border-border">
      <div className="container-page px-6 pt-12 pb-[max(2rem,env(safe-area-inset-bottom))] lg:px-10 lg:pt-16">
        <ul className="flex flex-col gap-x-8 sm:flex-row sm:flex-wrap">
          {links.map((link) => (
            <li key={link.label}>
              {link.href.startsWith("/") ? (
                <Link href={link.href} className={linkClass}>
                  {link.label}
                </Link>
              ) : (
                <a
                  href={link.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className={linkClass}
                >
                  {link.label}
                </a>
              )}
            </li>
          ))}
        </ul>

        <div className="mt-8 lg:mt-12">
          <FooterWordmark text={siteConfig.name} />
        </div>

        <div className="mt-6 flex flex-col gap-1 type-caption text-muted-foreground sm:flex-row sm:justify-between">
          <span>{copyright}</span>
          <span>{attribution}</span>
        </div>
      </div>
    </footer>
  );
}
