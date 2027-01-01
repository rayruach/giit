import "server-only";

import { NextResponse } from "next/server";
import { auth, isAuthRuntimeConfigured } from "@/lib/auth";

export async function requireVerifiedUser(request: Request) {
  if (!isAuthRuntimeConfigured()) {
    return {
      ok: false as const,
      response: NextResponse.json(
        { error: "Account services are not configured yet." },
        { status: 503 },
      ),
    };
  }

  const session = await auth.api.getSession({ headers: request.headers });
  if (!session) {
    return {
      ok: false as const,
      response: NextResponse.json({ error: "Sign in to continue." }, { status: 401 }),
    };
  }
  if (!session.user.emailVerified) {
    return {
      ok: false as const,
      response: NextResponse.json(
        { error: "Verify your email address before continuing." },
        { status: 403 },
      ),
    };
  }

  return { ok: true as const, user: session.user };
}

export async function requireAdmin(request: Request) {
  const access = await requireVerifiedUser(request);
  if (!access.ok) return access;
  if (access.user.role !== "admin") {
    return {
      ok: false as const,
      response: NextResponse.json({ error: "Staff access is required." }, { status: 403 }),
    };
  }
  return access;
}

export function isJsonRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}
