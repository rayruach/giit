import { getPageMetadata } from "@/app/seo";
import { HireDirectory } from "./hire-directory";

export function generateMetadata() {
  return getPageMetadata("hire");
}

export default function HirePage() {
  return <HireDirectory />;
}
