import { siteConfig } from "@/lib/config";

/**
 * QR code for the App Store listing (29x29 modules, error level M), generated
 * once from APP_STORE_URL. Regenerate it if that address ever changes.
 */
const QR_PATH =
  "M0 0h7v1h-7zM9 0h1v1h-1zM12 0h2v1h-2zM17 0h3v1h-3zM22 0h7v1h-7zM0 1h1v1h-1zM6 1h1v1h-1zM12 1h2v1h-2zM15 1h1v1h-1zM17 1h1v1h-1zM20 1h1v1h-1zM22 1h1v1h-1zM28 1h1v1h-1zM0 2h1v1h-1zM2 2h3v1h-3zM6 2h1v1h-1zM8 2h1v1h-1zM10 2h1v1h-1zM13 2h1v1h-1zM15 2h1v1h-1zM20 2h1v1h-1zM22 2h1v1h-1zM24 2h3v1h-3zM28 2h1v1h-1zM0 3h1v1h-1zM2 3h3v1h-3zM6 3h1v1h-1zM8 3h1v1h-1zM10 3h1v1h-1zM13 3h1v1h-1zM15 3h3v1h-3zM19 3h1v1h-1zM22 3h1v1h-1zM24 3h3v1h-3zM28 3h1v1h-1zM0 4h1v1h-1zM2 4h3v1h-3zM6 4h1v1h-1zM8 4h1v1h-1zM10 4h1v1h-1zM12 4h1v1h-1zM15 4h1v1h-1zM18 4h3v1h-3zM22 4h1v1h-1zM24 4h3v1h-3zM28 4h1v1h-1zM0 5h1v1h-1zM6 5h1v1h-1zM8 5h1v1h-1zM10 5h1v1h-1zM13 5h3v1h-3zM18 5h1v1h-1zM20 5h1v1h-1zM22 5h1v1h-1zM28 5h1v1h-1zM0 6h7v1h-7zM8 6h1v1h-1zM10 6h1v1h-1zM12 6h1v1h-1zM14 6h1v1h-1zM16 6h1v1h-1zM18 6h1v1h-1zM20 6h1v1h-1zM22 6h7v1h-7zM8 7h5v1h-5zM15 7h2v1h-2zM19 7h2v1h-2zM0 8h1v1h-1zM2 8h5v1h-5zM9 8h2v1h-2zM12 8h4v1h-4zM17 8h1v1h-1zM19 8h1v1h-1zM22 8h5v1h-5zM1 9h5v1h-5zM13 9h1v1h-1zM16 9h1v1h-1zM19 9h4v1h-4zM24 9h1v1h-1zM28 9h1v1h-1zM3 10h1v1h-1zM6 10h5v1h-5zM12 10h5v1h-5zM18 10h1v1h-1zM20 10h1v1h-1zM22 10h2v1h-2zM0 11h2v1h-2zM4 11h1v1h-1zM7 11h1v1h-1zM9 11h1v1h-1zM13 11h3v1h-3zM18 11h2v1h-2zM21 11h2v1h-2zM24 11h2v1h-2zM27 11h1v1h-1zM1 12h1v1h-1zM5 12h2v1h-2zM9 12h3v1h-3zM13 12h2v1h-2zM17 12h1v1h-1zM23 12h1v1h-1zM25 12h2v1h-2zM2 13h4v1h-4zM8 13h3v1h-3zM14 13h1v1h-1zM16 13h1v1h-1zM19 13h6v1h-6zM28 13h1v1h-1zM4 14h1v1h-1zM6 14h3v1h-3zM11 14h1v1h-1zM15 14h2v1h-2zM18 14h1v1h-1zM21 14h1v1h-1zM24 14h3v1h-3zM1 15h3v1h-3zM5 15h1v1h-1zM7 15h2v1h-2zM14 15h1v1h-1zM16 15h1v1h-1zM18 15h3v1h-3zM24 15h1v1h-1zM27 15h1v1h-1zM0 16h2v1h-2zM3 16h4v1h-4zM8 16h1v1h-1zM10 16h4v1h-4zM17 16h3v1h-3zM23 16h1v1h-1zM25 16h2v1h-2zM0 17h2v1h-2zM4 17h2v1h-2zM10 17h1v1h-1zM12 17h1v1h-1zM14 17h1v1h-1zM17 17h3v1h-3zM22 17h3v1h-3zM26 17h1v1h-1zM28 17h1v1h-1zM0 18h1v1h-1zM2 18h1v1h-1zM4 18h1v1h-1zM6 18h2v1h-2zM11 18h7v1h-7zM20 18h2v1h-2zM24 18h1v1h-1zM26 18h1v1h-1zM0 19h1v1h-1zM2 19h1v1h-1zM7 19h1v1h-1zM9 19h2v1h-2zM12 19h1v1h-1zM15 19h2v1h-2zM20 19h2v1h-2zM24 19h1v1h-1zM27 19h1v1h-1zM0 20h1v1h-1zM5 20h2v1h-2zM8 20h5v1h-5zM15 20h1v1h-1zM17 20h1v1h-1zM20 20h5v1h-5zM26 20h3v1h-3zM8 21h1v1h-1zM12 21h2v1h-2zM16 21h2v1h-2zM20 21h1v1h-1zM24 21h5v1h-5zM0 22h7v1h-7zM11 22h5v1h-5zM17 22h4v1h-4zM22 22h1v1h-1zM24 22h3v1h-3zM0 23h1v1h-1zM6 23h1v1h-1zM8 23h2v1h-2zM12 23h2v1h-2zM15 23h2v1h-2zM18 23h3v1h-3zM24 23h1v1h-1zM28 23h1v1h-1zM0 24h1v1h-1zM2 24h3v1h-3zM6 24h1v1h-1zM8 24h2v1h-2zM11 24h1v1h-1zM14 24h1v1h-1zM17 24h1v1h-1zM20 24h5v1h-5zM26 24h2v1h-2zM0 25h1v1h-1zM2 25h3v1h-3zM6 25h1v1h-1zM8 25h2v1h-2zM12 25h1v1h-1zM16 25h1v1h-1zM18 25h1v1h-1zM23 25h1v1h-1zM25 25h4v1h-4zM0 26h1v1h-1zM2 26h3v1h-3zM6 26h1v1h-1zM8 26h1v1h-1zM11 26h1v1h-1zM15 26h2v1h-2zM19 26h2v1h-2zM22 26h6v1h-6zM0 27h1v1h-1zM6 27h1v1h-1zM10 27h3v1h-3zM14 27h2v1h-2zM20 27h2v1h-2zM23 27h3v1h-3zM27 27h1v1h-1zM0 28h7v1h-7zM8 28h1v1h-1zM10 28h1v1h-1zM14 28h1v1h-1zM17 28h1v1h-1zM19 28h1v1h-1zM21 28h1v1h-1zM24 28h1v1h-1zM26 28h1v1h-1z";

/**
 * zeile only runs on iPhone and iPad, so someone reading on a computer needs a
 * way to carry the link over. Shown only where there's a mouse and room for it.
 */
export function AppStoreQr() {
  return (
    <div className="hidden items-center gap-3 [@media(min-width:900px)_and_(hover:hover)_and_(pointer:fine)]:flex">
      {/* always dark on white, with a quiet zone, so cameras can read it */}
      <svg
        role="img"
        aria-label="QR code for zeile on the App Store"
        viewBox="-3 -3 35 35"
        shapeRendering="crispEdges"
        className="size-[5.5rem] shrink-0 rounded-thumb border border-border bg-white text-[#2b2426]"
      >
        <path d={QR_PATH} fill="currentColor" />
      </svg>
      <p className="max-w-[12ch] text-balance type-caption text-muted-foreground">
        {siteConfig.qrNote}
      </p>
    </div>
  );
}
