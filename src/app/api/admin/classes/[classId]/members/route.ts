import { and, asc, eq, sql } from "drizzle-orm";
import { NextResponse } from "next/server";
import { requireAdmin, isJsonRecord } from "@/lib/auth-guards";
import { getDb } from "@/lib/db";
import { classMemberships, classes, user } from "@/lib/db/schema";

type RouteContext = { params: Promise<{ classId: string }> };

function isUuid(value: string) {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(value);
}

async function findVerifiedUserByEmail(email: string) {
  const [member] = await getDb()
    .select({ id: user.id, name: user.name, email: user.email, emailVerified: user.emailVerified })
    .from(user)
    .where(sql`lower(${user.email}) = ${email.toLowerCase()}`)
    .limit(1);
  return member;
}

export async function GET(request: Request, context: RouteContext) {
  const access = await requireAdmin(request);
  if (!access.ok) return access.response;
  const { classId } = await context.params;
  if (!isUuid(classId)) {
    return NextResponse.json({ error: "Class not found." }, { status: 404 });
  }

  try {
    const [currentClass] = await getDb()
      .select({ id: classes.id, name: classes.name })
      .from(classes)
      .where(eq(classes.id, classId))
      .limit(1);
    if (!currentClass) return NextResponse.json({ error: "Class not found." }, { status: 404 });

    const members = await getDb()
      .select({
        id: user.id,
        name: user.name,
        email: user.email,
        active: classMemberships.active,
        assignedAt: classMemberships.createdAt,
      })
      .from(classMemberships)
      .innerJoin(user, eq(user.id, classMemberships.userId))
      .where(eq(classMemberships.classId, classId))
      .orderBy(asc(user.name));
    return NextResponse.json({ members });
  } catch (error) {
    console.error("Could not load class members.", error);
    return NextResponse.json({ error: "Could not load class members." }, { status: 500 });
  }
}

export async function POST(request: Request, context: RouteContext) {
  const access = await requireAdmin(request);
  if (!access.ok) return access.response;
  const { classId } = await context.params;
  if (!isUuid(classId)) {
    return NextResponse.json({ error: "Class not found." }, { status: 404 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Send valid JSON." }, { status: 400 });
  }
  if (!isJsonRecord(body) || typeof body.email !== "string") {
    return NextResponse.json({ error: "A verified member email is required." }, { status: 400 });
  }
  const email = body.email.trim().toLowerCase();
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Enter a valid email address." }, { status: 400 });
  }

  try {
    const [currentClass] = await getDb()
      .select({ id: classes.id })
      .from(classes)
      .where(and(eq(classes.id, classId), eq(classes.active, true)))
      .limit(1);
    if (!currentClass) return NextResponse.json({ error: "Active class not found." }, { status: 404 });

    const member = await findVerifiedUserByEmail(email);
    if (!member || !member.emailVerified) {
      return NextResponse.json(
        { error: "No verified account exists for that email. Ask the person to verify their account first." },
        { status: 404 },
      );
    }

    await getDb()
      .insert(classMemberships)
      .values({ classId, userId: member.id, assignedBy: access.user.id })
      .onConflictDoUpdate({
        target: [classMemberships.classId, classMemberships.userId],
        set: { active: true, assignedBy: access.user.id },
      });

    return NextResponse.json({ member: { id: member.id, name: member.name, email: member.email } });
  } catch (error) {
    console.error("Could not assign class membership.", error);
    return NextResponse.json({ error: "Could not assign class membership." }, { status: 500 });
  }
}

export async function DELETE(request: Request, context: RouteContext) {
  const access = await requireAdmin(request);
  if (!access.ok) return access.response;
  const { classId } = await context.params;
  if (!isUuid(classId)) {
    return NextResponse.json({ error: "Class not found." }, { status: 404 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Send valid JSON." }, { status: 400 });
  }
  if (!isJsonRecord(body) || typeof body.email !== "string") {
    return NextResponse.json({ error: "A member email is required." }, { status: 400 });
  }

  try {
    const member = await findVerifiedUserByEmail(body.email.trim().toLowerCase());
    if (!member) return NextResponse.json({ error: "Member account not found." }, { status: 404 });
    await getDb()
      .update(classMemberships)
      .set({ active: false })
      .where(
        and(
          eq(classMemberships.classId, classId),
          eq(classMemberships.userId, member.id),
        ),
      );
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Could not remove class membership.", error);
    return NextResponse.json({ error: "Could not remove class membership." }, { status: 500 });
  }
}
