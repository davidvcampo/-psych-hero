"use client";

import { useEffect, useState } from "react";
import { subscribeTopContributors } from "@/lib/firestore";

export default function SpotlightPage() {
  const [contributors, setContributors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const unsub = subscribeTopContributors((list) => {
      setContributors(list);
      setLoading(false);
    }, () => {
      setFailed(true);
      setLoading(false);
    });
    return () => unsub();
  }, []);

  return (
    <div className="mx-auto max-w-3xl px-5 py-14">
      <h1 className="page-title">Contributor spotlight</h1>
      <p className="mt-2 font-body text-ink/85">
        The psyCOOLogy: EngAGE Spotlight. Every approved filing counts toward this list. These are the members
        keeping the shelf stocked.
      </p>

      <div className="mt-10">
        {failed ? (
          <p className="font-body text-sm text-red-700">The spotlight couldn&rsquo;t load. Check your internet and refresh the page.</p>
        ) : loading ? (
          <p className="font-body text-sm text-ink/65">Loading…</p>
        ) : contributors.length === 0 ? (
          <div className="rounded-sm border border-dashed border-ink/25 px-6 py-16 text-center">
            <p className="font-display text-lg text-ink">No spotlight yet.</p>
            <p className="mt-2 font-body text-sm text-ink/85">
              The first approved resource earns the first spot.
            </p>
          </div>
        ) : (
          <ol className="space-y-3">
            {contributors.map((c, i) => (
              <li
                key={c.id}
                className={`flex items-center justify-between gap-3 rounded-2xl px-5 ${
                  i === 0 ? "bg-ink py-6 text-white" : i < 3 ? "bg-gold py-5 text-ink" : "panel py-4 text-ink"
                }`}
              >
                <div className="flex min-w-0 items-center gap-4">
                  <span className="w-8 shrink-0 font-display text-2xl font-semibold">{i + 1}</span>
                  <span className={`break-words ${i === 0 ? "font-display text-xl font-semibold" : "font-body font-semibold"}`}>{c.name}</span>
                </div>
                <span className="shrink-0 font-body text-sm font-semibold">{c.approvedUploads} filed</span>
              </li>
            ))}
          </ol>
        )}
      </div>
    </div>
  );
}
