import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
    try {
        // Get all approved mentors
        const mentors = await prisma.mentor.findMany({
            where: {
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

            orderBy: {
                rating: "desc",
            },
        });

        return NextResponse.json({
            success: true,
            count: mentors.length,
            mentors,
        });
    } catch (error) {
        console.error("Error fetching mentors:", error);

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