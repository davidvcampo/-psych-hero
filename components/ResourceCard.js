"use client";

import Link from "next/link";
import { getResourceFiles } from "@/lib/constants";

export default function ResourceCard({ resource }) {
  const posted = resource.createdAt?.toDate
    ? resource.createdAt.toDate().toLocaleDateString("en-PH", { year: "numeric", month: "short", day: "numeric" })
    : "";

  const fileCount = getResourceFiles(resource).length;
  const isLesson = fileCount > 1;
  const Wrapper = isLesson ? Link : "a";
  const wrapperProps = isLesson
    ? { href: `/lesson?id=${resource.id}` }
    : { href: resource.fileUrl, target: "_blank", rel: "noopener noreferrer" };

  return (
    <Wrapper
      {...wrapperProps}
      className="group relative block rounded-sm border border-ink/15 bg-parchment-50 p-5 shadow-[3px_3px_0_0_rgba(31,69,114,0.14)] transition hover:-translate-y-0.5 hover:shadow-[5px_5px_0_0_rgba(31,69,114,0.22)]"
    >
      {/* punch hole, catalog-card signature */}
      <span className="absolute left-3 top-3 h-2.5 w-2.5 rounded-full border border-ink/25 bg-parchment-100" />

      <div className="flex items-start justify-between pl-4">
        <span className="rounded-sm bg-gold px-2 py-0.5 font-mono text-[11px] tracking-wide text-ink border border-ink/30">
          {resource.subjectCode}
        </span>
        <span className="font-mono text-[11px] text-ink/65">{resource.resourceType}</span>
      </div>

      <h3 className="mt-3 pl-4 font-display text-lg leading-snug text-ink">
        {resource.title}
      </h3>

      <p className="mt-1 pl-4 font-body text-sm text-ink/85">{resource.subjectName}</p>

      <div className="mt-4 flex items-center justify-between border-t border-dashed border-ink/20 pl-4 pt-3 font-body text-xs text-ink/65">
        <span>
          {resource.yearLevel}
          {isLesson ? ` · ${fileCount} files` : ""}
        </span>
        <span>Filed by {resource.uploaderName}{posted ? ` · ${posted}` : ""}</span>
      </div>
    </Wrapper>
  );
}
