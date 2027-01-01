import type { Metadata } from "next";
import type { ReactNode } from "react";
import { SITE_URL } from "./seo";
import { SiteShell } from "../components/site-shell";
import "./legacy.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "iResidency",
  description:
    "iResidency is a technology incubation center offering online and offline technology residency programs, supported by hubs, workspaces, mentorship, networking and funding opportunities.",
  openGraph: {
    siteName: "iResidency",
    locale: "en_NG",
    type: "website",
  },
  icons: {
    icon: [
      { url: "/logo-main.png", type: "image/png" },
    ],
    shortcut: "/logo-main.png",
    apple: "/logo-main.png",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
