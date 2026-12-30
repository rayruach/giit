import type { Metadata } from "next";
import { AccountClient } from "./account-client";

export const metadata: Metadata = {
  title: "GIIT Account | Sign In",
  description: "Sign in to your Go Invent It account to access your assigned GIIT classes.",
  robots: { index: false, follow: false },
};

export default function AccountPage() {
  return <AccountClient />;
}
