import { importPKCS8, SignJWT } from "jose";
import { and, eq, lt, sql } from "drizzle-orm";
import { NextResponse } from "next/server";
import { requireVerifiedUser, isJsonRecord } from "@/lib/auth-guards";
import { verifyClassCode } from "@/lib/class-code";
import { getDb } from "@/lib/db";
import { classCodeAttempts, classMemberships, classes } from "@/lib/db/schema";

const ATTEMPT_WINDOW_MS = 15 * 60 * 1000;
const MAX_CODE_ATTEMPTS = 10;

function isUuid(value: string) {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(value);
}

async function recordAttempt(userId: string, classId: string) {
  const db = getDb();
  const now = Date.now();
  const windowStart = new Date(Math.floor(now / ATTEMPT_WINDOW_MS) * ATTEMPT_WINDOW_MS);
  const [attempt] = await db
    .insert(classCodeAttempts)
    .values({ userId, classId, windowStart, attempts: 1 })
    .onConflictDoUpdate({
      target: [
        classCodeAttempts.userId,
        classCodeAttempts.classId,
        classCodeAttempts.windowStart,
      ],
      set: {
        attempts: sql`${classCodeAttempts.attempts} + 1`,
        updatedAt: new Date(now),
      },
    })
    .returning({ attempts: classCodeAttempts.attempts });

  await db
    .delete(classCodeAttempts)
    .where(lt(classCodeAttempts.updatedAt, new Date(now - 24 * 60 * 60 * 1000)));

  return attempt?.attempts ?? 0;
}

export async function POST(request: Request) {
  const access = await requireVerifiedUser(request);
  if (!access.ok) return access.response;

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Send valid JSON." }, { status: 400 });
  }
  if (
    !isJsonRecord(body) ||
    typeof body.classId !== "string" ||
    !isUuid(body.classId) ||
    typeof body.code !== "string" ||
    !/^\d{8}$/.test(body.code)
  ) {
    return NextResponse.json(
      { error: "Choose an assigned class and enter its 8-digit class code." },
      { status: 400 },
    );
  }

  try {
    const [membership] = await getDb()
      .select({
        classId: classes.id,
        className: classes.name,
        classCodeHash: classes.codeHash,
        roomName: classes.roomName,
      })
      .from(classMemberships)
      .innerJoin(classes, eq(classes.id, classMemberships.classId))
      .where(
        and(
          eq(classMemberships.userId, access.user.id),
          eq(classMemberships.classId, body.classId),
          eq(classMemberships.active, true),
          eq(classes.active, true),
        ),
      )
      .limit(1);

    if (!membership) {
      return NextResponse.json(
        { error: "You are not enrolled in this class. Ask iResidency staff to assign you first." },
        { status: 403 },
      );
    }

    const attempts = await recordAttempt(access.user.id, membership.classId);
    if (attempts > MAX_CODE_ATTEMPTS) {
      return NextResponse.json(
        { error: "Too many class-code attempts. Wait 15 minutes and try again." },
        { status: 429 },
      );
    }

    if (!(await verifyClassCode(body.code, membership.classCodeHash))) {
      return NextResponse.json({ error: "That class code is not valid." }, { status: 403 });
    }

    const appId = process.env.JAAS_APP_ID;
    const apiKeyId = process.env.JAAS_API_KEY_ID;
    const privateKeyPem = process.env.JAAS_PRIVATE_KEY?.replace(/\\n/g, "\n");
    if (!appId || !apiKeyId || !privateKeyPem) {
      return NextResponse.json(
        { error: "Video rooms are not configured yet. Contact iResidency staff." },
        { status: 503 },
      );
    }

    const key = await importPKCS8(privateKeyPem, "RS256");
    const issuedAt = Math.floor(Date.now() / 1000);
    const token = await new SignJWT({
      room: membership.roomName,
      context: {
        user: {
          id: access.user.id,
          name: access.user.name,
          email: access.user.email,
          moderator: false,
        },
        room: { regex: false },
        features: {
          recording: false,
          livestreaming: false,
          transcription: false,
          "outbound-call": false,
        },
      },
    })
      .setProtectedHeader({
        alg: "RS256",
        typ: "JWT",
        kid: `${appId}/${apiKeyId}`,
      })
      .setAudience("jitsi")
      .setIssuer("chat")
      .setSubject(appId)
      .setIssuedAt(issuedAt)
      .setNotBefore(issuedAt - 5)
      .setExpirationTime(issuedAt + 5 * 60)
      .sign(key);

    return NextResponse.json({
      token,
      appId,
      roomName: `${appId}/${membership.roomName}`,
      className: membership.className,
      expiresAt: issuedAt + 5 * 60,
    });
  } catch (error) {
    console.error("Could not prepare the JaaS room.", error);
    return NextResponse.json(
      { error: "Could not prepare the video room. Please try again." },
      { status: 500 },
    );
  }
}
