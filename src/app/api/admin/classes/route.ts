import { count, desc, eq } from "drizzle-orm";
import { NextResponse } from "next/server";
import { requireAdmin, isJsonRecord } from "@/lib/auth-guards";
import { generateClassCode, hashClassCode } from "@/lib/class-code";
import { getDb } from "@/lib/db";
import { classMemberships, classes } from "@/lib/db/schema";
import { randomUUID } from "node:crypto";

export async function GET(request: Request) {
  const access = await requireAdmin(request);
  if (!access.ok) return access.response;

  try {
    const rows = await getDb()
      .select({
        id: classes.id,
        name: classes.name,
        active: classes.active,
        createdAt: classes.createdAt,
        memberCount: count(classMemberships.id),
      })
      .from(classes)
      .leftJoin(
        classMemberships,
        eq(classMemberships.classId, classes.id),
      )
      .groupBy(classes.id)
      .orderBy(desc(classes.createdAt));
    return NextResponse.json({ classes: rows });
  } catch (error) {
    console.error("Could not load staff classes.", error);
    return NextResponse.json({ error: "Could not load classes." }, { status: 500 });
  }
}

export async function POST(request: Request) {
  const access = await requireAdmin(request);
  if (!access.ok) return access.response;

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Send valid JSON." }, { status: 400 });
  }
  if (!isJsonRecord(body) || typeof body.name !== "string") {
    return NextResponse.json({ error: "A class name is required." }, { status: 400 });
  }

  const name = body.name.trim();
  if (name.length < 2 || name.length > 120) {
    return NextResponse.json(
      { error: "Class names must be between 2 and 120 characters." },
      { status: 400 },
    );
  }

  try {
    const code = generateClassCode();
    const [created] = await getDb()
      .insert(classes)
      .values({
        name,
        codeHash: await hashClassCode(code),
        roomName: `giit-${randomUUID().replaceAll("-", "")}`,
      })
      .returning({ id: classes.id, name: classes.name, createdAt: classes.createdAt });

    return NextResponse.json({ class: created, classCode: code }, { status: 201 });
  } catch (error) {
    console.error("Could not create class.", error);
    return NextResponse.json({ error: "Could not create class." }, { status: 500 });
  }
}
