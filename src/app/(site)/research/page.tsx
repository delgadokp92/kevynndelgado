import PageContainer from "@/components/PageContainer";
import PageHeader from "@/components/PageHeader";
import { createReader } from "@keystatic/core/reader";
import keystaticConfig from "../../../../keystatic.config";

type Status = "active" | "ongoing" | "completed";

const statusLabels: Record<Status, string> = {
  active: "Active",
  ongoing: "Ongoing",
  completed: "Completed",
};

const statusColors: Record<Status, string> = {
  active: "text-emerald-400 border-emerald-400/30 bg-emerald-400/5",
  ongoing: "text-sky-400 border-sky-400/30 bg-sky-400/5",
  completed: "text-neutral-400 border-neutral-400/30 bg-neutral-400/5",
};

export default async function ResearchPage() {
  const reader = createReader(process.cwd(), keystaticConfig);
  const rawResearch = await reader.collections.research.all();

  type ResearchEntry = (typeof rawResearch)[number]["entry"] & { slug: string };
  const research: ResearchEntry[] = rawResearch
    .map((r) => ({ slug: r.slug, ...r.entry }))
    .sort((a, b) => a.title.localeCompare(b.title));

  return (
    <PageContainer>
      <PageHeader
        eyebrow="Research"
        title="Research"
        description="Current research directions spanning payments analytics, financial crime, digital financial ecosystems, and technology behavior."
      />

      <div className="mx-auto mt-10 max-w-5xl">
        <p className="text-sm text-neutral-500">
          Several manuscripts are currently under peer review or in final preparation; details
          will be added here once confirmed for publication.
        </p>
      </div>

      <section className="mx-auto mt-10 max-w-5xl grid gap-6 md:grid-cols-2">
        {research.map((item) => {
          const status = item.status as Status;
          return (
            <div
              key={item.slug}
              className="flex flex-col rounded-2xl border border-white/10 bg-white/[0.03] px-6 py-6 transition hover:border-white/20 hover:bg-white/[0.05]"
            >
              <div className="mb-3">
                <span
                  className={`rounded-full border px-2.5 py-0.5 text-xs font-medium ${statusColors[status]}`}
                >
                  {statusLabels[status]}
                </span>
              </div>

              <p className="text-base font-semibold leading-snug text-white">{item.title}</p>

              <p className="mt-2 flex-1 text-sm leading-6 text-neutral-400">
                {item.description}
              </p>

              {item.tags.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/10 px-2.5 py-0.5 text-xs text-neutral-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </section>
    </PageContainer>
  );
}
