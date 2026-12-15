import type { Metadata } from "next";
import Image from "next/image";
import PageContainer from "@/components/PageContainer";
import PageHeader from "@/components/PageHeader";
import { createReader } from "@keystatic/core/reader";
import keystaticConfig from "../../../../keystatic.config";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Data science and analytics projects by Kevynn Delgado, with code on GitHub.",
};

type Category = "data-science" | "analytics" | "policy" | "academic" | "other";

const categoryLabels: Record<Category, string> = {
  "data-science": "Data Science",
  analytics: "Analytics",
  policy: "Policy",
  academic: "Academic",
  other: "Other",
};

const categoryColors: Record<Category, string> = {
  "data-science": "text-sky-400 border-sky-400/30 bg-sky-400/5",
  analytics: "text-emerald-400 border-emerald-400/30 bg-emerald-400/5",
  policy: "text-amber-400 border-amber-400/30 bg-amber-400/5",
  academic: "text-violet-400 border-violet-400/30 bg-violet-400/5",
  other: "text-neutral-400 border-neutral-400/30 bg-neutral-400/5",
};

export default async function ProjectsPage() {
  const reader = createReader(process.cwd(), keystaticConfig);
  const rawProjects = await reader.collections.projects.all();

  type ProjectEntry = (typeof rawProjects)[number]["entry"] & { slug: string };
  const projects: ProjectEntry[] = rawProjects
    .map((p) => ({ slug: p.slug, ...p.entry }))
    .sort((a, b) => Number(b.year) - Number(a.year) || a.title.localeCompare(b.title));

  return (
    <PageContainer>
      <PageHeader
        eyebrow="Data Science"
        title="Projects"
        description="Data science, analytics, and applied technical projects built across academic and professional contexts."
      />

      <section className="mx-auto mt-12 max-w-5xl grid gap-6 md:grid-cols-2">
        {projects.map((project) => {
          const category = project.category as Category;
          return (
            <div
              key={project.slug}
              className="flex flex-col rounded-2xl border border-white/10 bg-white/[0.03] px-6 py-6 transition hover:border-white/20 hover:bg-white/[0.05]"
            >
              {project.image && (
                <figure className="-mx-6 -mt-6 mb-5">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-t-2xl border-b border-white/10">
                    <Image
                      src={project.image}
                      alt={project.imageAlt || project.title}
                      fill
                      sizes="(min-width: 768px) 480px, 100vw"
                      className="object-cover"
                    />
                  </div>
                  {project.imageCredit && (
                    <figcaption className="px-6 pt-2 text-[11px] text-neutral-400">
                      {project.imageCredit}
                    </figcaption>
                  )}
                </figure>
              )}
              <div className="mb-3 flex flex-wrap items-center gap-3">
                <span className="text-xs font-semibold text-neutral-400">{project.year}</span>
                <span
                  className={`rounded-full border px-2.5 py-0.5 text-xs font-medium ${categoryColors[category]}`}
                >
                  {categoryLabels[category]}
                </span>
                {project.status === "ongoing" && (
                  <span className="rounded-full border border-amber-400/30 bg-amber-400/5 px-2.5 py-0.5 text-xs font-medium text-amber-400">
                    Ongoing
                  </span>
                )}
              </div>

              <p className="text-base font-semibold leading-snug text-white">{project.title}</p>

              <p className="mt-2 flex-1 text-sm leading-6 text-neutral-400">
                {project.description}
              </p>

              {project.tags.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/10 px-2.5 py-0.5 text-xs text-neutral-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              {(project.githubUrl || project.demoUrl) && (
                <div className="mt-4 flex flex-wrap gap-4 text-xs">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-neutral-400 underline underline-offset-4 transition hover:text-neutral-300"
                    >
                      View on GitHub
                    </a>
                  )}
                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-neutral-400 underline underline-offset-4 transition hover:text-neutral-300"
                    >
                      Live Demo
                    </a>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </section>
    </PageContainer>
  );
}
