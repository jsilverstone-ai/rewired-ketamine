import SiteFooter from "@/components/SiteFooter";
import SiteFooterEs from "@/components/es/SiteFooterEs";
import SiteHeader from "@/components/SiteHeader";
import SiteHeaderEs from "@/components/es/SiteHeaderEs";
import { CallLink, TextLink, CLINIC_PHONE_DISPLAY } from "@/components/ClinicContact";

type Lang = "en" | "es";

const H2 = "text-2xl font-bold text-[#0B1D36] mt-12 mb-4";
const P = "text-[#444] leading-relaxed mb-4";
const UL = "list-disc pl-6 text-[#444] leading-relaxed mb-4 space-y-1";
const LINK = "text-[#0B1D36] font-semibold underline";

export const ACCESSIBILITY_UPDATED = { en: "December 8, 2026", es: "8 de diciembre de 2026" } as const;

/**
 * Accessibility statement (English at /accessibility, Spanish at /es/accesibilidad).
 * Header and footer sit outside <main> so screen readers get proper banner / main /
 * contentinfo landmarks.
 */
export default function AccessibilityStatement({ lang }: { lang: Lang }) {
  const es = lang === "es";
  return (
    <>
      {es ? <SiteHeaderEs englishHref="/accessibility" /> : <SiteHeader spanishHref="/es/accesibilidad" />}
      <main id="main-content" className="min-h-screen bg-[#F8F5F0] text-[#1a1a1a]">
        <section className="bg-[#0B1D36] text-white py-16 px-6 text-center">
          <h1 className="text-3xl md:text-5xl font-bold mb-4">
            {es ? "Declaración de accesibilidad" : "Accessibility Statement"}
          </h1>
          <p className="text-white/80 max-w-2xl mx-auto">
            {es ? "Última actualización: " : "Last updated: "}
            {ACCESSIBILITY_UPDATED[lang]}
          </p>
        </section>

        <article className="py-16 px-6 bg-white">
          <div className="max-w-3xl mx-auto">{es ? <SpanishBody /> : <EnglishBody />}</div>
        </article>
      </main>
      {es ? <SiteFooterEs /> : <SiteFooter />}
    </>
  );
}

function ContactBlock({ lang }: { lang: Lang }) {
  const es = lang === "es";
  return (
    <ul className={UL}>
      <li>
        {es ? "Teléfono: " : "Phone: "}
        <CallLink lang={lang} className={LINK}>{CLINIC_PHONE_DISPLAY}</CallLink>
      </li>
      <li>
        {es ? "Mensaje de texto: " : "Text message: "}
        <TextLink lang={lang} className={LINK}>{CLINIC_PHONE_DISPLAY}</TextLink>
      </li>
      <li>
        {es ? "Correo electrónico: " : "Email: "}
        <a href="mailto:info@rewiredketamine.com" className={LINK}>info@rewiredketamine.com</a>
      </li>
      <li>
        {es ? "Dirección: " : "Address: "}
        2820 NE 214th St #1002, Aventura, FL 33180
      </li>
      <li>{es ? "Horario: lunes a viernes, de 9:00 a. m. a 5:00 p. m." : "Hours: Monday to Friday, 9:00 AM to 5:00 PM"}</li>
    </ul>
  );
}

