import type { Metadata } from "next";
import ThankYouPage from "@/components/ThankYouPage";

export const metadata: Metadata = {
  title: { absolute: "Gracias | Rewired Ketamine" },
  description: "Recibimos su mensaje. Le responderemos en un plazo de un día hábil.",
  robots: { index: false, follow: false },
  alternates: {
    canonical: "https://www.rewiredketamine.com/es/thank-you",
  },
};

export default function Page() {
  return <ThankYouPage lang="es" />;
}
