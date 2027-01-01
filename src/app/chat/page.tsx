import { getPageMetadata } from "@/app/seo";
import { ChatClient } from "./chat-client";

export function generateMetadata() {
  return getPageMetadata("chat");
}

export default function ChatPage() {
  return <ChatClient />;
}
