"use client";

import { Bot, Send, X } from "lucide-react";
import { useState, type FormEvent } from "react";

interface ChatMessage {
  id: string;
  role: "bot" | "user";
  text: string;
}

const QUICK_PROMPTS = [
  "What services do you offer?",
  "Which states do you serve?",
  "Where is your office?",
  "Request a callback",
];

export function GuidedChatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "bot",
      text: "Hello! I am the HyCore Networks assistant. Ask about our IT Infrastructure, Computing, Software, Networking, or AV services—or share your details for a callback.",
    },
  ]);
  const [input, setInput] = useState("");
  const [collectingLead, setCollectingLead] = useState(false);
  const [leadName, setLeadName] = useState("");
  const [leadPhone, setLeadPhone] = useState("");
  const [leadEmail, setLeadEmail] = useState("");
  const [leadService, setLeadService] = useState("IT Infrastructure & Servers / Storage");

  const sendQuestion = async (question: string) => {
    const trimmed = question.trim();
    if (!trimmed) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      text: trimmed,
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");

    if (
      trimmed.toLowerCase().includes("callback") ||
      trimmed.toLowerCase().includes("quote") ||
      trimmed.toLowerCase().includes("contact")
    ) {
      setCollectingLead(true);
    }

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: trimmed }),
      });
      const data = await res.json();
      setMessages((prev) => [
        ...prev,
        {
          id: `b-${Date.now()}`,
          role: "bot",
          text:
            data.reply ||
            "Thank you. You can reach us at +91 95739 53355 or submit your details below.",
        },
      ]);
      if (data.suggestLeadCapture) {
        setCollectingLead(true);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `b-${Date.now()}`,
          role: "bot",
          text: "Please call us directly on +91 95739 53355 or use the Contact page form.",
        },
      ]);
    }
  };

  const submitChatLead = async (e: FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: leadName,
          phone: leadPhone,
          email: leadEmail,
          company: "Chatbot Lead",
          service: leadService,
          source: "guided-chatbot",
        }),
      });
      if (res.ok) {
        setCollectingLead(false);
        setLeadName("");
        setLeadPhone("");
        setLeadEmail("");
        setMessages((prev) => [
          ...prev,
          {
            id: `b-lead-${Date.now()}`,
            role: "bot",
            text: "Thank you! Your details have been forwarded to our team. We will get in touch shortly.",
          },
        ]);
      }
    } catch {
      // Keep form open
    }
  };

  return (
    <div className="fixed right-4 bottom-20 z-40 md:right-6 md:bottom-6">
      {open ? (
        <div className="flex w-[calc(100vw-2rem)] max-w-sm flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">
          <div className="flex items-center justify-between bg-hycore-navy px-4 py-3 text-white">
            <div className="flex items-center gap-2">
              <Bot className="h-5 w-5 text-hycore-cyan" aria-hidden="true" />
              <div>
                <p className="text-xs font-bold">HyCore Assistant</p>
                <p className="text-[10px] text-slate-300">Quick answers &amp; lead capture</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded-md p-1 text-slate-300 hover:bg-white/10 hover:text-white"
              aria-label="Close chat"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="max-h-72 space-y-2.5 overflow-y-auto bg-slate-50 p-3 text-xs">
            {messages.map((m) => (
              <div
                key={m.id}
                className={
                  m.role === "user"
                    ? "ml-8 rounded-xl bg-hycore-navy px-3 py-2 text-white"
                    : "mr-6 rounded-xl border border-slate-200 bg-white px-3 py-2 text-slate-700"
                }
              >
                {m.text}
              </div>
            ))}

            {collectingLead && (
              <form
                onSubmit={submitChatLead}
                className="space-y-2 rounded-xl border border-sky-200 bg-white p-3"
              >
                <p className="font-semibold text-slate-900">Share your contact details:</p>
                <input
                  type="text"
                  required
                  placeholder="Name"
                  value={leadName}
                  onChange={(e) => setLeadName(e.target.value)}
                  className="w-full rounded border border-slate-300 px-2.5 py-1.5 text-xs"
                />
                <input
                  type="tel"
                  required
                  placeholder="Phone (+91...)"
                  value={leadPhone}
                  onChange={(e) => setLeadPhone(e.target.value)}
                  className="w-full rounded border border-slate-300 px-2.5 py-1.5 text-xs"
                />
                <input
                  type="email"
                  required
                  placeholder="Work Email"
                  value={leadEmail}
                  onChange={(e) => setLeadEmail(e.target.value)}
                  className="w-full rounded border border-slate-300 px-2.5 py-1.5 text-xs"
                />
                <select
                  value={leadService}
                  onChange={(e) => setLeadService(e.target.value)}
                  className="w-full rounded border border-slate-300 px-2.5 py-1.5 text-xs"
                >
                  <option>IT Infrastructure &amp; Servers / Storage</option>
                  <option>Enterprise &amp; Personal Computing</option>
                  <option>Software Licensing &amp; Security</option>
                  <option>Networking, Firewalls &amp; Wi-Fi</option>
                  <option>Audio-Visual (AV) &amp; Boardrooms</option>
                </select>
                <button
                  type="submit"
                  className="w-full rounded-lg bg-hycore-orange py-1.5 text-xs font-semibold text-white hover:bg-orange-600"
                >
                  Request Callback
                </button>
              </form>
            )}
          </div>

          <div className="flex flex-wrap gap-1.5 border-t border-slate-100 bg-white px-3 py-2">
            {QUICK_PROMPTS.map((prompt) => (
              <button
                key={prompt}
                type="button"
                onClick={() => sendQuestion(prompt)}
                className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-medium text-slate-700 hover:border-hycore-cyan hover:text-hycore-navy"
              >
                {prompt}
              </button>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendQuestion(input);
            }}
            className="flex items-center gap-2 border-t border-slate-200 bg-white px-3 py-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask a question..."
              className="w-full text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none"
            />
            <button
              type="submit"
              className="rounded-lg bg-hycore-navy p-2 text-white hover:bg-slate-800"
              aria-label="Send message"
            >
              <Send className="h-3.5 w-3.5" />
            </button>
          </form>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="flex items-center gap-2 rounded-full bg-hycore-navy px-4 py-3 text-xs font-semibold text-white shadow-lg ring-1 ring-white/15 transition hover:bg-slate-900"
          aria-label="Open HyCore Assistant"
        >
          <Bot className="h-4 w-4 text-hycore-cyan" aria-hidden="true" />
          <span>Ask HyCore</span>
        </button>
      )}
    </div>
  );
}
