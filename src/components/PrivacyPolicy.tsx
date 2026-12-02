import type { ReactNode } from "react";
import Link from "next/link";
import SiteFooter from "@/components/SiteFooter";
import SiteFooterEs from "@/components/es/SiteFooterEs";
import SiteHeader from "@/components/SiteHeader";
import SiteHeaderEs from "@/components/es/SiteHeaderEs";
import { CallLink, TextLink, CLINIC_PHONE_DISPLAY } from "@/components/ClinicContact";

type Lang = "en" | "es";

const H2 = "text-2xl font-bold text-[#0B1D36] mt-12 mb-4";
const P = "text-[#444] leading-relaxed mb-4";
const UL = "list-disc pl-6 text-[#444] leading-relaxed mb-4 space-y-1";

function Confirm({ children }: { children: ReactNode }) {
  return <span className="font-semibold">[CONFIRM: {children}]</span>;
}

export default function PrivacyPolicy({ lang }: { lang: Lang }) {
  const es = lang === "es";
  return (
    <main className="min-h-screen bg-[#F8F5F0] text-[#1a1a1a]">
      {es ? <SiteHeaderEs /> : <SiteHeader />}

      <section className="bg-[#0B1D36] text-white py-16 px-6 text-center">
        <h1 className="text-3xl md:text-5xl font-bold mb-4">
          {es ? "Aviso de privacidad del sitio web" : "Privacy Policy"}
        </h1>
        <p className="text-white/80 max-w-2xl mx-auto">
          {es
            ? "Última actualización: 2 de diciembre de 2026. Este texto es un borrador sujeto a revisión legal."
            : "Last updated: December 2, 2026. This page is a draft and needs legal review."}
        </p>
      </section>

      <article className="py-16 px-6 bg-white">
        <div className="max-w-3xl mx-auto">
          {es ? <SpanishBody /> : <EnglishBody />}
        </div>
      </article>

      {es ? <SiteFooterEs /> : <SiteFooter />}
    </main>
  );
}

