import { NextResponse } from "next/server";

// Demo endpoint — logs the lead and returns success.
// In production, forward to a CRM, email, or database.
export async function POST(req: Request) {
  try {
    const data = await req.json();
    console.log("[Vertex Builders] New quote request:", data);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
}
