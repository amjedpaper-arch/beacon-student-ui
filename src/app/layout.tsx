import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { cookies } from "next/headers";
// Self-hosted fonts (no render-blocking request to Google): Latin variable + only the Arabic weights the UI uses.
import "@fontsource-variable/plus-jakarta-sans";
import "@fontsource/ibm-plex-sans-arabic/arabic-400.css";
import "@fontsource/ibm-plex-sans-arabic/arabic-600.css";
import "@fontsource/ibm-plex-sans-arabic/arabic-700.css";
import "./globals.css";
import { Providers } from "./providers";
import { LOCALE_COOKIE } from "@/lib/i18n-cookie";

export const metadata: Metadata = {
  title: { default: "Beacon — Student Learning Hub", template: "%s" },
  description: "Beacon helps students track courses, tasks and study progress in one place.",
  authors: [{ name: "Beacon" }],
  icons: { icon: "/favicon.png" },
  openGraph: {
    title: "Beacon — Student Learning Hub",
    description: "Beacon helps students track courses, tasks and study progress in one place.",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1 };

export default async function RootLayout({ children }: { children: ReactNode }) {
  const jar = await cookies();
  // Language and direction are known on the server, so Arabic users never see an LTR flash.
  const locale = jar.get(LOCALE_COOKIE)?.value === "ar" ? "ar" : "en";
  return (
    <html lang={locale} dir={locale === "ar" ? "rtl" : "ltr"} suppressHydrationWarning>
      <body>
        <Providers initialLocale={locale}>{children}</Providers>
      </body>
    </html>
  );
}
