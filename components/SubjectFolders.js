"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { subscribeApprovedResources } from "@/lib/firestore";
import { SUBJECTS, TRACKS } from "@/lib/constants";

// A folder with files in it is powder blue with a sheet of paper peeking out;
// an empty one stays pale. So the drawer shows at a glance where material is.
function Folder({ subject, count }) {
  const filled = count > 0;
  const skin = filled
    ? "bg-gold group-hover:bg-[#8AA9CB]"
    : "bg-[#D9E5F2] group-hover:bg-gold-light";
  return (
    <Link href={`/browse?subject=${encodeURIComponent(subject.code)}`} className="group relative flex flex-col pt-7">
      {filled && (
        <span aria-hidden="true" className="absolute right-4 top-3 h-8 w-3/5 rounded-t-md border border-ink/10 bg-white transition-transform group-hover:-translate-y-1.5" />
      )}
      <span className={`absolute left-0 top-0 h-7 rounded-t-xl px-3 pt-1.5 font-mono text-[11px] font-medium text-ink transition-colors ${skin}`}>
        {subject.code}
      </span>
      <div className={`relative flex min-h-[124px] flex-1 flex-col justify-between gap-3 rounded-2xl rounded-tl-none p-4 shadow-[0_10px_20px_-14px_rgba(31,69,114,0.55)] transition-colors ${skin}`}>
        <p className="font-display text-[15px] font-semibold leading-snug text-ink sm:text-lg">{subject.name}</p>
        <p className="font-body text-xs font-medium text-ink/85">
          {count === null ? "\u00a0" : count === 0 ? "No files yet" : `${count} ${count === 1 ? "file" : "files"}`}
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
            <div className="mt-5 grid grid-cols-2 gap-x-3 gap-y-5 sm:gap-x-5 sm:gap-y-6 md:grid-cols-3 lg:grid-cols-4">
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
