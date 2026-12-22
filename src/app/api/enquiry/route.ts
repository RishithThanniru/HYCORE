import { NextResponse } from "next/server";
import { Resend } from "resend";
import { z } from "zod";

const enquirySchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(120),
  phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid phone number.")
    .max(30),
  email: z.string().trim().email("Please enter a valid email address."),
  company: z.string().trim().min(1, "Please enter your company or organization.").max(160),
  service: z.string().trim().min(2, "Please select a service of interest.").max(160),
  notes: z.string().trim().max(1500).optional().default(""),
  website: z.string().optional().default(""),
  source: z.string().optional().default("website"),
});

// Simple per-instance rate limiter (5 requests / 10 min per IP)
const rateMap = new Map<string, { count: number; resetAt: number }>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const existing = rateMap.get(ip);
  if (!existing || now > existing.resetAt) {
    rateMap.set(ip, { count: 1, resetAt: now + 10 * 60 * 1000 });
    return false;
  }
  existing.count += 1;
  return existing.count > 5;
}

export async function POST(request: Request) {
  try {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      "unknown";
    if (isRateLimited(ip)) {
      return NextResponse.json(
        { error: "Too many requests. Please wait a few minutes or call +91 95739 53355." },
        { status: 429 }
      );
    }

    const body = await request.json();
    const parsed = enquirySchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid enquiry input." },
        { status: 400 }
      );
    }

    const data = parsed.data;

    // Honeypot spam trap: silently succeed without dispatching email
    if (data.website && data.website.trim().length > 0) {
      return NextResponse.json({
        ok: true,
        message: "Thank you. Your enquiry has been received.",
      });
    }

    const destinationEmail = process.env.ENQUIRY_EMAIL;
    const resendKey = process.env.RESEND_API_KEY;
    const fromEmail =
      process.env.RESEND_FROM_EMAIL || "HyCore Networks <noreply@hycorenetworks.in>";

    // Only send via Resend when both API key and a real destination email are configured.
    // Explicitly NO auto-reply is sent to the visitor per project specification.
    if (
      resendKey &&
      destinationEmail &&
      !destinationEmail.includes("[TO CONFIRM]")
    ) {
      const resend = new Resend(resendKey);
      await resend.emails.send({
        from: fromEmail,
        to: [destinationEmail],
        replyTo: data.email,
        subject: `New Enquiry: ${data.service} — ${data.company}`,
        text: [
          `New website enquiry received (${data.source})`,
          `----------------------------------------`,
          `Name: ${data.name}`,
          `Phone: ${data.phone}`,
          `Email: ${data.email}`,
          `Company: ${data.company}`,
          `Service of Interest: ${data.service}`,
          `Notes: ${data.notes || "None"}`,
        ].join("\n"),
      });
    } else {
      console.info("[HyCore Enquiry - Local/Unconfigured Email Mode]", {
        name: data.name,
        company: data.company,
        service: data.service,
        source: data.source,
      });
    }

    return NextResponse.json({
      ok: true,
      message:
        "Thank you. Your enquiry has been forwarded to the HyCore Networks team.",
    });
  } catch (error) {
    console.error("Enquiry API error:", error);
    return NextResponse.json(
      { error: "Unable to process enquiry right now." },
      { status: 500 }
    );
  }
}
