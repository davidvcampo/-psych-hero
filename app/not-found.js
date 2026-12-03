import Link from "next/link";

export default function NotFound() {
  return (
    <div className="tex-halftone flex flex-1 flex-col justify-center"><div className="mx-auto flex min-h-[60vh] max-w-lg flex-col items-center justify-center px-5 text-center">
      <span className="font-mono text-xs text-ink/65">CARD NOT FOUND</span>
      <h1 className="mt-2 font-display text-3xl text-ink">
        Nothing filed under that call number.
      </h1>
      <p className="mt-3 font-body text-ink/85">
        The page you&rsquo;re looking for isn&rsquo;t in the catalog.
      </p>
      <Link
        href="/"
        className="mt-6 rounded-full bg-gold px-6 py-3 font-body text-sm font-medium text-ink border border-ink/30"
      >
        Back to the shelf
      </Link>
    </div></div>
  );
}
