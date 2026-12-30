import type { Metadata } from "next";
import type { ReactNode } from "react";
import { SITE_URL } from "./seo";
import { SiteShell } from "../components/site-shell";
import "./legacy.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Go Invent It (GIIT) Lab",
  description:
    "Go Invent It (GIIT) Lab is South East Nigeria's technology hub for founders who need a desk, a co-founder, access to funding, and a marketplace.",
  openGraph: {
    siteName: "Go Invent It (GIIT) Lab",
    locale: "en_NG",
    type: "website",
  },
  icons: {
    icon: [
      { url: "/logo.png", type: "image/png" },
    ],
    shortcut: "/logo.png",
    apple: "/logo.png",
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
