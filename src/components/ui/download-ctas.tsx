import { AppStoreBadge } from "@/components/ui/app-store-badge";
import { AppStoreQr } from "@/components/ui/app-store-qr";
import { siteConfig } from "@/lib/config";
import { cn } from "@/lib/utils";

/**
 * The App Store badge and its one-line reassurance, plus a QR code for people
 * reading on a computer. `align="start"` left-aligns it from 900px up.
 */
export function DownloadCtas({
  id,
  className,
  align = "center",
}: {
  id?: string;
  className?: string;
  align?: "center" | "start";
}) {
  const start = align === "start";

  return (
    <div
      id={id}
      className={cn(
        "flex flex-col items-center gap-3",
        start && "min-[900px]:items-start",
        className
      )}
    >
      <div className="flex items-center gap-8">
        <AppStoreBadge href={siteConfig.links.appStore} />
        <AppStoreQr />
      </div>
      <p className="type-caption text-center text-muted-foreground">
        {siteConfig.ctaNote}
      </p>
    </div>
  );
}
