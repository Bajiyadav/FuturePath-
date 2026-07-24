import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/session";

export async function GET() {
    try {
        const currentUser = await getCurrentUser();

        const student = await prisma.student.findUnique({
            where: {
                userId: currentUser.id,
            },
        });

        if (!student) {
            return NextResponse.json(
                {
                    success: false,
                    error: "Student not found",
                },
                {
                    status: 404,
                }
            );
        }

        const bookings = await prisma.booking.findMany({
            where: {
                studentId: student.id,
            },
            include: {
                mentor: {
                    include: {
                        user: true,
                    },
                },
            },
            orderBy: {
                scheduledAt: "asc",
            },
        });

        return NextResponse.json({
            success: true,
            count: bookings.length,
            bookings,
        });
    } catch (error) {
        console.error("Error fetching student bookings:", error);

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