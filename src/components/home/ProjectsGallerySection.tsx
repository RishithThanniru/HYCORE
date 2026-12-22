import { MapPin } from "lucide-react";
import { MediaSlot } from "@/components/ui/MediaSlot";
import { ToConfirmBadge } from "@/components/ui/ToConfirmBadge";
import type { ProjectItem } from "@/types/content";

interface ProjectsGallerySectionProps {
  projects: ProjectItem[];
  showPlaceholders?: boolean;
}

const PLACEHOLDER_ITEMS: ProjectItem[] = [
  {
    id: "placeholder-1",
    title: "Enterprise Campus Networking & Wi-Fi Deployment",
    clientOrSector: "Corporate / IT Park [TO CONFIRM]",
    location: "Hyderabad, Telangana",
    pillar: "networking",
    summary:
      "Placeholder card for an upcoming verified networking & NGFW case study.",
  },
  {
    id: "placeholder-2",
    title: "Executive Boardroom & Hybrid Conferencing AV",
    clientOrSector: "Enterprise Workspace [TO CONFIRM]",
    location: "Bengaluru, Karnataka",
    pillar: "av",
    summary:
      "Placeholder card for an upcoming verified boardroom AV integration project.",
  },
  {
    id: "placeholder-3",
    title: "Server Rack, Storage & Structured Cabling Rollout",
    clientOrSector: "Manufacturing / Industrial [TO CONFIRM]",
    location: "Chennai, Tamil Nadu",
    pillar: "it-infrastructure",
    summary:
      "Placeholder card for an upcoming verified IT infrastructure deployment.",
  },
];

export function ProjectsGallerySection({
  projects,
  showPlaceholders = false,
}: ProjectsGallerySectionProps) {
  // Hidden on the live site while empty, per project specification
  if (projects.length === 0 && !showPlaceholders) {
    return null;
  }

  const items = projects.length > 0 ? projects : PLACEHOLDER_ITEMS;
  const isPlaceholderMode = projects.length === 0;

  return (
    <section
      id="projects"
      className="border-t border-slate-200 bg-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold tracking-wider text-hycore-violet uppercase">
              Project Gallery
            </p>
            <h2 className="mt-2 text-3xl font-bold text-hycore-navy">
              Selected Deployments Across Southern India
            </h2>
          </div>
          {isPlaceholderMode && <ToConfirmBadge label="PLACEHOLDER PREVIEW" />}
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {items.map((project) => (
            <article
              key={project.id}
              className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50"
            >
              <MediaSlot
                slot={{
                  slotId: `project-${project.id}`,
                  kind: "photo",
                  label: project.title,
                  recommendedSize: "1200 × 800 px",
                  aspectRatio: "4:3",
                  notes: "[PROJECT PHOTO SLOT] Upload verified project photo via Sanity CMS.",
                  imageUrl: project.imageUrl,
                }}
                className="rounded-none border-0 border-b border-slate-200"
              />
              <div className="p-5">
                <div className="flex items-center justify-between gap-2 text-[11px] font-semibold text-sky-800">
                  <span className="uppercase">{project.pillar}</span>
                  <span className="inline-flex items-center gap-1 text-slate-500">
                    <MapPin className="h-3 w-3" aria-hidden="true" />
                    {project.location}
                  </span>
                </div>
                <h3 className="mt-2 text-base font-bold text-slate-900">
                  {project.title}
                </h3>
                <p className="mt-1 text-xs font-medium text-slate-500">
                  {project.clientOrSector}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">
                  {project.summary}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
