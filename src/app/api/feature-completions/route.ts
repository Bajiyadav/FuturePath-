import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const student = await prisma.student.findUnique({
    where: { userId: user.id },
    include: { featureCompletions: true },
  });

  if (!student) return NextResponse.json({ completions: [] });

  return NextResponse.json({ completions: student.featureCompletions });
}

export async function POST(req: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const student = await prisma.student.findUnique({
    where: { userId: user.id },
  });
  if (!student) return NextResponse.json({ error: "Student not found" }, { status: 404 });

  const { feature } = await req.json();
  if (!feature) return NextResponse.json({ error: "Feature required" }, { status: 400 });

  const completion = await prisma.featureCompletion.upsert({
    where: { studentId_feature: { studentId: student.id, feature } },
    update: { completed: true, completedAt: new Date() },
    create: {
      studentId: student.id,
      feature,
      completed: true,
      completedAt: new Date(),
    },
  });

  return NextResponse.json({ success: true, completion });
}
