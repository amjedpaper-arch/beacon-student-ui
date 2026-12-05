import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
// Self-hosted fonts (no render-blocking request to Google): Latin variable + only the Arabic weights the UI uses.
import "@fontsource-variable/plus-jakarta-sans";
import "@fontsource/ibm-plex-sans-arabic/arabic-400.css";
import "@fontsource/ibm-plex-sans-arabic/arabic-600.css";
import "@fontsource/ibm-plex-sans-arabic/arabic-700.css";
import "./globals.css";
import { Providers } from "./providers";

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

export default function RootLayout({ children }: { children: ReactNode }) {
  // Export a deterministic English shell; the client provider restores the saved locale after hydration.
  return (
    <html lang="en" dir="ltr" suppressHydrationWarning>
      <body>
        <Providers initialLocale="en">{children}</Providers>
      </body>
    </html>
  );
}

