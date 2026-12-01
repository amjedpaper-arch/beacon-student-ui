import type { Metadata } from "next";
import type { ReactNode } from "react";
import { CvSubNav } from "@/components/cv/cv-ui";

export const metadata: Metadata = {
  title: { template: "%s", default: "CV Builder — Beacon" },
};

const CV_FONTS =
  "https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;800&family=Tajawal:wght@400;700;800&family=Montserrat:wght@400;500;600;700;900&family=Poppins:wght@400;700&family=League+Spartan:wght@700;800&family=Source+Sans+3:wght@400;600;800&display=swap";

export default function CvLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-w-0 flex-col gap-5">
      {/* Template fonts are only needed on CV pages, so they load here instead of globally. */}
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link rel="stylesheet" href={CV_FONTS} precedence="default" />
      <CvSubNav />
      {children}
    </div>
  );
}
