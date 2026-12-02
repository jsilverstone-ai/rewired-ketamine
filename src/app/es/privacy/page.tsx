import PrivacyPolicy from "@/components/PrivacyPolicy";
import { pairedMetadata } from "@/data/page-meta";

const TITLE = "Aviso de privacidad del sitio web";
const DESCRIPTION =
  "Cómo el sitio web de Rewired Ketamine recopila y usa información, incluido el formulario de contacto, la analítica y los mensajes de texto. Este borrador requiere revisión legal.";

export const metadata = pairedMetadata("es", "/privacy", TITLE, DESCRIPTION);

export default function Page() {
  return <PrivacyPolicy lang="es" />;
}
