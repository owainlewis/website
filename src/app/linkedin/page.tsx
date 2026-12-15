import type { Metadata } from "next";
import { LeadMagnetPage } from "@/components/lead-magnet-page";

const TITLE = "Free Agent Skills | Owain Lewis";
const DESCRIPTION =
  "The exact agent skills I use to spec, build, review, and ship every project. Works with Claude Code, Codex, and Pi.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/linkedin",
    siteName: "Owain Lewis",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
};

export default function LinkedInPage() {
  return <LeadMagnetPage />;
}
