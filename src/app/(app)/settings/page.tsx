import type { Metadata } from "next";
import { SettingsPage } from "@/views/settings";

export const metadata: Metadata = {
  title: "Settings — Beacon",
  description: "Manage your Beacon account, language and region, appearance, notifications and connected accounts.",
  openGraph: { title: "Settings — Beacon", description: "Manage your account, preferences and platform experience in Beacon.", type: "website" },
  twitter: { card: "summary_large_image" },
};

export default function Page() {
  return <SettingsPage />;
}
