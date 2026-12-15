import type { Metadata } from "next";
import PageContainer from "@/components/PageContainer";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Curriculum Vitae",
  description:
    "Curriculum vitae of Kevynn Delgado: experience at the Bangko Sentral ng Pilipinas and the BIS Innovation Hub, education, publications, and skills.",
};

// ─── Data ────────────────────────────────────────────────────────────────────
// Kept in line with the master CV (Delgado, Kevynn - CV.docx). Institutional
// deliverables are left off this public page on purpose.

const experience = [
  {
    org: "Bank for International Settlements (BIS)",
    location: "Singapore",
    department: "BIS Innovation Hub, Singapore Centre",
    roles: [
      {
        title: "Adviser (on secondment from BSP, concurrent with BSP role)",
        period: "May 2026 – Present",
        bullets: [
          "Co-leads a cross-border initiative on information sharing to strengthen fraud detection and financial crime prevention, working with central banks and financial authorities on proof-of-concept approaches for sharing fraud patterns derived from transaction analytics across jurisdictions.",
          "Serves as lead adviser to a collaboration community of central banks on data and knowledge sharing in frontier technologies such as AI, including organizing a hackathon and a roundtable in 2026.",
        ],
      },
    ],
  },
  {
    org: "Bangko Sentral ng Pilipinas",
    location: "Manila",
    department: "Payments Policy and Development Department",
    roles: [
      {
        title: "Bank Officer V",
        period: "2024 – Present",
        bullets: [
          "Leads the data collection workstream of the Payments Data Management and Analytics Group, covering payment system and transfer fee data, with processing and analytics in support of payments system oversight.",
          "Co-authors the BSP Report on E-Payments Measurement (2024 and 2025 editions), leading data collection and contributing to the analysis.",
          "Conducts data analysis and policy-oriented research on payment system activity, infrastructure performance, and adoption trends, supporting evidence-based policy on Open Finance, payment initiation, analytics, and AI.",
          "Designs and maintains analytical tools and quantitative models for timely measurement of payments data, and leads automation using Python and Microsoft Power Automate.",
          "Explores AI-enabled techniques to enhance data processing, monitoring, and supervisory analytics.",
        ],
      },
    ],
  },
  {
    org: "",
    location: "",
    department: "Anti-Money Laundering Council Secretariat",
    roles: [
      {
        title: "Bank Officer IV",
        period: "2021 – 2024",
        bullets: [
          "Established and led the Data Intelligence for Strategic Solutions Unit, providing analytics and data-driven solutions for AML/CFT intelligence operations.",
          "Served as SAS/Python full-stack developer, applications coordinator, and data scientist for enterprise AML analytics platforms, including the SAS Data Mining System.",
          "Prototyped and developed analytical solutions for new functional requirements and emerging use cases.",
        ],
      },
      {
        title: "Bank Officer II",
        period: "2018 – 2021",
        bullets: [
          "Performed financial intelligence and data mining analysis for AML/CFT investigations, producing intelligence reports for internal and inter-agency stakeholders.",
        ],
      },
    ],
  },
  {
    org: "",
    location: "",
    department: "Information Technology Systems Management Department",
    roles: [
      {
        title: "Bank Officer II",
        period: "2017 – 2018",
        bullets: [
          "Conducted business analysis and supported the migration of financial reports into the BSP Data Warehouse.",
        ],
      },
      {
        title: "Information Systems Analyst III",
        period: "2016 – 2017",
        bullets: [
          "Performed system integration testing and assisted in user acceptance testing for BSP information systems.",
        ],
      },
      {
        title: "Research Analyst",
        period: "2013 – 2016",
        bullets: [
          "Developed and maintained SAS ETL processes for the BSP Data Warehouse to support enterprise data and reporting requirements.",
        ],
      },
      {
        title: "Outsourced SAS Developer (c/o LSERV Corporation)",
        period: "2012 – 2013",
        bullets: [
          "Tested SAS code amendments and developed data extraction and transformation processes for financial reporting in the BSP Data Warehouse.",
        ],
      },
    ],
  },
];

const academic = [
  {
    org: "De La Salle University (Part-time)",
    location: "Manila",
    roles: [
      {
        title: "Assistant Professorial Lecturer II, IT and Mathematics & Statistics Departments",
        period: "2021 – Present",
        description:
          "Teaches data analytics, statistics, and information systems, including Data and Business Analytics, Statistics for Research, Exploratory Data Analysis, Linear Models, and Trends in Information Systems.",
      },
    ],
  },
];

