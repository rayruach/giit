import type { Metadata } from "next";
import type { ReactNode } from "react";
import { SITE_URL } from "./seo";
import { SiteShell } from "../components/site-shell";
import "./legacy.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Go Invent It (GIIT) Lab",
  description:
    "GIIT Lab is a connected entrepreneurship platform helping founders validate ideas, build products, assemble teams, access markets and grow companies.",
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
