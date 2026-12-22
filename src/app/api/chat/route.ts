import { NextResponse } from "next/server";
import { DEFAULT_SITE_SETTINGS } from "@/data/site-content";

/**
 * Deterministic Q&A + Lead-Capture Chat Endpoint.
 * Architected so an LLM / AI SDK RAG provider can replace this logic later
 * with zero changes to the GuidedChatbot UI component.
 */
export async function POST(request: Request) {
  try {
    const { message } = (await request.json()) as { message?: string };
    const q = (message || "").toLowerCase();

    if (q.includes("service") || q.includes("offer") || q.includes("do you do")) {
      return NextResponse.json({
        reply:
          "HyCore Networks delivers 5 core practice areas: (1) IT Infrastructure & Servers/Storage, (2) Computing Systems, (3) Software Licensing & Security, (4) Enterprise Networking & Firewalls, and (5) Audio-Visual (AV) Integration.",
        suggestLeadCapture: false,
      });
    }

    if (
      q.includes("state") ||
      q.includes("where") ||
      q.includes("location") ||
      q.includes("address") ||
      q.includes("office") ||
      q.includes("south")
    ) {
      return NextResponse.json({
        reply: `Our headquarters is at ${DEFAULT_SITE_SETTINGS.address.fullText}. We serve clients across Telangana, Andhra Pradesh, Karnataka, Tamil Nadu, Kerala, and Puducherry.`,
        suggestLeadCapture: false,
      });
    }

    if (
      q.includes("call") ||
      q.includes("quote") ||
      q.includes("price") ||
      q.includes("contact") ||
      q.includes("meeting")
    ) {
      return NextResponse.json({
        reply: `You can reach us directly at ${DEFAULT_SITE_SETTINGS.phone} (Call or WhatsApp), or share your details below and our team will follow up.`,
        suggestLeadCapture: true,
      });
    }

    return NextResponse.json({
      reply: `Thanks for reaching out to HyCore Networks. For specific architecture, pricing, or AMC enquiries, call ${DEFAULT_SITE_SETTINGS.phone} or leave your contact details below for a callback.`,
      suggestLeadCapture: true,
    });
  } catch {
    return NextResponse.json(
      {
        reply: `Please contact us directly at ${DEFAULT_SITE_SETTINGS.phone}.`,
        suggestLeadCapture: false,
      },
      { status: 400 }
    );
  }
}
