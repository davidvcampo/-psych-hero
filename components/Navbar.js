"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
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

  return (
    <header className="sticky top-0 z-40 border-b border-gold/30 bg-ink text-parchment-100">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <Link href="/" className="flex items-center gap-3">
          <Image src="/psyms-logo.png" alt="PSYMS logo" width={44} height={44} priority className="h-11 w-11" />
          <span className="font-display text-xl tracking-tight text-parchment-100">
            Psych Hero
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="font-body text-sm font-medium text-parchment-100/80 transition hover:text-gold"
            >
              {l.label}
            </Link>
          ))}
          {profile?.role === "moderator" && (
            <Link
              href="/admin"
              className="font-body text-sm font-medium text-gold transition hover:text-white"
            >
              Moderation
            </Link>
          )}
        </nav>

        <div className="hidden items-center gap-4 md:flex">
          {user ? (
            <>
              <span className="font-mono text-xs text-parchment-100/70">
                {profile?.name || user.email}
              </span>
              <button
                onClick={signOut}
                className="rounded-full border border-gold/60 px-4 py-1.5 font-body text-sm text-gold transition hover:bg-gold hover:text-ink"
              >
                Log out
              </button>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="font-body text-sm font-medium text-parchment-100/80 hover:text-gold"
              >
                Log in
              </Link>
              <Link
                href="/signup"
                className="rounded-full bg-gold px-4 py-1.5 font-body text-sm font-medium text-ink transition hover:bg-gold-light"
              >
                Join PsychHero
              </Link>
            </>
          )}
        </div>

        <button
          className="flex h-9 w-9 items-center justify-center rounded-full border border-gold/50 md:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          <span className="font-body text-gold">{open ? "×" : "≡"}</span>
        </button>
      </div>

      {open && (
        <div className="border-t border-gold/20 bg-ink px-5 py-4 md:hidden">
          <div className="flex flex-col gap-4">
            {navLinks.map((l) => (
              <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="font-body text-parchment-100/90">
                {l.label}
              </Link>
            ))}
            {profile?.role === "moderator" && (
              <Link href="/admin" onClick={() => setOpen(false)} className="font-body text-gold">
                Moderation
              </Link>
            )}
            <div className="mt-2 border-t border-gold/20 pt-4">
              {user ? (
                <button onClick={signOut} className="font-body text-parchment-100/90">
                  Log out ({profile?.name || user.email})
                </button>
              ) : (
                <div className="flex gap-4">
                  <Link href="/login" onClick={() => setOpen(false)} className="font-body text-parchment-100/90">
                    Log in
                  </Link>
                  <Link href="/signup" onClick={() => setOpen(false)} className="font-body font-medium text-gold">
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
