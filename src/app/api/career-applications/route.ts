import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";

export async function POST(req: Request) {
  try {
    const currentUser = await getCurrentUser();
    const body = await req.json();

    if (!body.fullName || !body.email || !body.roleTitle) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const application = await prisma.careerApplication.create({
      data: {
        userId: currentUser?.id,
        fullName: body.fullName,
        email: body.email,
        phone: body.phone || null,
        linkedinUrl: body.linkedinUrl || null,
        roleTitle: body.roleTitle,
        resumeUrl: body.resumeUrl || null,
        coverLetter: body.coverLetter || null,
        status: "PENDING",
      },
    });

    return NextResponse.json({ success: true, id: application.id });
  } catch (error) {
    console.error("Career application error:", error);
    return NextResponse.json(
      { error: "Failed to submit application" },
      { status: 500 }
    );
  }
}
