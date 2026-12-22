"use client";

import { CheckCircle2, Loader2, ShieldCheck } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";

interface EnquiryFormProps {
  serviceOptions: string[];
  defaultService?: string;
  compact?: boolean;
}

export function EnquiryForm({
  serviceOptions,
  defaultService = "",
  compact = false,
}: EnquiryFormProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [service, setService] = useState(defaultService || serviceOptions[0] || "");
  const [notes, setNotes] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (defaultService) {
      setService(defaultService);
    }
  }, [defaultService]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setMessage("");

    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          email,
          company,
          service,
          notes,
          website: honeypot,
          source: "contact-enquiry-form",
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setMessage(data.error || "Please check your details and try again.");
        return;
      }

      setStatus("success");
      setMessage(
        data.message ||
          "Thank you. Your enquiry has been received by our team."
      );
      setName("");
      setPhone("");
      setEmail("");
      setCompany("");
      setNotes("");
    } catch {
      setStatus("error");
      setMessage("Unable to submit enquiry right now. Please call +91 95739 53355.");
    }
  };

  if (status === "success") {
    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6 text-center">
        <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600" aria-hidden="true" />
        <h3 className="mt-3 text-lg font-bold text-slate-900">Enquiry Submitted</h3>
        <p className="mt-1.5 text-sm text-slate-700">{message}</p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-4 rounded-lg border border-emerald-300 bg-white px-4 py-2 text-xs font-semibold text-emerald-800 hover:bg-emerald-100"
        >
          Send Another Enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      {/* Honeypot anti-spam field */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="enquiry-website">Website</label>
        <input
          id="enquiry-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      <div className={compact ? "grid gap-3 sm:grid-cols-2" : "grid gap-4 sm:grid-cols-2"}>
        <div>
          <label htmlFor="enquiry-name" className="block text-xs font-semibold text-slate-700">
            Full Name <span className="text-rose-600">*</span>
          </label>
          <input
            id="enquiry-name"
            name="name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-hycore-cyan focus:ring-2 focus:ring-hycore-cyan/20 focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="enquiry-phone" className="block text-xs font-semibold text-slate-700">
            Phone / WhatsApp <span className="text-rose-600">*</span>
          </label>
          <input
            id="enquiry-phone"
            name="phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98XXX XXXXX"
            className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-hycore-cyan focus:ring-2 focus:ring-hycore-cyan/20 focus:outline-none"
          />
        </div>
      </div>

      <div className={compact ? "grid gap-3 sm:grid-cols-2" : "grid gap-4 sm:grid-cols-2"}>
        <div>
          <label htmlFor="enquiry-email" className="block text-xs font-semibold text-slate-700">
            Work Email <span className="text-rose-600">*</span>
          </label>
          <input
            id="enquiry-email"
            name="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@company.com"
            className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-hycore-cyan focus:ring-2 focus:ring-hycore-cyan/20 focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="enquiry-company" className="block text-xs font-semibold text-slate-700">
            Company / Organization <span className="text-rose-600">*</span>
          </label>
          <input
            id="enquiry-company"
            name="company"
            type="text"
            required
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Organization or Individual"
            className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-hycore-cyan focus:ring-2 focus:ring-hycore-cyan/20 focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label htmlFor="enquiry-service" className="block text-xs font-semibold text-slate-700">
          Service of Interest <span className="text-rose-600">*</span>
        </label>
        <select
          id="enquiry-service"
          name="service"
          required
          value={service}
          onChange={(e) => setService(e.target.value)}
          className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-hycore-cyan focus:ring-2 focus:ring-hycore-cyan/20 focus:outline-none"
        >
          {serviceOptions.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="enquiry-notes" className="block text-xs font-semibold text-slate-700">
          Project Scope / City (Optional)
        </label>
        <textarea
          id="enquiry-notes"
          name="notes"
          rows={compact ? 2 : 3}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Briefly share your location, timeline, or number of users/rooms..."
          className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-hycore-cyan focus:ring-2 focus:ring-hycore-cyan/20 focus:outline-none"
        />
      </div>

      {status === "error" && (
        <p role="alert" className="rounded-lg bg-rose-50 px-3 py-2 text-xs font-medium text-rose-700">
          {message}
        </p>
      )}

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <span className="inline-flex items-center gap-1.5 text-[11px] text-slate-500">
          <ShieldCheck className="h-3.5 w-3.5 text-hycore-cyan" aria-hidden="true" />
          Protected against automated spam.
        </span>

        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-hycore-orange px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-orange-600 disabled:opacity-60"
        >
          {status === "submitting" && (
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
          )}
          {status === "submitting" ? "Sending..." : "Submit Enquiry"}
        </button>
      </div>
    </form>
  );
}