function EnglishBody() {
  return (
    <>
      <p className={P}>
        This page describes how the Rewired Ketamine website (www.rewiredketamine.com)
        collects and uses information. It is written from what the website’s code actually
        does. It is not a complete legal policy until it is reviewed. Items marked{" "}
        <strong>[CONFIRM]</strong> need to be verified with the clinic or its vendors
        before this page is treated as final.
      </p>

      <h2 className={H2}>Who we are</h2>
      <p className={P}>
        Rewired Ketamine
        <br />
        2820 NE 214th St Suite 1002
        <br />
        Aventura, FL 33180
        <br />
        Email:{" "}
        <a href="mailto:info@rewiredketamine.com" className="text-[#0B1D36] font-semibold underline">
          info@rewiredketamine.com
        </a>
        <br />
        Phone: <CallLink className="text-[#0B1D36] font-semibold underline">{CLINIC_PHONE_DISPLAY}</CallLink>
        {" · "}
        Text: <TextLink className="text-[#0B1D36] font-semibold underline">{CLINIC_PHONE_DISPLAY}</TextLink>
      </p>

      <h2 className={H2}>This website is not a patient portal</h2>
      <p className={P}>
        This website is a public information and inquiry site. It is not a patient portal,
        and it is not used to access, store, or manage clinical medical records. Protected
        health information in a patient’s clinical record is governed by the clinic’s
        Notice of Privacy Practices, which is separate from this website policy.{" "}
        <Confirm>
          how patients can obtain the clinic’s Notice of Privacy Practices; no URL is
          listed in the website code
        </Confirm>
      </p>

      <h2 className={H2}>Information you submit through the contact form</h2>
      <p className={P}>
        The English and Spanish homepages include a consultation request form. That form
        is submitted to Formspree (formspree.io). The required fields are:
      </p>
      <ul className={UL}>
        <li>Full name</li>
        <li>Phone number</li>
        <li>Email address</li>
        <li>
          A required checkbox confirming that, by submitting the form, you agree to receive
          text messages from Rewired Ketamine
        </li>
      </ul>
      <p className={P}>
        After a successful submission, Formspree is configured to send the browser to
        https://rewiredketamine.com/thank-you.{" "}
        <Confirm>
          how long Formspree and the clinic keep form submissions, who on the clinic team
          can access them, whether Formspree uses the data for any purpose other than
          delivering the message, and what the thank-you page displays (a thank-you route
          is referenced in the form and disallowed in robots.txt, but no thank-you page
          was found in the website code)
        </Confirm>
      </p>
      <p className={P}>
        We may use the name, phone number, and email you provide to respond to your inquiry
        and, if you consented, to send text messages about your inquiry or appointment.{" "}
        <Confirm>
          exact uses of form data and whether it is also stored in any other clinic system
        </Confirm>
      </p>

      <h2 className={H2}>Text messages (SMS)</h2>
      <p className={P}>
        The clinic texts patients at {CLINIC_PHONE_DISPLAY}. Submitting the website form
        requires the SMS consent described above. The website also includes SMS links to
        that number. The website code does not name a specific SMS delivery vendor.{" "}
        <Confirm>
          SMS vendor, typical message frequency, whether message and data rates may apply,
          how to opt out (for example by texting STOP), and how consent records are stored
        </Confirm>
      </p>

      <h2 className={H2}>Screening tools and cost calculator</h2>
      <p className={P}>
        The PHQ-9 depression screener, GAD-7 anxiety screener, and ketamine cost calculator
        run entirely in your browser. The code does not send answers or calculator choices
        to our servers, does not store them in cookies or browser storage, and does not
        fire analytics events for those answers. Closing or reloading the page clears them.
        These tools are not a diagnosis and are not a patient portal.
      </p>

      <h2 className={H2}>Analytics, advertising, and traffic-quality tools</h2>
      <p className={P}>
        The site loads Google Tag Manager (container ID GTM-NLD85SC9) on every page. Google
        Tag Manager can load other tags, which may include measurement or advertising
        tools. The website code does not list which tags are configured inside that
        container.{" "}
        <Confirm>
          which tags and cookies are fired by Google Tag Manager, including Google
          Analytics or advertising products if used, and their retention settings
        </Confirm>
      </p>
      <p className={P}>
        The site also loads a ClickGuard script (pulse.clickguard.com). ClickGuard is
        typically used for click-fraud or traffic-quality protection.{" "}
        <Confirm>
          what data ClickGuard collects, whether it sets cookies, and how long that data is
          kept
        </Confirm>
      </p>

      <h2 className={H2}>Reviews widget</h2>
      <p className={P}>
        The English and Spanish homepages load an Elfsight reviews widget. Elfsight may set
        cookies or collect usage data in order to display reviews.{" "}
        <Confirm>Elfsight data practices, cookies, and retention</Confirm>
      </p>

      <h2 className={H2}>Maps, video, and other third-party content</h2>
      <p className={P}>
        Some pages embed Google Maps (the location pages) or YouTube videos (for example
        the services, treatments, and videos pages). Clicking a map, social, or certification
        link (including Instagram, YouTube, Facebook, LinkedIn, Google Maps, and
        LegitScript) takes you to that third party’s site, which has its own privacy
        policy. Embedded maps and videos may collect data according to Google’s or
        YouTube’s policies when they load.
      </p>
      <p className={P}>
        The website is hosted on Vercel. Hosting providers typically process technical
        information such as IP addresses and server logs.{" "}
        <Confirm>hosting log retention and any other hosting processors</Confirm>
      </p>
      <p className={P}>
        Web fonts used on the site are packaged with the site through Next.js and are not
        loaded from Google’s font servers at the time of a visit.
      </p>

      <h2 className={H2}>Cookies and similar technologies</h2>
      <p className={P}>
        The website code does not include a cookie-consent banner or a first-party cookie
        that we set ourselves for tracking. Third-party scripts described above (including
        Google Tag Manager and any tags it loads, ClickGuard, and Elfsight) may set cookies
        or use similar technologies.{" "}
        <Confirm>
          whether a consent tool is used (for example through Google Tag Manager) and a
          current list of cookies
        </Confirm>
      </p>

      <h2 className={H2}>How long we keep information</h2>
      <p className={P}>
        <Confirm>
          retention period for contact-form submissions, emails, call and text logs, and
          analytics data
        </Confirm>
      </p>

      <h2 className={H2}>Sharing</h2>
      <p className={P}>
        The website code does not describe a program for selling personal information.
        Form submissions are sent to Formspree so we can receive them. Other third parties
        listed above may receive technical or usage data when their scripts or embeds load.{" "}
        <Confirm>
          any other sharing, including with email or SMS vendors, insurance companies, or
          advertising partners
        </Confirm>
      </p>

      <h2 className={H2}>Your choices and requests</h2>
      <p className={P}>
        You can choose not to submit the contact form. You can use browser controls to
        block or delete cookies. To ask about information you submitted through the
        website, email{" "}
        <a href="mailto:info@rewiredketamine.com" className="text-[#0B1D36] font-semibold underline">
          info@rewiredketamine.com
        </a>{" "}
        or{" "}
        <CallLink className="text-[#0B1D36] font-semibold underline">call</CallLink>
        {" / "}
        <TextLink className="text-[#0B1D36] font-semibold underline">text</TextLink>{" "}
        {CLINIC_PHONE_DISPLAY}.{" "}
        <Confirm>
          the request process and any legal rights that apply (for example Florida or other
          U.S. privacy laws)
        </Confirm>
      </p>

      <h2 className={H2}>Children</h2>
      <p className={P}>
        This website is written for adults considering care at the clinic.{" "}
        <Confirm>minimum age and children’s privacy practices</Confirm>
      </p>

      <h2 className={H2}>Changes to this policy</h2>
      <p className={P}>
        We may update this page when the website’s practices change. The “Last updated”
        date will change when we do.{" "}
        <Confirm>whether and how visitors are notified of material changes</Confirm>
      </p>

      <h2 className={H2}>Contact</h2>
      <p className={P}>
        Rewired Ketamine
        <br />
        2820 NE 214th St Suite 1002, Aventura, FL 33180
        <br />
        <a href="mailto:info@rewiredketamine.com" className="text-[#0B1D36] font-semibold underline">
          info@rewiredketamine.com
        </a>
        <br />
        {CLINIC_PHONE_DISPLAY}
      </p>
      <p className="text-sm text-[#777] mt-8">
        Looking for Spanish? See our{" "}
        <Link href="/es/privacy" className="underline font-semibold text-[#0B1D36]" hrefLang="es">
          aviso de privacidad del sitio web
        </Link>
        .
      </p>
    </>
  );
}

