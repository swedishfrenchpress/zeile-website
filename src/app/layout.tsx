import type { Metadata, Viewport } from "next";
import { Nunito } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { ThemeColor } from "@/components/theme-color";
import { ThemeProvider } from "@/components/theme-provider";
import { MotionProvider } from "@/components/motion-provider";
import { ConsoleGreeting } from "@/components/console-greeting";
import { APP_STORE_ID, siteConfig, THEME_COLORS } from "@/lib/config";
import "./globals.css";

const nunito = Nunito({
  subsets: ["latin"],
  weight: ["600", "700", "800", "900"],
  variable: "--font-nunito",
  display: "swap",
});

const title = "zeile: leave a little mark";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title,
  description: siteConfig.tagline,
  keywords: siteConfig.keywords,
  alternates: { canonical: "/" },
  // Safari on iPhone and iPad shows Apple's own install banner
  itunes: { appId: APP_STORE_ID },
  robots: { index: true, follow: true },
  // OG/Twitter images: src/app/opengraph-image.jpg + twitter-image.jpg
  // (file convention — Next injects width/height/type/alt automatically).
  openGraph: {
    title,
    description: siteConfig.tagline,
    url: siteConfig.url,
    siteName: siteConfig.name,
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: siteConfig.tagline,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: THEME_COLORS.light },
    { media: "(prefers-color-scheme: dark)", color: THEME_COLORS.dark },
  ],
  colorScheme: "light dark",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={nunito.variable}
      suppressHydrationWarning
    >
      <body>
        <ThemeProvider
          attribute="data-theme"
          defaultTheme="system"
          enableSystem
          // the page ground switches at once, so the text on it must too
          disableTransitionOnChange
        >
          <MotionProvider>{children}</MotionProvider>
          <ThemeColor />
          <ConsoleGreeting />
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