const education = [
  {
    degree: "Doctor in Information Technology",
    institution: "De La Salle University",
    location: "Manila",
    period: "2023 – Present",
    note: "Doctoral research on the digital divide and reliance on digital channels; dissertation proposal defense pending.",
  },
  {
    degree: "Master of Science in Data Science",
    institution: "Asian Institute of Management",
    location: "Makati",
    period: "2020 – 2021",
    note: "CGPA 4.24 | Dean’s Lister | BSP SCoPE scholar",
    detail:
      "Capstone: D-ILDS, an intelligent learning and development system built with the Department of Education (mentor: Christopher P. Monterola, PhD).",
  },
  {
    degree: "Master in Business Administration",
    institution: "Philippine Christian University",
    location: "Manila",
    period: "2016 – 2019",
  },
  {
    degree: "Bachelor of Science in Statistics, Major in Actuarial Science",
    institution: "De La Salle University",
    location: "Manila",
    period: "2009 – 2012",
    detail:
      "Plus 30 graduate units in the MS Statistics program (2014 – 2017): probability theory, linear models, statistical inference, multivariate analysis, sampling, and time-series analysis.",
  },
];

type Publication = { citation: string; link?: string };

const publicationGroups: { heading: string; items: Publication[] }[] = [
  {
    heading: "Selected Publications",
    items: [
      {
        citation:
          "Delgado, K. P., & Ebardo, R. (2026). Toward sustainable digital payment adoption: A systematic review of barriers, enablers, and stakeholder influence beyond COVID-19. Frontiers in Sustainability, 7, 1922801.",
        link: "https://doi.org/10.3389/frsus.2026.1922801",
      },
      {
        citation:
          "Mesina-Romero, B. R., et al. (2026). 2025 report on e-payments measurement: Momentum in motion \u2013 Advancing a digital-first payments economy. Bangko Sentral ng Pilipinas (co-author).",
        link: "https://www.bsp.gov.ph/PaymentAndSettlement/2025_Report_on_E-payments_Measurement.pdf",
      },
      {
        citation:
          "Mesina-Romero, B. R., et al. (2025). From surge to stability: Digital payments driving a steady transition \u2013 2024 status of digital payments in the Philippines (2024 Report on E-Payments Measurement). Bangko Sentral ng Pilipinas (co-author).",
        link: "https://www.bsp.gov.ph/PaymentAndSettlement/2024_Report_on_E-payments_Measurement.pdf",
      },
      {
        citation:
          "Delgado, K. P., & Caguiat, M. R. R. (2024). Assessing digital transformation dynamics: A network science analysis of government ICT procurement in pre- and post-COVID-19 Philippines. In 4th International Conference on Advances in Computational Science and Engineering (ICACSE 2023) (pp. 371–389). Springer.",
        link: "https://doi.org/10.1007/978-981-97-2977-7_23",
      },
    ],
  },
  {
    heading: "Manuscripts Under Review",
    items: [
      {
        citation:
          "Delgado, K. P., & Ebardo, R. (under review). Connected but not served: Measuring reliance on connectivity with open speed test data. Submitted to EPJ Data Science.",
      },
      {
        citation:
          "Delgado, K. P., & Ebardo, R. (under review). Self-report or observation? A systematic review of how the digital divide is defined and measured in health research. Submitted to Telematics and Informatics Reports.",
      },
    ],
  },
  {
    heading: "Other Publications",
    items: [
      {
        citation:
          "Delgado, K. P., & Ebardo, R. (2026). A geospatial analytics framework for assessing pharmacy service environments. Healthcare Analytics, 9, 100457.",
        link: "https://doi.org/10.1016/j.health.2026.100457",
      },
      {
        citation:
          "Delgado, K. P., & Ebardo, R. (2025). Charting careers in data science and artificial intelligence: Community perspectives on degree essentiality. In Multi-disciplinary Trends in Artificial Intelligence (MIWAI 2024) (pp. 127–138). Springer.",
        link: "https://doi.org/10.1007/978-981-96-0692-4_11",
      },
      {
        citation:
          "Delgado, K. P., & Caguiat, M. R. R. (2024). Psychological state analysis for technostress detection: A hierarchical clustering approach. In International Conference on Soft Computing (icSoftComp 2024). Springer.",
        link: "https://doi.org/10.1007/978-3-031-88039-1_31",
      },
      {
        citation:
          "Delgado, K. P., et al. (2024). Zooming in on educator well-being: Exploring behavior attributes, Zoom fatigue, and burnout dynamics. In 32nd International Conference on Computers in Education (ICCE 2024).",
        link: "https://doi.org/10.58459/icce.2024.5011",
      },
    ],
  },
];

