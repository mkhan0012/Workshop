import { NextRequest, NextResponse } from "next/server";

interface RfqPayload {
  name?: string;
  company?: string;
  email?: string;
  phone?: string;
  service?: string;
  priority?: "standard" | "urgent";
  details?: string;
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as RfqPayload;
    const name = body.name?.trim() || "";
    const email = body.email?.trim() || "";
    const details = body.details?.trim() || "";

    if (!name || !email || !details) {
      return NextResponse.json(
        { error: "Name, work email, and technical specifications are required." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid work email address." },
        { status: 400 }
      );
    }

    const now = new Date();
    const dateStamp = now.toISOString().slice(0, 10).replace(/-/g, "");
    const randomCode = Math.floor(1000 + Math.random() * 9000);
    const referenceId = `BH-RFQ-${dateStamp}-${randomCode}`;

    return NextResponse.json({
      success: true,
      referenceId,
      receivedAt: now.toISOString(),
      priority: body.priority === "urgent" ? "URGENT_BREAKDOWN" : "STANDARD_RFQ",
    });
  } catch {
    return NextResponse.json(
      { error: "Invalid RFQ request payload." },
      { status: 400 }
    );
  }
}
