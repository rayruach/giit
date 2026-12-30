import { and, asc, eq } from "drizzle-orm";
import { NextResponse } from "next/server";
import { requireVerifiedUser } from "@/lib/auth-guards";
import { getDb } from "@/lib/db";
import { classMemberships, classes } from "@/lib/db/schema";

export async function GET(request: Request) {
  const access = await requireVerifiedUser(request);
  if (!access.ok) return access.response;

  try {
    const assignedClasses = await getDb()
      .select({ id: classes.id, name: classes.name })
      .from(classMemberships)
      .innerJoin(classes, eq(classes.id, classMemberships.classId))
      .where(
        and(
          eq(classMemberships.userId, access.user.id),
          eq(classMemberships.active, true),
          eq(classes.active, true),
        ),
      )
      .orderBy(asc(classes.name));
    return NextResponse.json({ classes: assignedClasses });
  } catch (error) {
    console.error("Could not load assigned video classes.", error);
    return NextResponse.json({ error: "Could not load your classes." }, { status: 500 });
  }
}
