import { NextResponse } from "next/server";
import { isAuthEmailConfigured, isAuthRuntimeConfigured } from "@/lib/auth";

export function GET() {
  return NextResponse.json({
    accountsAvailable: isAuthRuntimeConfigured(),
    emailVerificationAvailable: isAuthEmailConfigured(),
  });
}
