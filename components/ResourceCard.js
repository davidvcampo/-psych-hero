"use client";

import Link from "next/link";
import { getResourceFiles } from "@/lib/constants";

export default function ResourceCard({ resource }) {
  const posted = resource.createdAt?.toDate
    ? resource.createdAt.toDate().toLocaleDateString("en-PH", { year: "numeric", month: "short", day: "numeric" })
    : "";

  const fileCount = getResourceFiles(resource).length;
  const isLesson = fileCount > 1;
  // Every resource opens its own page, with a preview and a download button.
  const Wrapper = Link;
  const wrapperProps = { href: `/lesson?id=${resource.id}` };

  return (
    <Wrapper
      {...wrapperProps}
      className="panel group relative block p-5 transition hover:-translate-y-0.5 hover:border-ink"
    >
      {/* punch hole, catalog-card signature */}
      <span className="absolute left-3 top-3 h-2.5 w-2.5 rounded-full border border-ink/25 bg-parchment-100" />

      <div className="flex items-start justify-between pl-4">
        <span className="rounded-md bg-gold px-2 py-1 font-mono text-[11px] font-medium text-ink">
          {resource.subjectCode}
        </span>
        <span className="font-mono text-[11px] text-ink/65">{resource.resourceType}</span>
      </div>

      <h3 className="mt-3 pl-4 font-display text-xl font-semibold leading-snug text-ink">
        {resource.title}
      </h3>

      <p className="mt-1 pl-4 font-body text-sm text-ink/85">{resource.subjectName}</p>

      <div className="mt-4 flex flex-col gap-1 border-t border-dashed border-ink/20 pl-4 pt-3 font-body text-xs text-ink/65">
        <span>
          {resource.yearLevel}
          {isLesson ? ` · ${fileCount} files` : ""}
        </span>
        <span>Filed by {resource.uploaderName}{posted ? ` · ${posted}` : ""}</span>
      </div>
    </Wrapper>
  );
}
