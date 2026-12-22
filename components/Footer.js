import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto max-w-6xl px-5 py-12">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <div className="flex items-center gap-4 font-display text-xl font-semibold">
              <Image src="/psyms-logo.png" alt="PSYMS logo" width={64} height={64} className="h-16 w-16 brightness-0 invert" />
              <span>Psych Hero</span>
            </div>
            <p className="mt-4 max-w-sm font-body text-sm leading-relaxed text-white/80">
              A library of notes, reviewers, and modules, built by PsyMS members for PsyMS members.
            </p>
          </div>
          <div className="font-body text-sm text-white/80">
            <p>Psychology Majors&rsquo; Society, MSU-GSC</p>
            <p className="mt-1 font-display text-base italic text-gold-light">per mentem ad cor, per munus ad animam</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
