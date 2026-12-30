import type { Metadata } from "next";
import { AdminClassesClient } from "./admin-classes-client";

export const metadata: Metadata = {
  title: "GIIT Class Administration",
  robots: { index: false, follow: false },
};

export default function AdminClassesPage() {
  return <AdminClassesClient />;
}
