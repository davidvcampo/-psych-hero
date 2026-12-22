"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { useAuth } from "./AuthProvider";

const navLinks = [
  { href: "/#folders", label: "Subjects" },
  { href: "/browse", label: "Browse" },
  { href: "/upload", label: "Contribute" },
  { href: "/spotlight", label: "Spotlight" },
];

export default function Navbar() {
  const { user, profile, signOut } = useAuth();
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-ink/15 bg-gold text-ink">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
        <Link href="/" onClick={() => setOpen(false)} className="flex shrink-0 items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-ink"><Image src="/psyms-logo.png" alt="PSYMS logo" width={44} height={44} priority className="h-10 w-10" /></span>
          <span className="whitespace-nowrap font-display text-xl font-semibold tracking-tight text-ink">
            Psych Hero
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {navLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={pathname === l.href ? "page" : undefined}
              className={`rounded-full px-4 py-2 font-body text-sm font-semibold transition ${pathname === l.href ? "bg-white/60 text-ink" : "text-ink hover:bg-white/35"}`}
            >
              {l.label}
            </Link>
          ))}
          {profile?.role === "moderator" && (
            <Link
              href="/admin"
              className={`rounded-full px-4 py-2 font-body text-sm font-semibold text-ink transition ${pathname === "/admin" ? "bg-white/60" : "hover:bg-white/35"}`}
            >
              Moderation
            </Link>
          )}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          {user ? (
            <>
              <span className="max-w-[11rem] truncate font-body text-sm text-ink">
                {profile?.name || user.email}
              </span>
              <button
                onClick={signOut}
                className="whitespace-nowrap rounded-full border border-ink/40 px-4 py-1.5 font-body text-sm font-semibold text-ink transition hover:bg-ink hover:text-white"
              >
                Log out
              </button>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="font-body text-sm font-medium text-ink/85 hover:text-ink"
              >
                Log in
              </Link>
              <Link
                href="/signup"
                className="whitespace-nowrap rounded-full bg-ink px-4 py-2 font-body text-sm font-semibold text-white transition hover:bg-ink-800"
              >
                Join Psych Hero
              </Link>
            </>
          )}
        </div>

        <button
          className="flex h-11 w-11 items-center justify-center rounded-full border border-ink/40 lg:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          <span className="font-body text-ink">{open ? "×" : "≡"}</span>
        </button>
      </div>

      {open && (
        <div className="border-t border-ink/20 bg-gold px-5 py-4 lg:hidden">
          <div className="flex flex-col gap-4">
            {navLinks.map((l) => (
              <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="font-body text-ink">
                {l.label}
              </Link>
            ))}
            {profile?.role === "moderator" && (
              <Link href="/admin" onClick={() => setOpen(false)} className="font-body font-bold text-ink">
                Moderation
              </Link>
            )}
            <div className="mt-2 border-t border-ink/20 pt-4">
              {user ? (
                <button onClick={() => { setOpen(false); signOut(); }} className="font-body text-ink">
                  Log out ({profile?.name || user.email})
                </button>
              ) : (
                <div className="flex gap-4">
                  <Link href="/login" onClick={() => setOpen(false)} className="font-body text-ink">
                    Log in
                  </Link>
                  <Link href="/signup" onClick={() => setOpen(false)} className="font-body font-bold text-ink">
                    Join
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
