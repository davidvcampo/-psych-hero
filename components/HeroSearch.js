"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function HeroSearch() {
  const router = useRouter();
  const [q, setQ] = useState("");
  return (
    <form
      role="search"
      action="/browse"
      onSubmit={(e) => {
        e.preventDefault();
        router.push(q.trim() ? `/browse?q=${encodeURIComponent(q.trim())}` : "/browse");
      }}
      className="flex max-w-lg items-center gap-2 rounded-full bg-white p-1.5 shadow-[0_16px_36px_-18px_rgba(24,58,99,0.7)] focus-within:ring-4 focus-within:ring-white/60"
    >
      <input
        type="search"
        name="q"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        aria-label="Search the catalog"
        placeholder="Subject or topic"
        className="min-w-0 flex-1 bg-transparent px-4 font-body text-base text-ink outline-none placeholder:text-ink/55"
      />
      <button type="submit" className="btn-primary px-5">Search</button>
    </form>
  );
}
