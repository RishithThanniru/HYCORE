import { NextResponse } from "next/server";
import { z } from "zod";

const newsletterSchema = z.object({
  email: z.string().trim().email("Please enter a valid email address."),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = newsletterSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid email." },
        { status: 400 }
      );
    }

    const webhookUrl = process.env.NEWSLETTER_WEBHOOK_URL;
    if (webhookUrl) {
      await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: parsed.data.email, source: "hycore-web" }),
      });
    } else {
      console.info("[HyCore Newsletter - Platform Pending Decision]", {
        email: parsed.data.email,
      });
    }

    return NextResponse.json({
      ok: true,
      message: "Subscribed. Thank you for following HyCore Networks.",
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to process subscription right now." },
      { status: 500 }
    );
  }
}
