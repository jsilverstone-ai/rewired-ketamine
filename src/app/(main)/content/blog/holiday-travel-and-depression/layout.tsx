import type { Metadata } from "next";

const EN = "https://www.rewiredketamine.com/content/blog/holiday-travel-and-depression";
const ES = "https://www.rewiredketamine.com/es/content/blog/holiday-travel-and-depression";

export const metadata: Metadata = {
  title: "Holiday Travel and Depression: Protecting Sleep and Routine in December",
  description: "December travel can disrupt sleep, medication timing, and routine, and add family stress. Practical ways to protect your mood, plus 988 if you need help now. ¡Hablamos Español!",
  openGraph: {
    images: [{ url: "https://www.rewiredketamine.com/og/og-home.png", width: 1200, height: 630, alt: "Rewired Ketamine — ketamine therapy in Aventura, Florida" }],
    title: "Holiday Travel and Depression: Protecting Sleep and Routine in December",
    description: "December travel can disrupt sleep, medication timing, and routine, and add family stress. Practical ways to protect your mood, plus 988 if you need help now. ¡Hablamos Español!",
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
