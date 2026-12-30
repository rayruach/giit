import { getPageMetadata } from "@/app/seo";
import { VideoClient } from "./video-client";

export function generateMetadata() {
  return getPageMetadata("video");
}

export default function VideoPage() {
  return <VideoClient />;
}
