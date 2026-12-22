import type { Metadata } from "next";
import ScholarshipPage, { scholarshipJsonLd } from "@/components/ScholarshipPage";

const BASE = "https://www.rewiredketamine.com";
const TITLE = "Beca y Apoyo Económico para Terapia de Ketamina | Aventura, Miami";
const DESCRIPTION =
  "Fondo de becas selectivo, según su situación económica, para pacientes que pagan por su cuenta y buscan terapia de ketamina IV o IM en Rewired Ketamine, en Aventura. Atendemos Miami y el sur de Florida.";

export const metadata: Metadata = {
  title: { absolute: `${TITLE} | Rewired Ketamine` },
  description: DESCRIPTION,
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: `${BASE}/es/beca`,
    siteName: "Rewired Ketamine",
    locale: "es_US",
    type: "website",
    images: [{ url: `${BASE}/og/og-home-es.png`, width: 1200, height: 630, alt: "Rewired Ketamine — terapia de ketamina en Aventura, Florida" }],
  },
  alternates: {
    canonical: `${BASE}/es/beca`,
    languages: {
      en: `${BASE}/scholarship`,
      es: `${BASE}/es/beca`,
      "x-default": `${BASE}/scholarship`,
    },
  },
};

export default function Page() {
  return <ScholarshipPage lang="es" jsonLd={scholarshipJsonLd("es", TITLE, DESCRIPTION)} />;
}
