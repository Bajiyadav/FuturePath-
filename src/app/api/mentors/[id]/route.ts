import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;

        // Get mentor by ID
        const mentor = await prisma.mentor.findFirst({
            where: {
                id,
                status: "APPROVED",
            },

            select: {
                id: true,
                expertise: true,
                domains: true,
                experience: true,
                currentRole: true,
                company: true,
                bio: true,
                linkedinUrl: true,
                hourlyRate: true,
                rating: true,
                totalReviews: true,
                totalSessions: true,

                user: {
                    select: {
                        id: true,
                        name: true,
                        email: true,
                        image: true,
                    },
                },
            },
        });

        if (!mentor) {
            return NextResponse.json(
                {
                    success: false,
                    error: "Mentor not found",
                },
                {
                    status: 404,
                }
            );
        }

        return NextResponse.json({
            success: true,
            mentor,
        });
    } catch (error) {
        console.error("Error fetching mentor:", error);

        return NextResponse.json(
            {
                success: false,
                error: "Internal Server Error",
            },
            {
                status: 500,
            }
        );
    }
}