const skills = [
  {
    group: "Programming & Querying",
    items: ["Python", "SQL", "SAS", "R (teaching and research)"],
  },
  {
    group: "Analytics & Data Science",
    items: [
      "Statistical Modeling",
      "Machine Learning",
      "Data Mining",
      "Network Analysis",
      "Geospatial Analysis",
      "pandas",
      "scikit-learn",
      "Plotly",
    ],
  },
  {
    group: "Data Engineering, BI & Automation",
    items: [
      "ETL & Data Warehousing",
      "Microsoft Power BI",
      "Microsoft Power Automate",
      "Streamlit",
      "AWS, Apache Spark, Hadoop (working exposure)",
    ],
  },
  {
    group: "AI-Assisted Development",
    items: ["LLM coding assistants", "Agentic AI tools for analysis and automation"],
  },
  {
    group: "Research Methods",
    items: [
      "Survey Design & Questionnaire Development",
      "Systematic Literature Review",
      "Topic Modeling & Bibliometric Analysis",
      "Clustering (K-Medoids, Hierarchical)",
    ],
  },
  {
    group: "Domain Expertise",
    items: [
      "Payments Data & Policy",
      "AML/CFT & Financial Crime Analytics",
      "Supervisory Technology",
      "Enterprise Data Warehousing",
    ],
  },
];

const certifications = [
  { issuer: "DAMA International", name: "Certified Data Management Professional (CDMP) Associate" },
  { issuer: "CompTIA", name: "DataSys+ | DataX | Project+" },
  { issuer: "Training", name: "Cambridge Open Banking & Finance for Regulators Online Programme" },
];

const awards = [
  {
    issuer: "BSP PRAISE",
    name: "Continuing Professional Achievement Award, multiple-time recipient (MBA and certifications)",
  },
];

// ─── Section Heading ─────────────────────────────────────────────────────────

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mb-8 text-xs uppercase tracking-[0.2em] text-neutral-400 after:mt-4 after:block after:h-px after:bg-white/10 after:content-['']">
      {children}
    </h2>
  );
}

