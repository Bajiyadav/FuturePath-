import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;

        // Get booking by ID
        const booking = await prisma.booking.findUnique({
    where: {
        id,
    },

    include: {
        student: {
            include: {
                user: {
                    select: {
                        id: true,
                        name: true,
                        email: true,
                        image: true,
                    },
                },
            },
        },

        mentor: {
            include: {
                user: {
                    select: {
                        id: true,
                        name: true,
                        email: true,
                        image: true,
                    },
                },
            },
        },
    },
});

        if (!booking) {
            return NextResponse.json(
                {
                    success: false,
                    error: "Booking not found",
                },
                {
                    status: 404,
                }
            );
        }

        return NextResponse.json({
            success: true,
            booking,
        });
    } catch (error) {
        console.error("Error fetching booking:", error);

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
export async function PATCH(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;

        // Read request body
        const body = await request.json();

        const { status } = body;

        // Validate status
        if (!status) {
            return NextResponse.json(
                {
                    success: false,
                    error: "Status is required",
                },
                {
                    status: 400,
                }
            );
        }

        // Update booking status
        const booking = await prisma.booking.update({
            where: {
                id,
            },

            data: {
                status,
            },
        });

        return NextResponse.json({
            success: true,
            message: "Booking updated successfully",
            booking,
        });
    } catch (error) {
        console.error("Error updating booking:", error);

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