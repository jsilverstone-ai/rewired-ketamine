import type { Metadata } from "next";

const EN = "https://www.rewiredketamine.com/content/blog/ketamine-spravato-with-your-current-psychiatrist";
const ES = "https://www.rewiredketamine.com/es/content/blog/ketamine-spravato-with-your-current-psychiatrist";

export const metadata: Metadata = {
  title: "Starting Ketamine or Spravato Without Leaving Your Psychiatrist or Therapist",
  description: "Ketamine or Spravato care is meant to complement the clinicians you already see, not replace them. What coordination looks like, and what to ask before you start. ¡Hablamos Español!",
  openGraph: {
    images: [{ url: "https://www.rewiredketamine.com/og/og-home.png", width: 1200, height: 630, alt: "Rewired Ketamine — ketamine therapy in Aventura, Florida" }],
    title: "Starting Ketamine or Spravato Without Leaving Your Psychiatrist or Therapist",
    description: "Ketamine or Spravato care is meant to complement the clinicians you already see, not replace them. What coordination looks like, and what to ask before you start. ¡Hablamos Español!",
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
