import type { Metadata } from "next";
import { ProfilePage } from "@/views/profile";

export const metadata: Metadata = {
  title: "Profile — Beacon",
  description: "Your student profile, interests and goals.",
  openGraph: { title: "Profile — Beacon", description: "Your student profile, interests and goals.", type: "website" },
  twitter: { card: "summary_large_image" },
};

export default function Page() {
  return <ProfilePage />;
}
