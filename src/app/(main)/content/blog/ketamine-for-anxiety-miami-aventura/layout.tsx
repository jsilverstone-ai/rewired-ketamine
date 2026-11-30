import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Ketamine for Anxiety: What a 2026 Review Found | Rewired Ketamine",
  description: "What a 2026 review found about ketamine for anxiety, and how guided care works at our Aventura clinic. ¡Hablamos Español!",
  openGraph: {
    images: [{ url: "https://www.rewiredketamine.com/og/og-home.png", width: 1200, height: 630, alt: "Rewired Ketamine — ketamine therapy in Aventura, Florida" }],
    title: "Ketamine for Anxiety: What a 2026 Review Found",
    description: "A 2026 review of ketamine for anxiety, and how guided sessions are offered in Aventura.",
  },
  alternates: {
    canonical: "https://www.rewiredketamine.com/content/blog/ketamine-for-anxiety-miami-aventura",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}