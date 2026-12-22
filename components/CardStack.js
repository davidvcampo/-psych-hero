"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { subscribeApprovedResources } from "@/lib/firestore";

// Shown until the real files arrive
const SAMPLES = [
  { id: "a", subjectCode: "PSY 105", title: "Abnormal Psych Reviewer" },
  { id: "b", subjectCode: "PSY 101", title: "Stats Formula Sheet" },
  { id: "c", subjectCode: "GEC 101", title: "Understanding the Self Notes" },
];
const TILT = ["-rotate-3", "rotate-2", "-rotate-1"];

export default function CardStack() {
  const [latest, setLatest] = useState([]);

  useEffect(() => {
    const unsub = subscribeApprovedResources((docs) => setLatest(docs.slice(0, 3)), () => {});
    return () => unsub();
  }, []);

  const real = latest.length === 3;
  const cards = real ? latest : SAMPLES;

  return (
    <div className="mx-auto w-full max-w-sm px-2">
      {cards.map((c, i) => {
        const cls = `panel relative block px-5 pb-6 pt-4 ${TILT[i]} ${i ? "-mt-2" : ""}`;
        const inner = (
          <>
            <span aria-hidden="true" className="absolute right-4 top-4 h-3 w-3 rounded-full border border-ink/30 bg-parchment-100" />
            <span className="rounded-md bg-gold px-2 py-1 font-mono text-[11px] font-medium text-ink">{c.subjectCode}</span>
            <span className="mt-3 line-clamp-2 font-display text-lg font-semibold text-ink">{c.title}</span>
            <span className="mt-3 block border-t border-dashed border-ink/25 pt-2 font-body text-xs text-ink/65">Filed in the PSYMS library</span>
          </>
        );
        return real ? (
          <Link key={c.id} href={`/lesson?id=${c.id}`} className={`${cls} transition-transform hover:-translate-y-1`}>{inner}</Link>
        ) : (
          <div key={c.id} className={cls}>{inner}</div>
        );
      })}
    </div>
  );
}
