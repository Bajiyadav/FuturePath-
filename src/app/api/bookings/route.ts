// Import Next.js response helper
import { NextResponse } from "next/server";

// Import Prisma client to communicate with PostgreSQL
import { prisma } from "@/lib/prisma";

// Handle POST requests to create a new booking
export async function POST(request: Request) {

    // Wrap code in try/catch to handle unexpected errors
    try {

        // Parse the JSON request body
        const body = await request.json();

        // Extract required fields from the request
        const { studentId, mentorId, scheduledAt, notes } = body;

        // Validate required fields
        if (!studentId || !mentorId || !scheduledAt) {
            return NextResponse.json(
                {
                    success: false,
                    message: "studentId, mentorId and scheduledAt are required.",
                },
                {
                    status: 400,
                }
            );
        }

        // Create a new booking in the database
        const booking = await prisma.booking.create({
            data: {
                studentId,
                mentorId,
                scheduledAt: new Date(scheduledAt),
                notes,
                status: "PENDING",
            },
        });

        // Return success response with created booking
        return NextResponse.json(
            {
                success: true,
                booking,
            },
            {
                status: 201,
            }
        );

    } catch (error) {

        // Log the error for debugging
        console.error(error);

        // Return generic server error
        return NextResponse.json(
            {
                success: false,
                message: "Internal Server Error",
            },
            {
                status: 500,
            }
        );
    }
}

// Handle GET requests to fetch all bookings
export async function GET() {

    try {

        // Fetch bookings with related student and mentor information
        const bookings = await prisma.booking.findMany({
            include: {
                student: true,
                mentor: true,
            },
            orderBy: {
                createdAt: "desc",
            },
        });

        // Return all bookings
        return NextResponse.json(bookings);

    } catch (error) {

        // Log the error
        console.error(error);

        // Return server error
        return NextResponse.json(
            {
                success: false,
                message: "Internal Server Error",
            },
            {
                status: 500,
            }
        );
    }
}