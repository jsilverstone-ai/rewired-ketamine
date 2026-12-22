import type { Metadata } from "next";
import ScholarshipPage, { scholarshipJsonLd } from "@/components/ScholarshipPage";

const BASE = "https://www.rewiredketamine.com";
const TITLE = "Ketamine Therapy Scholarship & Financial Assistance | Aventura, Miami";
const DESCRIPTION =
  "Selective, sliding-scale scholarship fund for self-pay patients seeking in-clinic IV or IM ketamine therapy at Rewired Ketamine in Aventura, serving Miami and South Florida.";

export const metadata: Metadata = {
  title: { absolute: `${TITLE} | Rewired Ketamine` },
  description: DESCRIPTION,
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: `${BASE}/scholarship`,
    siteName: "Rewired Ketamine",
    locale: "en_US",
    type: "website",
    images: [{ url: `${BASE}/og/og-home.png`, width: 1200, height: 630, alt: "Rewired Ketamine — ketamine therapy in Aventura, Florida" }],
  },
  alternates: {
    canonical: `${BASE}/scholarship`,
    languages: {
      en: `${BASE}/scholarship`,
      es: `${BASE}/es/beca`,
      "x-default": `${BASE}/scholarship`,
    },
  },
};

export default function Page() {
  return <ScholarshipPage lang="en" jsonLd={scholarshipJsonLd("en", TITLE, DESCRIPTION)} />;
}