function SpanishBody() {
  return (
    <>
      <p className={P}>
        Esta página describe cómo el sitio web de Rewired Ketamine (www.rewiredketamine.com)
        recopila y usa información. El texto se basa únicamente en lo que el código del
        sitio hace en la práctica. No es un aviso legal definitivo hasta que se revise.
        Los puntos marcados con <strong>[CONFIRM]</strong> deben verificarse con la clínica
        o con sus proveedores antes de considerar final esta página.
      </p>

      <h2 className={H2}>Quiénes somos</h2>
      <p className={P}>
        Rewired Ketamine
        <br />
        2820 NE 214th St Suite 1002
        <br />
        Aventura, FL 33180
        <br />
        Correo electrónico:{" "}
        <a href="mailto:info@rewiredketamine.com" className="text-[#0B1D36] font-semibold underline">
          info@rewiredketamine.com
        </a>
        <br />
        Teléfono: <CallLink lang="es" className="text-[#0B1D36] font-semibold underline">{CLINIC_PHONE_DISPLAY}</CallLink>
        {" · "}
        Mensaje de texto:{" "}
        <TextLink lang="es" className="text-[#0B1D36] font-semibold underline">{CLINIC_PHONE_DISPLAY}</TextLink>
      </p>

      <h2 className={H2}>Este sitio web no es un portal de pacientes</h2>
      <p className={P}>
        Este sitio es una página pública de información y de solicitudes de consulta. No es
        un portal de pacientes y no se usa para consultar, guardar ni administrar
        expedientes clínicos. La información de salud protegida que forma parte de un
        expediente clínico se rige por el Aviso de prácticas de privacidad de la clínica,
        que es independiente de esta política del sitio web.{" "}
        <Confirm>
          cómo pueden obtener las y los pacientes el Aviso de prácticas de privacidad de la
          clínica; el código del sitio no incluye una dirección URL
        </Confirm>
      </p>

      <h2 className={H2}>Información que usted envía en el formulario de contacto</h2>
      <p className={P}>
        Las páginas de inicio en inglés y en español incluyen un formulario para solicitar
        una consulta. Ese formulario se envía a Formspree (formspree.io). Los campos
        obligatorios son:
      </p>
      <ul className={UL}>
        <li>Nombre completo</li>
        <li>Número de teléfono</li>
        <li>Correo electrónico</li>
        <li>
          Una casilla obligatoria en la que usted confirma que, al enviar el formulario,
          acepta recibir mensajes de texto de Rewired Ketamine
        </li>
      </ul>
      <p className={P}>
        Después de un envío correcto, Formspree está configurado para llevar el navegador a
        https://rewiredketamine.com/thank-you.{" "}
        <Confirm>
          durante cuánto tiempo Formspree y la clínica conservan los envíos del
          formulario, quién del equipo puede verlos, si Formspree usa esos datos para
          algún fin distinto de entregar el mensaje, y qué muestra la página de agradecimiento
          (el formulario apunta a esa ruta y robots.txt la excluye, pero no se encontró una
          página de agradecimiento en el código del sitio)
        </Confirm>
      </p>
      <p className={P}>
        Podemos usar el nombre, el teléfono y el correo que usted proporcione para
        responder a su solicitud y, si dio su consentimiento, para enviarle mensajes de
        texto sobre su consulta o su cita.{" "}
        <Confirm>
          usos exactos de los datos del formulario y si también se guardan en algún otro
          sistema de la clínica
        </Confirm>
      </p>

      <h2 className={H2}>Mensajes de texto (SMS)</h2>
      <p className={P}>
        La clínica envía mensajes de texto a pacientes al {CLINIC_PHONE_DISPLAY}. Enviar
        el formulario del sitio exige el consentimiento de SMS descrito arriba. El sitio
        también incluye enlaces SMS a ese número. El código del sitio no nombra un
        proveedor específico de mensajería.{" "}
        <Confirm>
          proveedor de SMS, frecuencia habitual de los mensajes, si pueden aplicarse
          tarifas de mensajes y datos, cómo cancelar el servicio (por ejemplo, enviando
          la palabra STOP) y cómo se guardan los registros de consentimiento
        </Confirm>
      </p>

      <h2 className={H2}>Herramientas de detección y calculadora de costos</h2>
      <p className={P}>
        El cuestionario de depresión PHQ-9, el de ansiedad GAD-7 y la calculadora de
        costos de ketamina funcionan por completo en su navegador. El código no envía las
        respuestas ni las opciones de la calculadora a nuestros servidores, no las guarda
        en cookies ni en el almacenamiento del navegador, y no dispara eventos de analítica
        por esas respuestas. Si cierra o recarga la página, se borran. Estas herramientas
        no son un diagnóstico y no constituyen un portal de pacientes.
      </p>

      <h2 className={H2}>Analítica, publicidad y calidad del tráfico</h2>
      <p className={P}>
        El sitio carga Google Tag Manager (identificador del contenedor GTM-NLD85SC9) en
        todas las páginas. Google Tag Manager puede cargar otras etiquetas, que podrían
        incluir herramientas de medición o de publicidad. El código del sitio no indica
        qué etiquetas están configuradas dentro de ese contenedor.{" "}
        <Confirm>
          qué etiquetas y cookies activa Google Tag Manager, incluidas Analytics o
          productos de publicidad si se usan, y sus plazos de conservación
        </Confirm>
      </p>
      <p className={P}>
        El sitio también carga un script de ClickGuard (pulse.clickguard.com). ClickGuard
        suele usarse para protegerse del fraude en clics o para evaluar la calidad del
        tráfico.{" "}
        <Confirm>
          qué datos recopila ClickGuard, si establece cookies y durante cuánto tiempo
          conserva esa información
        </Confirm>
      </p>

      <h2 className={H2}>Widget de reseñas</h2>
      <p className={P}>
        Las páginas de inicio en inglés y en español cargan un widget de reseñas de
        Elfsight. Elfsight puede establecer cookies o recopilar datos de uso para mostrar
        las reseñas.{" "}
        <Confirm>prácticas de datos, cookies y conservación de Elfsight</Confirm>
      </p>

      <h2 className={H2}>Mapas, video y otro contenido de terceros</h2>
      <p className={P}>
        Algunas páginas incluyen un mapa de Google (las páginas de ubicación) o videos de
        YouTube (por ejemplo, las de servicios, tratamientos y videos). Si hace clic en un
        enlace de mapa, de redes sociales o de certificación (Instagram, YouTube,
        Facebook, LinkedIn, Google Maps y LegitScript), sale de este sitio y entra al sitio
        de ese tercero, que tiene su propia política de privacidad. Los mapas y videos
        incrustados pueden recopilar datos según las políticas de Google o de YouTube
        cuando se cargan.
      </p>
      <p className={P}>
        El sitio está alojado en Vercel. Los proveedores de alojamiento suelen procesar
        información técnica, como direcciones IP y registros del servidor.{" "}
        <Confirm>
          plazo de conservación de los registros de alojamiento y si hay otros procesadores
          de hospedaje
        </Confirm>
      </p>
      <p className={P}>
        Las tipografías del sitio se empaquetan con el sitio a través de Next.js y no se
        cargan desde los servidores de fuentes de Google en el momento de la visita.
      </p>

      <h2 className={H2}>Cookies y tecnologías similares</h2>
      <p className={P}>
        El código del sitio no incluye un aviso de consentimiento de cookies ni una cookie
        propia que nosotros establezcamos para seguimiento. Los scripts de terceros
        descritos arriba (incluido Google Tag Manager y las etiquetas que cargue,
        ClickGuard y Elfsight) pueden establecer cookies o usar tecnologías similares.{" "}
        <Confirm>
          si se usa alguna herramienta de consentimiento (por ejemplo, a través de Google
          Tag Manager) y la lista actual de cookies
        </Confirm>
      </p>

      <h2 className={H2}>Durante cuánto tiempo conservamos la información</h2>
      <p className={P}>
        <Confirm>
          plazo de conservación de los envíos del formulario de contacto, correos
          electrónicos, registros de llamadas y mensajes de texto, y datos de analítica
        </Confirm>
      </p>

      <h2 className={H2}>Compartir información</h2>
      <p className={P}>
        El código del sitio no describe un programa para vender información personal. Los
        envíos del formulario se mandan a Formspree para que podamos recibirlos. Otros
        terceros mencionados arriba pueden recibir datos técnicos o de uso cuando se
        cargan sus scripts o contenidos incrustados.{" "}
        <Confirm>
          cualquier otra forma de compartir datos, incluso con proveedores de correo o
          SMS, aseguradoras o socios de publicidad
        </Confirm>
      </p>

      <h2 className={H2}>Sus opciones y solicitudes</h2>
      <p className={P}>
        Usted puede decidir no enviar el formulario de contacto. Puede usar los controles
        de su navegador para bloquear o eliminar cookies. Si desea preguntar sobre
        información que envió a través del sitio, escriba a{" "}
        <a href="mailto:info@rewiredketamine.com" className="text-[#0B1D36] font-semibold underline">
          info@rewiredketamine.com
        </a>{" "}
        o{" "}
        <CallLink lang="es" className="text-[#0B1D36] font-semibold underline">llame</CallLink>
        {" / "}
        <TextLink lang="es" className="text-[#0B1D36] font-semibold underline">envíe un mensaje</TextLink>{" "}
        al {CLINIC_PHONE_DISPLAY}.{" "}
        <Confirm>
          el proceso para atender solicitudes y los derechos legales que apliquen (por
          ejemplo, leyes de privacidad de Florida u otras de Estados Unidos)
        </Confirm>
      </p>

      <h2 className={H2}>Menores de edad</h2>
      <p className={P}>
        Este sitio está dirigido a personas adultas que consideran atención en la clínica.{" "}
        <Confirm>edad mínima y prácticas de privacidad respecto de menores</Confirm>
      </p>

      <h2 className={H2}>Cambios a esta política</h2>
      <p className={P}>
        Podemos actualizar esta página cuando cambien las prácticas del sitio. La fecha de
        “Última actualización” cambiará cuando lo hagamos.{" "}
        <Confirm>
          si se notifica a las visitas sobre cambios importantes y de qué manera
        </Confirm>
      </p>

      <h2 className={H2}>Contacto</h2>
      <p className={P}>
        Rewired Ketamine
        <br />
        2820 NE 214th St Suite 1002, Aventura, FL 33180
        <br />
        <a href="mailto:info@rewiredketamine.com" className="text-[#0B1D36] font-semibold underline">
          info@rewiredketamine.com
        </a>
        <br />
        {CLINIC_PHONE_DISPLAY}
      </p>
      <p className="text-sm text-[#777] mt-8">
        English:{" "}
        <Link href="/privacy" className="underline font-semibold text-[#0B1D36]" hrefLang="en">
          Privacy Policy
        </Link>
        .
      </p>
    </>
  );
}
