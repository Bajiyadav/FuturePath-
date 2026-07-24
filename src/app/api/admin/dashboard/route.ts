import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
    try {
        const [
            totalUsers,
            totalStudents,
            totalMentors,
            totalBookings,
            pendingMentors,
            pendingBookings,
        ] = await Promise.all([
            prisma.user.count(),
            prisma.student.count(),
            prisma.mentor.count(),
            prisma.booking.count(),
            prisma.mentor.count({
                where: {
                    status: "PENDING",
                },
            }),
            prisma.booking.count({
                where: {
                    status: "PENDING",
                },
            }),
        ]);

        return NextResponse.json({
            success: true,
            dashboard: {
                totalUsers,
                totalStudents,
                totalMentors,
                totalBookings,
                pendingMentors,
                pendingBookings,
            },
        });
    } catch (error) {
        console.error("Error loading dashboard:", error);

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