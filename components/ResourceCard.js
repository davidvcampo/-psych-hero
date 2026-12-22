"use client";

import Link from "next/link";
import { getResourceFiles } from "@/lib/constants";

export default function ResourceCard({ resource }) {
  const posted = resource.createdAt?.toDate
    ? resource.createdAt.toDate().toLocaleDateString("en-PH", { year: "numeric", month: "short", day: "numeric" })
    : "";
  const fileCount = getResourceFiles(resource).length;

  // Every resource opens its own page, with a preview and a download button.
  return (
    <Link href={`/lesson?id=${resource.id}`} className="panel group flex flex-col overflow-hidden transition hover:border-ink/40">
      <div className="flex items-center justify-between gap-3 bg-gold px-5 py-2.5">
        <span className="font-mono text-xs font-medium text-ink">{resource.subjectCode}</span>
        <span className="font-body text-xs font-semibold text-ink">{resource.resourceType}</span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-xl font-semibold leading-snug text-ink group-hover:underline group-hover:underline-offset-4">{resource.title}</h3>
        <p className="mt-1.5 font-body text-sm text-ink/85">{resource.subjectName}</p>
        <div className="mt-auto pt-5 font-body text-xs leading-relaxed text-ink/65">
          <p>{resource.yearLevel}{fileCount > 1 ? `, ${fileCount} files` : ""}</p>
          <p>Filed by {resource.uploaderName}{posted ? ` on ${posted}` : ""}</p>
        </div>
      </div>
    </Link>
  );
}
