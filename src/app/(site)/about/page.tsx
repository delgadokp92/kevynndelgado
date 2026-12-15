import type { Metadata } from "next";
import PageContainer from "@/components/PageContainer";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Kevynn Delgado: data leader and data scientist in central banking, researcher, and university lecturer.",
};

const researchFoci = [
  "Digital payments and financial innovation in emerging economies",
  "Payments data and analytics for oversight and policy",
  "Technology adoption and digital transformation",
];

const coursesTaught = [
  "Data & Business Analytics",
  "Exploratory Data Analysis",
  "Foundation Course in Statistics",
  "Linear Models",
  "Statistics for Research",
  "Trends in Information Systems",
  "Introduction to Business Performance and Performance Management Systems",
  "Data Analysis",
];

const quickFacts = [
  { label: "Current Role", value: "Bank Officer V, Bangko Sentral ng Pilipinas" },
  { label: "Academic Post", value: "Assistant Professorial Lecturer II, De La Salle University" },
  { label: "International", value: "Adviser, BIS Innovation Hub Singapore Centre (on secondment)" },
  { label: "Doctoral Study", value: "Doctor in Information Technology, DLSU (In Progress)" },
];

export default function AboutPage() {
  return (
    <PageContainer>
      <PageHeader
        eyebrow="Profile"
        title="About"
        description="Data leader and data scientist in central banking, researcher, and lecturer, working at the intersection of payments, financial crime, and AI."
      />

      {/* Professional Summary */}
      <section className="mx-auto mt-16 max-w-5xl">
        <h2 className="mb-6 text-xs uppercase tracking-[0.2em] text-neutral-400">
          Professional Summary
        </h2>
        <div className="space-y-5 text-base leading-8 text-neutral-300">
          <p>
            Data leader and data scientist in central banking, working at the intersection of
            payments, financial crime, and AI. Over a decade at the Bangko Sentral ng Pilipinas,
            spanning data warehousing, AML/CFT financial intelligence, and, currently, payments data
            management and analytics for oversight and policy.
          </p>
          <p>
            Adviser to the Bank for International Settlements (BIS) Innovation Hub Singapore Centre,
            co-leading a cross-border fraud information-sharing initiative among central banks and
            serving as lead adviser to a community of central banks on data and knowledge sharing in
            frontier technologies such as AI.
          </p>
          <p>
            University lecturer at De La Salle University and doctoral researcher on the digital
            divide and reliance on digital channels, with peer-reviewed publications on digital
            payment adoption, digital transformation, and applied analytics.
          </p>
        </div>
      </section>

      {/* Quick Facts */}
      <section className="mx-auto mt-16 max-w-5xl">
        <h2 className="mb-6 text-xs uppercase tracking-[0.2em] text-neutral-400">
          At a Glance
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {quickFacts.map((fact) => (
            <div
              key={fact.label}
              className="rounded-xl border border-white/10 bg-white/[0.03] px-5 py-4"
            >
              <p className="text-xs uppercase tracking-widest text-neutral-400">{fact.label}</p>
              <p className="mt-1 text-sm text-neutral-200">{fact.value}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Teaching */}
      <section className="mx-auto mt-16 max-w-5xl">
        <h2 className="mb-6 text-xs uppercase tracking-[0.2em] text-neutral-400">
          Courses Taught
        </h2>
        <ul className="grid gap-3 sm:grid-cols-2">
          {coursesTaught.map((course) => (
            <li
              key={course}
              className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-5 py-4 text-sm text-neutral-300"
            >
              <span className="mt-0.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-neutral-400" />
              {course}
            </li>
          ))}
        </ul>
      </section>

      {/* Research Focus */}
      <section className="mx-auto mt-16 max-w-5xl">
        <h2 className="mb-6 text-xs uppercase tracking-[0.2em] text-neutral-400">
          Research Interests
        </h2>
        <ul className="grid gap-3 sm:grid-cols-2">
          {researchFoci.map((focus) => (
            <li
              key={focus}
              className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-5 py-4 text-sm text-neutral-300"
            >
              <span className="mt-0.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-neutral-400" />
              {focus}
            </li>
          ))}
        </ul>
      </section>
    </PageContainer>
  );
}