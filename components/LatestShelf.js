"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { subscribeApprovedResources } from "@/lib/firestore";

// The three newest approved files. Shows nothing until there is something real to show.
export default function LatestShelf() {
  const [latest, setLatest] = useState([]);

  useEffect(() => {
    const unsub = subscribeApprovedResources((docs) => setLatest(docs.slice(0, 3)));
    return () => unsub();
  }, []);

  if (latest.length === 0) return null;

  return (
    <div className="panel relative w-full max-w-md justify-self-center p-2 md:justify-self-end">
      <h2 className="px-4 pb-2 pt-3 font-display text-lg font-semibold text-ink">Newly filed</h2>
      <ul>
        {latest.map((r) => (
          <li key={r.id} className="border-t border-ink/10">
            <Link href={`/lesson?id=${r.id}`} className="group flex items-start gap-3 rounded-xl px-4 py-3 transition hover:bg-parchment-100">
              <span className="mt-0.5 shrink-0 rounded-md bg-gold px-2 py-1 font-mono text-[11px] font-medium text-ink">{r.subjectCode}</span>
              <span className="min-w-0">
                <span className="block font-display text-base leading-snug text-ink">{r.title}</span>
                <span className="block font-body text-xs text-ink/65">{r.resourceType}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
