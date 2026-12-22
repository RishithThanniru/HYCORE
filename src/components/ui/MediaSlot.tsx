import { Camera, FileText, PlayCircle } from "lucide-react";
import type { MediaSlotMeta } from "@/types/content";
import { cn } from "@/lib/utils";

interface MediaSlotProps {
  slot: MediaSlotMeta;
  className?: string;
}

export function MediaSlot({ slot, className }: MediaSlotProps) {
  if (slot.imageUrl) {
    return (
      <div
        className={cn(
          "relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-100",
          className
        )}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={slot.imageUrl}
          alt={slot.label}
          className="h-full w-full object-cover"
        />
      </div>
    );
  }

  const Icon =
    slot.kind === "video"
      ? PlayCircle
      : slot.kind === "brochure"
      ? FileText
      : Camera;

  const tagLabel =
    slot.kind === "video"
      ? "VIDEO SLOT"
      : slot.kind === "brochure"
      ? "BROCHURE PREVIEW SLOT"
      : "PHOTO SLOT";

  return (
    <div
      className={cn(
        "relative flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 bg-gradient-to-br from-slate-50 via-white to-sky-50/60 p-6 text-center",
        slot.aspectRatio === "16:9"
          ? "aspect-video"
          : slot.aspectRatio === "16:10"
          ? "aspect-[16/10]"
          : slot.aspectRatio === "3:4"
          ? "aspect-[3/4]"
          : "aspect-[4/3]",
        className
      )}
    >
      <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-hycore-navy/5 text-hycore-navy">
        <Icon className="h-6 w-6" aria-hidden="true" />
      </div>
      <span className="mb-1.5 inline-flex items-center rounded-full border border-sky-200 bg-sky-50 px-2.5 py-0.5 font-mono text-[11px] font-semibold tracking-wider text-sky-800 uppercase">
        {tagLabel} • {slot.recommendedSize}
      </span>
      <p className="text-sm font-semibold text-slate-900">{slot.label}</p>
      <p className="mt-1.5 max-w-md text-xs leading-relaxed text-slate-600">
        {slot.notes}
      </p>
    </div>
  );
}