function EnglishBody() {
  return (
    <>
      <p className={P}>
        Rewired Ketamine wants everyone to be able to use this website, including people who
        use screen readers, keyboards, voice control, magnification, or other assistive
        technology, and people with low vision, hearing loss, or limited mobility.
      </p>

      <h2 className={H2}>Our goal</h2>
      <p className={P}>
        We aim to meet the Web Content Accessibility Guidelines (WCAG) 2.1, Level AA, on both
        the English and Spanish versions of this site. These are the guidelines most often
        used to measure compliance with the Americans with Disabilities Act (ADA) for
        websites.
      </p>

      <h2 className={H2}>What we have done</h2>
      <ul className={UL}>
        <li>A “Skip to main content” link at the top of every page.</li>
        <li>The whole site can be used with a keyboard, with a clearly visible focus outline.</li>
        <li>Text colors that meet WCAG minimum contrast on their backgrounds.</li>
        <li>Labeled form fields, and descriptive text for images and icons.</li>
        <li>Each page declares its language (English or Spanish) so screen readers pronounce it correctly.</li>
        <li>Animation is minimal, and it stops or is removed if your device is set to reduce motion.</li>
        <li>The pages adapt to small screens and to zoom up to 200%.</li>
      </ul>

      <h2 className={H2}>Known limits</h2>
      <p className={P}>
        We test the site regularly, but some content may still be hard to use. Some parts of
        this site come from other companies and are not fully in our control, such as embedded
        YouTube videos, the Google Maps location map, and the Google reviews display. If any
        of these is a problem for you, please contact us and we will give you the information
        another way.
      </p>

      <h2 className={H2}>Tell us about a problem</h2>
      <p className={P}>
        If you have trouble using any part of this site, need information in another format,
        or would like to book a consultation without using the website, please contact us. Tell
        us the web address of the page and what happened, and we will work to fix it or help
        you another way.
      </p>
      <ContactBlock lang="en" />

      <p className={P}>
        Your care does not depend on this website. You can always call or text the clinic to
        ask questions or to schedule a free consultation*.
      </p>
    </>
  );
}

function SpanishBody() {
  return (
    <>
      <p className={P}>
        En Rewired Ketamine queremos que todas las personas puedan usar este sitio web,
        incluidas quienes usan lectores de pantalla, teclado, control por voz, ampliación de
        pantalla u otra tecnología de apoyo, y quienes tienen baja visión, pérdida auditiva o
        movilidad limitada.
      </p>

      <h2 className={H2}>Nuestro objetivo</h2>
      <p className={P}>
        Nuestro objetivo es cumplir con las Pautas de Accesibilidad para el Contenido Web
        (WCAG) 2.1, nivel AA, tanto en la versión en inglés como en la versión en español de
        este sitio. Son las pautas que se usan con más frecuencia para medir el cumplimiento
        de la Ley de Estadounidenses con Discapacidades (ADA) en los sitios web.
      </p>

      <h2 className={H2}>Lo que hemos hecho</h2>
      <ul className={UL}>
        <li>Un enlace para “Saltar al contenido principal” al inicio de cada página.</li>
        <li>Todo el sitio se puede usar con el teclado, con un contorno de enfoque bien visible.</li>
        <li>Colores de texto que cumplen con el contraste mínimo de WCAG sobre sus fondos.</li>
        <li>Campos de formulario con etiquetas y descripciones de texto para las imágenes y los íconos.</li>
        <li>Cada página indica su idioma (español o inglés) para que los lectores de pantalla la pronuncien correctamente.</li>
        <li>La animación es mínima y se detiene o se elimina si su dispositivo está configurado para reducir el movimiento.</li>
        <li>Las páginas se adaptan a pantallas pequeñas y a un zoom de hasta 200 %.</li>
      </ul>

      <h2 className={H2}>Limitaciones conocidas</h2>
      <p className={P}>
        Probamos el sitio con regularidad, pero es posible que algún contenido todavía sea
        difícil de usar. Algunas partes de este sitio provienen de otras empresas y no están
        del todo bajo nuestro control, como los videos de YouTube incorporados, el mapa de
        Google Maps y la sección de reseñas de Google. Si alguno de ellos le causa un problema,
        comuníquese con nosotros y le daremos la información de otra manera.
      </p>

      <h2 className={H2}>Avísenos si encuentra un problema</h2>
      <p className={P}>
        Si tiene dificultad para usar cualquier parte de este sitio, necesita la información en
        otro formato, o desea agendar una consulta sin usar el sitio web, comuníquese con
        nosotros. Indíquenos la dirección de la página y lo que sucedió, y trabajaremos para
        resolverlo o para ayudarle de otra manera.
      </p>
      <ContactBlock lang="es" />

      <p className={P}>
        Su atención no depende de este sitio web. Siempre puede llamar o enviar un mensaje de
        texto a la clínica para hacer preguntas o para agendar una consulta gratuita*.
      </p>
    </>
  );
}
