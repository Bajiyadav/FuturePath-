import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";

export async function POST(req: Request) {
  try {
    const currentUser = await getCurrentUser();
    const body = await req.json();

    if (!body.fullName || !body.email || !body.expertise || !body.bio) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const application = await prisma.mentorApplication.create({
      data: {
        userId: currentUser?.id,
        fullName: body.fullName,
        email: body.email,
        phone: body.phone || null,
        linkedinUrl: body.linkedinUrl || null,
        expertise: body.expertise,
        experience: body.experience || "",
        bio: body.bio,
        status: "PENDING",
      },
    });

    return NextResponse.json({ success: true, id: application.id });
  } catch (error) {
    console.error("Mentor application error:", error);
    return NextResponse.json(
      { error: "Failed to submit application" },
      { status: 500 }
    );
  }
}
