"use client";

import { NextStudio } from "next-sanity/studio";
import config from "../../../../sanity.config";
import { isSanityConfigured } from "@/sanity/env";

export default function StudioPage() {
  if (!isSanityConfigured) {
    return (
      <div className="mx-auto max-w-xl px-6 py-20 text-center">
        <h1 className="text-2xl font-bold text-hycore-navy">
          Sanity Studio Not Yet Connected
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-600">
          Set <code className="rounded bg-slate-100 px-1.5 py-0.5">NEXT_PUBLIC_SANITY_PROJECT_ID</code>{" "}
          and <code className="rounded bg-slate-100 px-1.5 py-0.5">NEXT_PUBLIC_SANITY_DATASET</code>{" "}
          in <code className="rounded bg-slate-100 px-1.5 py-0.5">.env.local</code> to launch the
          embedded Sanity Studio for editing all text and images.
        </p>
      </div>
    );
  }

  return <NextStudio config={config} />;
}
