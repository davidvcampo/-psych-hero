"use client";

import { useEffect, useState } from "react";
import { isEmbedded } from "@/lib/googleAuth";

// Inside another website the button opens this page in its own tab instead,
// because Google sign-in only works there.
const buttonClass =
  "flex w-full items-center justify-center gap-3 rounded-full border border-ink/20 bg-parchment-50 px-6 py-3 font-body text-sm font-medium text-ink transition hover:border-ink disabled:opacity-60";

export default function GoogleButton({ path, busy, onClick }) {
  const [embedded, setEmbedded] = useState(false);

  useEffect(() => {
    setEmbedded(isEmbedded());
  }, []);

  if (embedded) {
    return (
      <div className="mt-8">
        <a href={path} target="_blank" rel="noopener" className={buttonClass}>
          <GoogleIcon />
          Continue with Google (new tab)
        </a>
        <p className="mt-2 font-body text-xs text-ink/85">
          Google doesn&apos;t allow sign-in inside another website. Psych Hero will open in a new tab.
          Tap &quot;Continue with Google&quot; there and keep using it in that tab.
        </p>
      </div>
    );
  }

  return (
    <button type="button" onClick={onClick} disabled={busy} className={`mt-8 ${buttonClass}`}>
      <GoogleIcon />
      {busy ? "Connecting…" : "Continue with Google"}
    </button>
  );
}

function GoogleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" xmlns="http://www.w3.org/2000/svg">
      <path fill="#4285F4" d="M17.64 9.2c0-.64-.06-1.25-.16-1.84H9v3.48h4.84a4.14 4.14 0 0 1-1.8 2.72v2.26h2.92c1.7-1.57 2.68-3.88 2.68-6.62z" />
      <path fill="#34A853" d="M9 18c2.43 0 4.47-.8 5.96-2.18l-2.92-2.26c-.81.54-1.84.86-3.04.86-2.34 0-4.32-1.58-5.03-3.71H.96v2.33A9 9 0 0 0 9 18z" />
      <path fill="#FBBC05" d="M3.97 10.71A5.4 5.4 0 0 1 3.68 9c0-.59.1-1.17.29-1.71V4.96H.96A9 9 0 0 0 0 9c0 1.45.35 2.83.96 4.04l3.01-2.33z" />
      <path fill="#EA4335" d="M9 3.58c1.32 0 2.51.45 3.44 1.35l2.59-2.59C13.46.89 11.43 0 9 0A9 9 0 0 0 .96 4.96l3.01 2.33C4.68 5.16 6.66 3.58 9 3.58z" />
    </svg>
  );
}