function LabeledList({ items }: { items: { issuer: string; name: string }[] }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item.issuer + item.name} className="text-sm text-neutral-400">
          <span className="font-semibold text-neutral-200">{item.issuer}:</span> {item.name}
        </li>
      ))}
    </ul>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function CVPage() {
  return (
    <PageContainer>
      <PageHeader
        eyebrow="Credentials"
        title="Curriculum Vitae"
        description="Kevynn Delgado, MBA, MSDS. Data leader and data scientist in central banking, with over a decade at the Bangko Sentral ng Pilipinas across data warehousing, AML/CFT financial intelligence, and payments data for oversight and policy."
      />

      {/* Download prompt */}
      <div className="mx-auto mt-10 max-w-5xl">
        <p className="text-sm text-neutral-400">
          Want the full document?{" "}
          <a
            href="mailto:delgadokp92@gmail.com"
            className="text-neutral-300 underline underline-offset-4 transition hover:text-white"
          >
            Request a copy via email.
          </a>
        </p>
      </div>

      {/* ── Experience ─────────────────────────────────────────────── */}
      <section className="mx-auto mt-16 max-w-5xl">
        <SectionHeading>Experience</SectionHeading>
        <div className="space-y-10">
          {experience.map((entry, i) => (
            <div key={i}>
              {entry.org && (
                <div className="mb-1 flex flex-wrap items-baseline justify-between gap-2">
                  <span className="text-base font-semibold text-white">{entry.org}</span>
                  {entry.location && (
                    <span className="text-xs text-neutral-400">{entry.location}</span>
                  )}
                </div>
              )}
              {entry.department && (
                <p className="mb-4 text-sm font-medium text-neutral-400">{entry.department}</p>
              )}
              <div className="space-y-6 border-l border-white/10 pl-5">
                {entry.roles.map((role, j) => (
                  <div key={j}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="text-sm font-semibold text-neutral-200">{role.title}</span>
                      <span className="text-xs text-neutral-400">{role.period}</span>
                    </div>
                    <ul className="mt-3 space-y-2">
                      {role.bullets.map((b, k) => (
                        <li key={k} className="flex items-start gap-2 text-sm text-neutral-400">
                          <span className="mt-2 h-1 w-1 flex-shrink-0 rounded-full bg-neutral-600" />
                          {b}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Academic Appointment ───────────────────────────────────── */}
      <section className="mx-auto mt-20 max-w-5xl">
        <SectionHeading>Academic Appointment</SectionHeading>
        <div className="space-y-8">
          {academic.map((entry, i) => (
            <div key={i}>
              <div className="mb-1 flex flex-wrap items-baseline justify-between gap-2">
                <span className="text-base font-semibold text-white">{entry.org}</span>
                <span className="text-xs text-neutral-400">{entry.location}</span>
              </div>
              <div className="border-l border-white/10 pl-5">
                {entry.roles.map((role, j) => (
                  <div key={j}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="text-sm font-semibold text-neutral-200">{role.title}</span>
                      <span className="text-xs text-neutral-400">{role.period}</span>
                    </div>
                    <p className="mt-3 text-sm leading-7 text-neutral-400">{role.description}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Education ──────────────────────────────────────────────── */}
      <section className="mx-auto mt-20 max-w-5xl">
        <SectionHeading>Education</SectionHeading>
        <div className="space-y-8">
          {education.map((edu, i) => (
            <div
              key={i}
              className="rounded-xl border border-white/10 bg-white/[0.03] px-6 py-5"
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <p className="text-base font-semibold text-white">{edu.degree}</p>
                  <p className="mt-0.5 text-sm text-neutral-400">
                    {edu.institution}{edu.location ? ` • ${edu.location}` : ""}
                  </p>
                </div>
                <span className="text-xs text-neutral-400">{edu.period}</span>
              </div>
              {edu.note && (
                <p className="mt-2 text-xs text-neutral-400">{edu.note}</p>
              )}
              {edu.detail && (
                <p className="mt-3 text-sm leading-7 text-neutral-400">{edu.detail}</p>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* ── Research Publications ──────────────────────────────────── */}
      <section className="mx-auto mt-20 max-w-5xl">
        <SectionHeading>Research Publications</SectionHeading>
        <div className="space-y-12">
          {publicationGroups.map((group) => (
            <div key={group.heading}>
              <p className="mb-4 text-sm font-semibold text-neutral-200">{group.heading}</p>
              <div className="space-y-6">
                {group.items.map((pub, i) => (
                  <div
                    key={i}
                    className="rounded-xl border border-white/10 bg-white/[0.03] px-6 py-5"
                  >
                    <p className="text-sm leading-7 text-neutral-300">{pub.citation}</p>
                    {pub.link && (
                      <a
                        href={pub.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 inline-block break-all text-xs text-neutral-400 underline underline-offset-4 transition hover:text-neutral-300"
                      >
                        {pub.link}
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Skills ──────────────────────────────────────────────────── */}
      <section className="mx-auto mt-20 max-w-5xl">
        <SectionHeading>Technical Skills</SectionHeading>
        <div className="grid gap-8 sm:grid-cols-2">
          {skills.map((group) => (
            <div key={group.group}>
              <p className="mb-3 text-sm font-semibold text-neutral-200">{group.group}</p>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-neutral-300"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
        <p className="mt-8 text-sm text-neutral-400">
          <span className="font-semibold text-neutral-200">Languages:</span> English, Filipino
        </p>
      </section>

      {/* ── Certifications and Training ────────────────────────────── */}
      <section className="mx-auto mt-20 max-w-5xl">
        <SectionHeading>Certifications and Training</SectionHeading>
        <LabeledList items={certifications} />
      </section>

      {/* ── Awards ─────────────────────────────────────────────────── */}
      <section className="mx-auto mt-20 max-w-5xl">
        <SectionHeading>Awards</SectionHeading>
        <LabeledList items={awards} />
      </section>
    </PageContainer>
  );
}
