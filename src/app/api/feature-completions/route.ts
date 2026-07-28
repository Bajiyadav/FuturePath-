import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    completions: [],
  });
}

export async function POST() {
  return NextResponse.json(
    {
      error: "Feature completions are temporarily disabled.",
    },
    { status: 503 }
  );
}