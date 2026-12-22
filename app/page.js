import Link from "next/link";
import SubjectFolders from "@/components/SubjectFolders";
import HeroSearch from "@/components/HeroSearch";
import LatestShelf from "@/components/LatestShelf";

const steps = [
  {
    title: "File it",
    body: "Upload your notes, reviewer, or module and tag it with the right subject code and year level — takes under two minutes.",
  },
  {
    title: "It gets reviewed",
    body: "The Committee on Academic Matters checks each submission for relevance and accuracy before it goes public.",
  },
  {
    title: "It joins the shelf",
    body: "Approved resources are catalogued and searchable by every PsyMS member, from freshmen to seniors.",
  },
];

export default function HomePage() {
  return (
    <div>
      {/* Hero: powder blue, the seal faint behind, search first */}
      <section className="relative overflow-hidden bg-gold">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 h-[125vw] w-[125vw] max-h-[600px] max-w-[600px] -translate-x-1/2 -translate-y-1/2 bg-contain bg-center bg-no-repeat opacity-[0.16] brightness-0 invert md:left-auto md:right-[-40px] lg:right-[3%] md:translate-x-0 md:opacity-[0.24]"
          style={{ backgroundImage: "url(/psyms-seal.webp)" }}
        />
        <div className="relative mx-auto grid max-w-6xl grid-cols-1 gap-10 px-5 py-14 md:grid-cols-[1.15fr_0.85fr] md:items-center md:py-24">
          <div>
            <h1 className="max-w-2xl font-display text-[2.6rem] font-semibold leading-[1.06] tracking-tight text-ink-900 sm:text-5xl lg:text-[3.5rem]">
              A shelf of notes and reviewers, catalogued by course.
            </h1>
            <p className="mt-5 max-w-md font-body text-base leading-relaxed text-ink-900">
              The Psychology Majors&rsquo; Society of MSU-GSC keeps its reviewers, modules, and notes here, filed by students and open to every year level.
            </p>
            <div className="mt-8">
              <HeroSearch />
            </div>
            <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 font-body text-sm font-semibold text-ink-900">
              <a href="#folders" className="underline decoration-ink/40 underline-offset-4 hover:decoration-ink">Open a subject folder</a>
              <Link href="/upload" className="underline decoration-ink/40 underline-offset-4 hover:decoration-ink">File a resource</Link>
            </div>
          </div>
          <LatestShelf />
        </div>
      </section>

      {/* Subject folders */}
      <section id="folders" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-16 md:py-20">
        <h2 className="font-display text-3xl font-semibold tracking-tight text-ink">Browse by subject</h2>
        <p className="mt-2 max-w-lg font-body text-ink/85">
          Open a folder to see its files. The darker folders already have material inside.
        </p>
        <div className="mt-10">
          <SubjectFolders />
        </div>
      </section>

      {/* Why, and how a file gets in (a real sequence, so it is numbered) */}
      <section className="border-t border-ink/10 bg-white">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-14 px-5 py-16 md:grid-cols-2 md:py-20">
          <div>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-ink">Why this exists</h2>
            <p className="mt-5 max-w-md font-display text-xl leading-relaxed text-ink">
              Every batch rebuilds the same reviewers from scratch, because the good ones never leave the group chat they were posted in.
            </p>
            <p className="mt-4 max-w-md font-body leading-relaxed text-ink/85">
              Psych Hero keeps them in one catalogue, for Psychology major subjects and GE courses, so finding a reviewer is a search, not a favor.
            </p>
          </div>
          <div>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-ink">How a file gets shelved</h2>
            <ol className="mt-6">
              {steps.map((s, i) => (
                <li key={s.title} className="relative flex gap-5 pb-7 last:pb-0">
                  {i < steps.length - 1 && <span aria-hidden="true" className="absolute left-5 top-10 h-full w-0.5 -translate-x-1/2 bg-gold" />}
                  <span className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ink font-display text-base font-semibold text-white">{i + 1}</span>
                  <div className="pt-1.5">
                    <h3 className="font-display text-lg font-semibold text-ink">{s.title}</h3>
                    <p className="mt-1 max-w-sm font-body text-sm leading-relaxed text-ink/85">{s.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Invitation to contribute */}
      <section className="bg-gold-light">
        <div className="mx-auto max-w-6xl px-5 py-16 text-center">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-ink-900">Have a reviewer sitting in your files?</h2>
          <p className="mx-auto mt-3 max-w-md font-body text-ink-900">File it once, and every batch after yours gets to use it too.</p>
          <Link href="/upload" className="btn-primary mt-7">File a resource</Link>
        </div>
      </section>
    </div>
  );
}
