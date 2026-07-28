import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json(
    {
      error: "Career applications are temporarily disabled.",
    },
    { status: 503 }
  );
}