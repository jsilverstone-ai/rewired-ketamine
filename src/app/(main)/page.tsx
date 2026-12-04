import type { Metadata } from "next";
import Home from "./HomeClient";

const TITLE = "Ketamine Therapy in Miami & Aventura | IV & Spravato | Rewired";
const DESCRIPTION =
  "Fully guided IV ketamine and Spravato at our Aventura clinic in northeast Miami-Dade. Care that may help with treatment-resistant depression, anxiety, PTSD, and chronic pain. Spanish-speaking staff. Free consultation.";
const OG_IMAGE = {
  url: "https://www.rewiredketamine.com/og/og-home.png",
  width: 1200,
  height: 630,
  alt: "Rewired Ketamine — ketamine therapy in Aventura, Florida",
};

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "https://www.rewiredketamine.com",
    siteName: "Rewired Ketamine",
    locale: "en_US",
    type: "website",
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [OG_IMAGE.url],
  },
  alternates: {
    canonical: "https://www.rewiredketamine.com",
    languages: {
      en: "https://www.rewiredketamine.com",
      es: "https://www.rewiredketamine.com/es",
      "x-default": "https://www.rewiredketamine.com",
    },
  },
};

export default function Page() {
  return <Home />;
}
