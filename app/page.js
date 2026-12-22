import Link from "next/link";
import Image from "next/image";
import SubjectFolders from "@/components/SubjectFolders";
import CardStack from "@/components/CardStack";

const steps = [
  {
    n: "01",
    title: "File it",
    body: "Upload your notes, reviewer, or module and tag it with the right subject code and year level — takes under two minutes.",
  },
  {
    n: "02",
    title: "It gets reviewed",
    body: "The Committee on Academic Matters checks each submission for relevance and accuracy before it goes public.",
  },
  {
    n: "03",
    title: "It joins the shelf",
    body: "Approved resources are catalogued and searchable by every PsyMS member, from freshmen to seniors.",
  },
];

export default function HomePage() {
  return (
    <div>
      {/* Hero: a catalog drawer of tabbed cards */}
      <section className="relative overflow-hidden border-b border-ink/10 bg-parchment-50">
        {/* PSYMS seal watermark: centered behind the text on phones, set to the right on desktop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 h-[120vw] w-[120vw] max-h-[760px] max-w-[760px] -translate-x-1/2 -translate-y-1/2 bg-contain bg-center bg-no-repeat opacity-[0.11] md:left-auto md:right-[-60px] md:translate-x-0 md:opacity-[0.14] lg:right-[2%]"
          style={{ backgroundImage: "url(/psyms-seal.webp)" }}
        />
        <div className="relative mx-auto grid max-w-6xl grid-cols-1 gap-12 px-5 py-12 md:grid-cols-2 md:items-center md:py-14">
          <div>
            <div className="panel mb-5 inline-flex items-center gap-4 !rounded-2xl px-4 py-3">
              <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-ink"><Image src="/psyms-logo.png" alt="Psychology Majors' Society logo" width={64} height={64} priority className="h-14 w-14 brightness-0 invert" /></span>
              <span className="font-display text-lg font-semibold leading-tight text-ink">
                Psychology Majors&rsquo; Society
                <span className="mt-0.5 block font-body text-xs font-medium text-ink/75">MSU-GSC</span>
              </span>
            </div>
            <br />
            <span className="inline-block rounded-md bg-gold px-3 py-1.5 font-body text-xs font-semibold text-ink-900">
              PSYMS Committee on Academic Matters
            </span>
            <h1 className="mt-5 font-display text-[2.6rem] font-bold leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-[3.4rem]">
              A shelf of notes and reviewers, catalogued by course.
            </h1>
            <p className="mt-5 max-w-md font-body leading-relaxed text-ink-900">
              Psych Hero is where PsyMS keeps the reviewers, modules, and
              notes that used to live scattered across group chats and hard
              drives, organized by subject code, filed by students, and
              open to every year level.
            </p>
            <div className="mt-8 grid max-w-md grid-cols-2 gap-3">
              <a href="#folders" className="btn-primary col-span-2 py-3.5 text-base">Open a subject folder</a>
              <Link href="/browse" className="btn-secondary !px-3">Search the catalog</Link>
              <Link href="/upload" className="btn-secondary !px-3">File a resource</Link>
            </div>
          </div>

          {/* Signature visual: a fanned stack of catalog cards, showing the newest files */}
          <CardStack />
        </div>
      </section>

      {/* Subject folders */}
      <section id="folders" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-ink">Browse by subject</h2>
            <p className="mt-2 max-w-lg font-body text-ink/85">
              Open a folder to see everything filed under that subject.
            </p>
          </div>
          <Link href="/browse" className="font-body text-sm font-medium text-ink/85 hover:text-ink">
            Rather search? Go to the catalog &rarr;
          </Link>
        </div>
        <div className="mt-10">
          <SubjectFolders />
        </div>
      </section>

      {/* Rationale */}
      <section className="border-t border-ink/10 bg-parchment-50">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-5 py-20 md:grid-cols-3">
          <div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-ink">Why this exists</h2>
          </div>
          <div className="md:col-span-2 space-y-4 font-body text-ink/85">
            <p>
              Every batch rebuilds the same reviewers from scratch, because
              the good ones never leave the group chat they were posted in.
              Incoming students start from zero, and continuing students
              lose hours hunting for materials that already exist somewhere
              on someone&rsquo;s drive.
            </p>
            <p>
              Psych Hero consolidates that into one catalogued library —
              covering both Psychology major subjects and the GE courses
              PsyMS members take alongside them — so finding a reviewer is a
              search, not a favor.
            </p>
          </div>
        </div>
      </section>

      {/* How it works — a real sequence, so numbers are earned */}
      <section className="border-y border-ink/15 bg-gold py-20 text-ink">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="font-display text-3xl font-bold tracking-tight">How a submission gets shelved</h2>
          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
            {steps.map((s) => (
              <div key={s.n} className="rounded-lg border border-ink/40 bg-white p-5 shadow-[4px_4px_0_0_rgba(31,69,114,0.35)]">
                <span className="font-display text-3xl font-bold text-ink">{s.n}</span>
                <h3 className="mt-2 font-display text-lg font-semibold">{s.title}</h3>
                <p className="mt-2 font-body text-sm text-ink/85">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <div className="panel px-6 py-10 text-center">
          <h2 className="font-display text-3xl font-bold tracking-tight text-ink">
            Have a reviewer sitting in your files?
          </h2>
          <p className="mx-auto mt-3 max-w-md font-body text-ink/85">
            File it once, and every batch after yours gets to use it too.
          </p>
          <Link
            href="/upload"
            className="btn-primary mt-6"
          >
            File a resource
          </Link>
        </div>
      </section>
    </div>
  );
}
