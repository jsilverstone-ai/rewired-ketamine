import AccessibilityStatement from "@/components/AccessibilityStatement";
import { pairedMetadata } from "@/data/page-meta";

const TITLE = "Accessibility Statement";
const DESCRIPTION =
  "Rewired Ketamine's commitment to an accessible website (WCAG 2.1 AA), what we have done, and how to reach us if you have trouble using any part of the site.";

const base = pairedMetadata("en", "/accessibility", TITLE, DESCRIPTION);
export const metadata = {
  ...base,
  alternates: {
    canonical: "https://www.rewiredketamine.com/accessibility",
    languages: {
      en: "https://www.rewiredketamine.com/accessibility",
      es: "https://www.rewiredketamine.com/es/accesibilidad",
      "x-default": "https://www.rewiredketamine.com/accessibility",
    },
  },
};

export default function Page() {
  return <AccessibilityStatement lang="en" />;
}
