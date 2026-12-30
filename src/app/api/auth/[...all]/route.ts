import { toNextJsHandler } from "better-auth/next-js";
import { NextResponse } from "next/server";
import { auth, isAuthEmailConfigured, isAuthRuntimeConfigured } from "@/lib/auth";

const handlers = toNextJsHandler(auth);

function requiresEmailDelivery(request: Request) {
  const path = new URL(request.url).pathname;
  return (
    path.endsWith("/sign-up/email") ||
    path.endsWith("/send-verification-email") ||
    path.endsWith("/request-password-reset")
  );
}

function serviceUnavailable(message: string) {
  return NextResponse.json({ message }, { status: 503 });
}

export async function GET(request: Request) {
  if (!isAuthRuntimeConfigured()) {
    return serviceUnavailable("Account services are not configured yet.");
  }
  return handlers.GET(request);
}

export async function POST(request: Request) {
  if (!isAuthRuntimeConfigured()) {
    return serviceUnavailable("Account services are not configured yet.");
  }
  if (requiresEmailDelivery(request) && !isAuthEmailConfigured()) {
    return serviceUnavailable("Account email delivery is not configured yet.");
  }
  return handlers.POST(request);
}
