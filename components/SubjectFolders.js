"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { subscribeApprovedResources } from "@/lib/firestore";
import { SUBJECTS, TRACKS } from "@/lib/constants";

// Tab color per track, so the two big groups read apart at a glance.
const TAB_STYLE = {
  major: "bg-gold",
  ge: "bg-gold-light",
  other: "bg-parchment-200",
};

function Folder({ subject, count }) {
  return (
    <Link href={`/browse?subject=${encodeURIComponent(subject.code)}`} className="group relative flex flex-col pt-7">
      <span className={`absolute left-0 top-0 h-[29px] rounded-t-lg border border-b-0 border-ink/40 px-3 pt-1.5 font-mono text-[11px] font-medium text-ink ${TAB_STYLE[subject.track]}`}>
        {subject.code}
      </span>
      <div className="panel flex min-h-[120px] flex-1 flex-col justify-between gap-3 rounded-tl-none !border-ink/40 p-4 transition group-hover:-translate-y-0.5 group-hover:!border-ink">
        <p className="font-display text-[15px] font-semibold leading-snug text-ink sm:text-lg">{subject.name}</p>
        <p className="font-body text-xs">
          {count === null ? (
            "\u00a0"
          ) : count === 0 ? (
            <span className="text-ink/60">No files yet</span>
          ) : (
            <span className="inline-block rounded-full bg-ink px-2.5 py-1 font-semibold text-white">{count} {count === 1 ? "file" : "files"}</span>
          )}
        </p>
      </div>
    </Link>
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
            <h3 className="font-display text-xl font-semibold text-ink">{t.title}</h3>
            <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-6 sm:gap-x-5 lg:grid-cols-3">
              {subjects.map((s) => (
                <Folder
                  key={s.code}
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
