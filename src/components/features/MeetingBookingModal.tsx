"use client";

import { Calendar, CheckCircle2, Clock, X } from "lucide-react";
import { useState, type FormEvent } from "react";

interface MeetingBookingModalProps {
  open: boolean;
  onClose: () => void;
  calcomLink?: string;
}

const TIME_SLOTS = [
  "10:00 AM – 11:00 AM IST",
  "11:30 AM – 12:30 PM IST",
  "02:30 PM – 03:30 PM IST",
  "04:00 PM – 05:00 PM IST",
];

export function MeetingBookingModal({
  open,
  onClose,
  calcomLink,
}: MeetingBookingModalProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [slot, setSlot] = useState(TIME_SLOTS[0]);
  const [topic, setTopic] = useState("IT Infrastructure & Networking");
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  if (!open) return null;

  const handleRequestSlot = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          email,
          company: "Meeting Booking Request",
          service: topic,
          notes: `Requested Meeting Slot: ${date} at ${slot}`,
          source: "meeting-booking-modal",
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Unable to request slot.");
        setSubmitting(false);
        return;
      }
      setSubmitted(true);
      setSubmitting(false);
    } catch {
      setError("Network error. Please call +91 95739 53355.");
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
    >
      <div className="relative w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
          aria-label="Close booking dialog"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="flex items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-hycore-orange/10 text-hycore-orange">
            <Calendar className="h-5 w-5" />
          </div>
          <div>
            <h2 id="booking-modal-title" className="text-lg font-bold text-slate-900">
              Book a Consultation
            </h2>
            <p className="text-xs text-slate-500">
              30-minute discovery call • Hyderabad &amp; South India
            </p>
          </div>
        </div>

        {calcomLink ? (
          <div className="mt-5 space-y-4">
            <p className="text-sm text-slate-600">
              Select a live slot via our Cal.com scheduler:
            </p>
            <iframe
              src={calcomLink}
              title="HyCore Networks Consultation Scheduler"
              className="h-[420px] w-full rounded-xl border border-slate-200"
            />
          </div>
        ) : submitted ? (
          <div className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50 p-5 text-center">
            <CheckCircle2 className="mx-auto h-8 w-8 text-emerald-600" />
            <p className="mt-2 text-sm font-semibold text-slate-900">
              Meeting Request Received
            </p>
            <p className="mt-1 text-xs text-slate-600">
              Requested {date} ({slot}) for {topic}. Our team will confirm your
              calendar invite shortly.
            </p>
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                onClose();
              }}
              className="mt-4 rounded-lg bg-hycore-navy px-4 py-2 text-xs font-semibold text-white"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleRequestSlot} className="mt-5 space-y-3.5">
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  Name *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  Phone *
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  placeholder="+91 98XXX XXXXX"
                />
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  Work Email *
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  placeholder="you@company.com"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  Topic *
                </label>
                <select
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                >
                  <option>IT Infrastructure &amp; Networking</option>
                  <option>Computing &amp; Software</option>
                  <option>AV &amp; Boardroom Integration</option>
                  <option>Annual Maintenance Contract (AMC)</option>
                </select>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  Preferred Date *
                </label>
                <input
                  type="date"
                  required
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  Preferred Time *
                </label>
                <select
                  value={slot}
                  onChange={(e) => setSlot(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                >
                  {TIME_SLOTS.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {error && <p className="text-xs text-rose-600">{error}</p>}

            <div className="flex items-center justify-between pt-2">
              <span className="inline-flex items-center gap-1 text-[11px] text-slate-500">
                <Clock className="h-3.5 w-3.5" />
                IST Business Hours
              </span>
              <button
                type="submit"
                disabled={submitting}
                className="rounded-lg bg-hycore-orange px-5 py-2.5 text-xs font-semibold text-white hover:bg-orange-600 disabled:opacity-60"
              >
                {submitting ? "Requesting..." : "Request Meeting"}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
