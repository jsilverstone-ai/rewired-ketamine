import type { Metadata } from "next";

const EN = "https://www.rewiredketamine.com/content/blog/tms-vs-spravato-vs-iv-ketamine";
const ES = "https://www.rewiredketamine.com/es/content/blog/tms-vs-spravato-vs-iv-ketamine";

export const metadata: Metadata = {
  title: "TMS vs Spravato vs IV Ketamine: An Honest Comparison",
  description: "How TMS, Spravato, and IV ketamine differ in visits, FDA status, insurance, and side effects. Rewired Ketamine does not offer TMS. ¡Hablamos Español!",
  openGraph: {
    images: [{ url: "https://www.rewiredketamine.com/og/og-home.png", width: 1200, height: 630, alt: "Rewired Ketamine — ketamine therapy in Aventura, Florida" }],
    title: "TMS vs Spravato vs IV Ketamine: An Honest Comparison",
    description: "How TMS, Spravato, and IV ketamine differ in visits, FDA status, insurance, and side effects. Rewired Ketamine does not offer TMS. ¡Hablamos Español!",
    type: "article",
    url: EN,
  },
  alternates: {
    canonical: EN,
    languages: {
      en: EN,
      es: ES,
      "x-default": EN,
    },
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
