import Image from "next/image";
import Link from "next/link";
import { createReader } from "@keystatic/core/reader";
import keystaticConfig from "../../../keystatic.config";
import TypewriterRoles from "@/components/TypewriterRoles";

// The publication shown on the home page. Falls back to the most recent one
// if this entry is ever renamed or removed.
const FEATURED_PUBLICATION = "toward-sustainable-digital-payment-adoption";

const cardClass =
  "flex flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-white/30 hover:bg-white/[0.06]";
const labelClass = "text-xs uppercase tracking-[0.2em] text-neutral-400";

export default async function Home() {
  const reader = createReader(process.cwd(), keystaticConfig);
  const [rawPublications, rawProjects] = await Promise.all([
    reader.collections.publications.all(),
    reader.collections.projects.all(),
  ]);

  const byYearDesc = <T extends { entry: { year: string; title: string } }>(a: T, b: T) =>
    Number(b.entry.year) - Number(a.entry.year) || a.entry.title.localeCompare(b.entry.title);

  const publication =
    rawPublications.find((p) => p.slug === FEATURED_PUBLICATION) ??
    [...rawPublications].sort(byYearDesc)[0];
  const project = [...rawProjects].sort(byYearDesc)[0];

  return (
    <main className="min-h-screen bg-neutral-950 px-6 pt-36 pb-20 text-white">
      <section className="mx-auto max-w-5xl">
        <TypewriterRoles />

        <h1 className="max-w-4xl text-5xl font-bold tracking-tight md:text-7xl">
          Kevynn Delgado
        </h1>

        <p className="mt-6 max-w-3xl text-xl leading-relaxed text-neutral-300">
          Data leader and data scientist in central banking, working at the
          intersection of payments, financial crime, and AI.
        </p>

        <div className="mt-10 flex flex-wrap gap-4">
          <Link
            href="/cv"
            className="rounded-xl bg-white px-6 py-3 font-medium text-black transition hover:opacity-90"
          >
            View CV
          </Link>

          <Link
            href="/publications"
            className="rounded-xl border border-white/20 px-6 py-3 font-medium transition hover:border-white/50"
          >
            Read Publications
          </Link>
        </div>
      </section>

      <section className="mx-auto mt-24 max-w-5xl">
        <h2 className={`mb-6 ${labelClass}`}>Recent Work</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {publication && (
            <a
              href={publication.entry.doi || "/publications"}
              target={publication.entry.doi ? "_blank" : undefined}
              rel={publication.entry.doi ? "noopener noreferrer" : undefined}
              className={cardClass}
            >
              <p className={labelClass}>Latest Publication</p>
              <h3 className="mt-4 text-lg font-semibold leading-snug">{publication.entry.title}</h3>
              <p className="mt-3 flex-1 text-sm leading-6 text-neutral-400">
                {publication.entry.venue} ({publication.entry.year})
              </p>
              <span className="mt-4 text-sm text-neutral-300">Read the paper &rarr;</span>
            </a>
          )}

          {project && (
            <Link href="/projects" className={cardClass}>
              {project.entry.image && (
                <figure className="-mx-6 -mt-6 mb-5">
                  <div className="relative aspect-[5/2] overflow-hidden rounded-t-2xl border-b border-white/10">
                    <Image
                      src={project.entry.image}
                      alt={project.entry.imageAlt || project.entry.title}
                      fill
                      sizes="(min-width: 768px) 320px, 100vw"
                      className="object-cover"
                    />
                  </div>
                  {project.entry.imageCredit && (
                    <figcaption className="px-6 pt-2 text-[11px] text-neutral-400">
                      {project.entry.imageCredit}
                    </figcaption>
                  )}
                </figure>
              )}
              <p className={labelClass}>Latest Project</p>
              <h3 className="mt-4 text-lg font-semibold leading-snug">{project.entry.title}</h3>
              <div className="mt-3 flex-1">
                <p className={`${project.entry.image ? "line-clamp-3" : "line-clamp-4"} text-sm leading-6 text-neutral-400`}>
                  {project.entry.description}
                </p>
              </div>
              <span className="mt-4 text-sm text-neutral-300">See all projects &rarr;</span>
            </Link>
          )}

          <Link href="/research" className={cardClass}>
            <p className={labelClass}>Research</p>
            <h3 className="mt-4 text-lg font-semibold leading-snug">
              Digital divide, digital payments, and financial crime analytics
            </h3>
            <p className="mt-3 flex-1 text-sm leading-6 text-neutral-400">
              Doctoral research in progress, alongside the policy and analytics
              focus areas that come out of current professional work.
            </p>
            <span className="mt-4 text-sm text-neutral-300">Explore research &rarr;</span>
          </Link>
        </div>
      </section>
    </main>
  );
}
