import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const { email, name } = await req.json();

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Invalid email address." }, { status: 400 });
  }

  const webhookUrl = process.env.WEBHOOK_URL;

  if (webhookUrl) {
    try {
      await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          name: name || "",
          submittedAt: new Date().toISOString(),
          source: "runnotwalk-waitlist",
        }),
      });
    } catch {
      // Webhook failure shouldn't block the user confirmation
      console.error("Webhook delivery failed");
    }
  }

  return NextResponse.json({ success: true }, { status: 200 });
}
