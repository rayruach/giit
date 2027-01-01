import type { Metadata } from "next";
import { AccountClient } from "./account-client";

export const metadata: Metadata = {
  title: "iResidency Account | Sign In",
  description: "Sign in to your iResidency account to access your assigned iResidency classes.",
  robots: { index: false, follow: false },
};

export default function AccountPage() {
  return <AccountClient />;
}
