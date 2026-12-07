import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "How to Choose a Local Ketamine Provider | Aventura Guide",
  description: "What ketamine clinic Miami searches usually mean, and how to choose a locally owned Aventura provider serving South Florida. Fully guided sessions available. ¡Hablamos Español!",
  openGraph: {
    images: [{ url: "https://www.rewiredketamine.com/og/og-home.png", width: 1200, height: 630, alt: "Rewired Ketamine — ketamine therapy in Aventura, Florida" }],
    title: "How to Choose a Local Ketamine Provider | Rewired Ketamine",
    description: "How to choose a local ketamine provider in the Miami metro area.",
  },
  alternates: {
    canonical: "https://www.rewiredketamine.com/content/blog/ketamine-clinic-miami-vs-aventura",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}