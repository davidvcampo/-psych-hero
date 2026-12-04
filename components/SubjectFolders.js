"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { subscribeApprovedResources } from "@/lib/firestore";
import { SUBJECTS, TRACKS } from "@/lib/constants";
import Reveal from "@/components/Reveal";

// Tab color per track, so the two big groups read apart at a glance.
const TAB_STYLE = {
  major: "bg-gold text-ink border border-ink/30",
  ge: "bg-parchment-200 text-ink",
  other: "bg-gold-light text-ink",
};

function Folder({ subject, count, index = 0 }) {
  return (
    <Reveal delay={(index % 3) * 90}>
    <Link
      href={`/browse?subject=${encodeURIComponent(subject.code)}`}
      className="lift group relative block pt-6"
    >
      <span
        className={`absolute left-0 top-0 rounded-t-md px-3 py-1 font-mono text-[11px] tracking-wide ${TAB_STYLE[subject.track]}`}
      >
        {subject.code}
      </span>
      <div className="flex min-h-[116px] flex-col justify-between rounded-sm rounded-tl-none border border-ink/20 bg-parchment-100 p-4 shadow-[3px_3px_0_0_rgba(31,69,114,0.14)] transition group-hover:border-ink/60 group-hover:bg-parchment-50">
        <p className="line-clamp-3 font-display text-base leading-snug text-ink">
          {subject.name}
        </p>
        <p className="mt-3 font-body text-xs text-ink/55">
          {count === null
            ? " "
            : count === 0
            ? "No files yet"
            : `${count} ${count === 1 ? "file" : "files"}`}
        </p>
      </div>
    </Link>
    </Reveal>
  );
}

export default function SubjectFolders() {
  // null = still loading, so we don't flash "No files yet" on every folder.
  const [counts, setCounts] = useState(null);

  useEffect(() => {
    const unsub = subscribeApprovedResources((docs) => {
      const next = {};
      docs.forEach((d) => {
        next[d.subjectCode] = (next[d.subjectCode] || 0) + 1;
      });
      setCounts(next);
    });
    return () => unsub();
  }, []);

  return (
    <div className="space-y-12">
      {TRACKS.map((t) => {
        const subjects = SUBJECTS.filter((s) => s.track === t.id);
        if (subjects.length === 0) return null;
        return (
          <div key={t.id}>
            <h3 className="font-display text-lg text-ink">{t.title}</h3>
            <div className="mt-4 grid gap-x-5 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
              {subjects.map((s, i) => (
                <Folder
                  key={s.code}
                  index={i}
                  subject={s}
                  count={counts === null ? null : counts[s.code] || 0}
                />
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
