import AccessibilityStatement from "@/components/AccessibilityStatement";
import { pairedMetadata } from "@/data/page-meta";

const TITLE = "Declaración de accesibilidad";
const DESCRIPTION =
  "El compromiso de Rewired Ketamine con un sitio web accesible (WCAG 2.1 AA), lo que hemos hecho y cómo comunicarse con nosotros si tiene dificultad para usar el sitio.";

const base = pairedMetadata("es", "/accesibilidad", TITLE, DESCRIPTION);
export const metadata = {
  ...base,
  openGraph: { ...base.openGraph, url: "https://www.rewiredketamine.com/es/accesibilidad" },
  alternates: {
    canonical: "https://www.rewiredketamine.com/es/accesibilidad",
    languages: {
      en: "https://www.rewiredketamine.com/accessibility",
      es: "https://www.rewiredketamine.com/es/accesibilidad",
      "x-default": "https://www.rewiredketamine.com/accessibility",
    },
  },
};

export default function Page() {
  return <AccessibilityStatement lang="es" />;
}
