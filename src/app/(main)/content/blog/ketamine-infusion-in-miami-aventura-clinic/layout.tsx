import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Ketamine Infusion: What to Expect at Our Aventura Clinic",
  description: "What IV ketamine infusion looks like for Miami-area patients at our Aventura clinic. Session length, IV vs at-home, and who it may help. ¡Hablamos Español!",
  openGraph: {
    images: [{ url: "https://www.rewiredketamine.com/og/og-home.png", width: 1200, height: 630, alt: "Rewired Ketamine — ketamine therapy in Aventura, Florida" }],
    title: "Ketamine Infusion Guide | Rewired Ketamine Aventura",
    description: "Treatment overview for ketamine infusion Miami searches.",
  },
  alternates: {
    canonical: "https://www.rewiredketamine.com/content/blog/ketamine-infusion-in-miami-aventura-clinic",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}