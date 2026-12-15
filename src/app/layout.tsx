import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://kevynndelgado.com"),
  title: {
    template: "%s | Kevynn Delgado",
    default: "Kevynn Delgado",
  },
  description:
    "Kevynn Delgado: data leader and data scientist in central banking, working at the intersection of payments, financial crime, and AI. Research, publications, projects, and CV.",
};

// Structured data so search engines link this site to the same person's
// profiles elsewhere. See node_modules/next/dist/docs/01-app/02-guides/json-ld.md.
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Kevynn Delgado",
  url: "https://kevynndelgado.com",
  jobTitle: "Data Scientist",
  description:
    "Data leader and data scientist in central banking, working at the intersection of payments, financial crime, and AI.",
  worksFor: { "@type": "Organization", name: "Bangko Sentral ng Pilipinas" },
  affiliation: { "@type": "CollegeOrUniversity", name: "De La Salle University" },
  alumniOf: [
    { "@type": "CollegeOrUniversity", name: "Asian Institute of Management" },
    { "@type": "CollegeOrUniversity", name: "De La Salle University" },
  ],
  knowsAbout: [
    "Payments data and analytics",
    "Financial crime analytics",
    "Data science",
    "Digital payments",
    "Digital divide",
  ],
  sameAs: [
    "https://www.linkedin.com/in/kevynndelgado",
    "https://github.com/delgadokp92",
    "https://scholar.google.com/citations?user=lT7f3LsAAAAJ",
    "https://www.researchgate.net/profile/Kevynn-Delgado",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geist.className} ${geistMono.variable}`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c"),
          }}
        />
        {children}
      </body>
    </html>
  );
}