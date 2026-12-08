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

const LINK = "text-[#0B1D36] font-semibold underline";

function PolicyLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={LINK}>
      {children}
    </a>
  );
}

const FORMSPREE_PRIVACY = "https://formspree.io/legal/privacy-policy/";
const WEAVE_PRIVACY = "https://www.getweave.com/legal/privacy/";
const CLICKGUARD_PRIVACY = "https://www.clickguard.com/privacy-policy";
const ELFSIGHT_PRIVACY = "https://elfsight.com/privacy-policy/";
const GOOGLE_PRIVACY = "https://policies.google.com/privacy";
const GOOGLE_ADS_POLICY = "https://policies.google.com/technologies/ads";
const GOOGLE_AD_SETTINGS = "https://adssettings.google.com/";
const GOOGLE_ANALYTICS_OPTOUT = "https://tools.google.com/dlpage/gaoptout";

export default function PrivacyPolicy({ lang }: { lang: Lang }) {
  const es = lang === "es";
  return (
    <main id="main-content" className="min-h-screen bg-[#F8F5F0] text-[#1a1a1a]">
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
        Notice of Privacy Practices, which is separate from this website policy. Patients
        can view the Notice of Privacy Practices in the clinic’s patient portal. They can
        also request a copy by calling or texting {CLINIC_PHONE_DISPLAY} or emailing{" "}
        <a href="mailto:info@rewiredketamine.com" className={LINK}>
          info@rewiredketamine.com
        </a>
        .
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
        Please do not include medical details or other protected health information in
        this form. The form is meant only for contact and scheduling inquiries, not for
        clinical records.
      </p>
      <p className={P}>
        Submissions are processed and stored by Formspree under{" "}
        <PolicyLink href={FORMSPREE_PRIVACY}>Formspree’s privacy policy</PolicyLink>. The
        clinic does not keep copies of these submissions in-house or on a separate clinic
        server. Clinic staff who respond to inquiries{" "}
        <Confirm>
          which clinic staff can access Formspree submissions, beyond those who respond to
          inquiries
        </Confirm>{" "}
        may use the name, phone number, and email you provide to respond to your inquiry
        and, if you consented, to send text messages about your inquiry or appointment.
      </p>
      <p className={P}>
        After a successful submission, Formspree is configured to send the browser to the
        thank-you page (<Link href="/thank-you" className={LINK}>/thank-you</Link>). That
        page confirms we received your message and states that we will get back to you
        within one business day.
      </p>
      <p className={P}>
        How long Formspree keeps these submissions is governed by{" "}
        <PolicyLink href={FORMSPREE_PRIVACY}>Formspree’s privacy policy</PolicyLink>.
      </p>

      <h2 className={H2}>Text messages (SMS)</h2>
      <p className={P}>
        The clinic texts patients at {CLINIC_PHONE_DISPLAY}. Submitting the website form
        requires the SMS consent described above. The website also includes SMS links to
        that number. Text messages are sent through Weave. Messages are very infrequent.
        Message and data rates may apply. Reply STOP to opt out, or HELP for help. Consent
        records are kept in the clinic’s HIPAA-compliant electronic health record. Weave’s
        handling of information is described in{" "}
        <PolicyLink href={WEAVE_PRIVACY}>Weave’s privacy policy</PolicyLink>.
      </p>

      <h2 className={H2}>Screening tools and cost calculator</h2>
      <p className={P}>
        The PHQ-9 depression screener, GAD-7 anxiety screener, and ketamine cost calculator
        run entirely in your browser. The code does not send answers or calculator choices
        to our servers, does not store them in cookies or browser storage, and does not
        fire analytics events for those answers. Closing or reloading the page clears them.
        These tools are not a diagnosis and are not a patient portal.
      </p>
      <p className={P}>
        The “Is ketamine therapy worth exploring?” guide on the English homepage and the
        Miami landing page works the same way: your answers stay in your browser window,
        are not sent to our servers, are not stored in cookies or browser storage, and are
        cleared when you close the guide or the page. It is educational only and is not a
        diagnosis.
      </p>

      <h2 className={H2}>Analytics, advertising, and traffic-quality tools</h2>
      <p className={P}>
        The site loads Google Tag Manager (container ID GTM-NLD85SC9) on every page. Google
        Tag Manager can load other Google tools, such as measurement or advertising tags.
        The website code does not list which tags are configured inside that container, so
        we cannot confirm from the code exactly which Google products run or how long they
        keep data. In general, Google may use cookies and similar technologies to
        understand how the site is used and, if advertising features are enabled, to help
        measure or deliver ads. See{" "}
        <PolicyLink href={GOOGLE_PRIVACY}>Google’s privacy policy</PolicyLink> and{" "}
        <PolicyLink href={GOOGLE_ADS_POLICY}>Google’s advertising policy</PolicyLink>.
      </p>
      <p className={P}>
        The site also loads a ClickGuard script (pulse.clickguard.com). ClickGuard is used
        to help protect against invalid or fraudulent ad clicks. According to ClickGuard’s
        public privacy materials, this kind of tool typically collects technical
        information such as IP address, device and browser data, and information about ad
        clicks. See{" "}
        <PolicyLink href={CLICKGUARD_PRIVACY}>ClickGuard’s privacy policy</PolicyLink>.
      </p>

      <h2 className={H2}>Reviews widget</h2>
      <p className={P}>
        The English and Spanish homepages load an Elfsight reviews widget. Widget providers
        like Elfsight generally collect technical or usage data, and may set cookies, so
        the widget can load and display reviews. See{" "}
        <PolicyLink href={ELFSIGHT_PRIVACY}>Elfsight’s privacy policy</PolicyLink>.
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
      <p className={P}>
        You can limit or delete cookies through your browser settings. For Google
        advertising, you can also use{" "}
        <PolicyLink href={GOOGLE_AD_SETTINGS}>Google’s ad settings</PolicyLink>. If Google
        Analytics is loaded by Tag Manager, Google also offers an{" "}
        <PolicyLink href={GOOGLE_ANALYTICS_OPTOUT}>Analytics opt-out browser add-on</PolicyLink>.
      </p>

      <h2 className={H2}>How long we keep information</h2>
      <p className={P}>
        Contact-form submissions are stored by Formspree, and how long they are kept is
        governed by{" "}
        <PolicyLink href={FORMSPREE_PRIVACY}>Formspree’s privacy policy</PolicyLink>.{" "}
        <Confirm>
          retention period for emails, call and text logs, and analytics data
        </Confirm>
      </p>

      <h2 className={H2}>Sharing</h2>
      <p className={P}>
        The website code does not describe a program for selling personal information.
        Form submissions are sent to Formspree so we can receive them. Text messages are
        sent through Weave. Other third parties listed above may receive technical or
        usage data when their scripts or embeds load.{" "}
        <Confirm>
          any other sharing, including with insurance companies or advertising partners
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
      <p className="text-sm text-[#666] mt-8">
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
        que es independiente de esta política del sitio web. Los pacientes pueden consultar
        el Aviso de prácticas de privacidad en el portal de pacientes de la clínica. También
        pueden solicitar una copia llamando o enviando un mensaje de texto al{" "}
        {CLINIC_PHONE_DISPLAY}, o escribiendo a{" "}
        <a href="mailto:info@rewiredketamine.com" className={LINK}>
          info@rewiredketamine.com
        </a>
        .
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
        Le pedimos que no incluya detalles médicos ni otra información de salud protegida
        en este formulario. El formulario es solo para solicitudes de contacto y de
        programación, no para expedientes clínicos.
      </p>
      <p className={P}>
        Los envíos los procesa y almacena Formspree, conforme a la{" "}
        <PolicyLink href={FORMSPREE_PRIVACY}>política de privacidad de Formspree</PolicyLink>.
        La clínica no guarda copias de estos envíos internamente ni en un servidor aparte
        de la clínica. El personal de la clínica que responde a las solicitudes{" "}
        <Confirm>
          qué personas del personal pueden acceder a los envíos de Formspree, además de
          quienes responden a las solicitudes
        </Confirm>{" "}
        puede usar el nombre, el teléfono y el correo que usted proporcione para responder
        a su solicitud y, si dio su consentimiento, para enviarle mensajes de texto sobre
        su consulta o su cita.
      </p>
      <p className={P}>
        Después de un envío correcto, Formspree está configurado para llevar el navegador a
        la página de agradecimiento (<Link href="/thank-you" className={LINK}>/thank-you</Link>).
        Esa página confirma que recibimos su mensaje y indica que le responderemos en un
        plazo de un día hábil.
      </p>
      <p className={P}>
        El plazo durante el cual Formspree conserva estos envíos se rige por la{" "}
        <PolicyLink href={FORMSPREE_PRIVACY}>política de privacidad de Formspree</PolicyLink>.
      </p>

      <h2 className={H2}>Mensajes de texto (SMS)</h2>
      <p className={P}>
        La clínica envía mensajes de texto a pacientes al {CLINIC_PHONE_DISPLAY}. Enviar
        el formulario del sitio exige el consentimiento de SMS descrito arriba. El sitio
        también incluye enlaces SMS a ese número. Los mensajes de texto se envían a través
        de Weave. Los mensajes son muy poco frecuentes. Pueden aplicarse tarifas de
        mensajes y datos. Para cancelar el servicio, responda STOP; para obtener ayuda,
        responda HELP. Los registros de consentimiento se guardan en el expediente
        electrónico de salud de la clínica, que cumple con HIPAA. El manejo de la
        información por parte de Weave se describe en la{" "}
        <PolicyLink href={WEAVE_PRIVACY}>política de privacidad de Weave</PolicyLink>.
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
      <p className={P}>
        La guía «¿Vale la pena explorar la terapia con ketamina?» (en la página de inicio
        en inglés y en la página sobre ketamina en Miami) funciona de la misma manera: sus
        respuestas permanecen en la ventana de su navegador, no se envían a nuestros
        servidores, no se guardan en cookies ni en el almacenamiento del navegador, y se
        borran al cerrar la guía o la página. Es solo informativa y no es un diagnóstico.
      </p>

      <h2 className={H2}>Analítica, publicidad y calidad del tráfico</h2>
      <p className={P}>
        El sitio carga Google Tag Manager (identificador del contenedor GTM-NLD85SC9) en
        todas las páginas. Google Tag Manager puede cargar otras herramientas de Google,
        como etiquetas de medición o de publicidad. El código del sitio no indica qué
        etiquetas están configuradas dentro de ese contenedor, por lo que no podemos
        confirmar desde el código qué productos de Google se ejecutan ni durante cuánto
        tiempo conservan los datos. En general, Google puede usar cookies y tecnologías
        similares para entender cómo se usa el sitio y, si las funciones de publicidad
        están activadas, para ayudar a medir o mostrar anuncios. Consulte la{" "}
        <PolicyLink href={GOOGLE_PRIVACY}>política de privacidad de Google</PolicyLink> y
        la{" "}
        <PolicyLink href={GOOGLE_ADS_POLICY}>política de publicidad de Google</PolicyLink>.
      </p>
      <p className={P}>
        El sitio también carga un script de ClickGuard (pulse.clickguard.com). ClickGuard
        se usa para ayudar a proteger contra clics de anuncios inválidos o fraudulentos.
        Según los materiales públicos de privacidad de ClickGuard, este tipo de herramienta
        suele recopilar información técnica, como la dirección IP, datos del dispositivo y
        del navegador, e información sobre los clics en anuncios. Consulte la{" "}
        <PolicyLink href={CLICKGUARD_PRIVACY}>política de privacidad de ClickGuard</PolicyLink>.
      </p>

      <h2 className={H2}>Widget de reseñas</h2>
      <p className={P}>
        Las páginas de inicio en inglés y en español cargan un widget de reseñas de
        Elfsight. Los proveedores de widgets como Elfsight suelen recopilar datos técnicos
        o de uso, y pueden establecer cookies, para que el widget pueda cargarse y mostrar
        las reseñas. Consulte la{" "}
        <PolicyLink href={ELFSIGHT_PRIVACY}>política de privacidad de Elfsight</PolicyLink>.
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
      <p className={P}>
        Usted puede limitar o eliminar cookies desde la configuración de su navegador. En
        el caso de la publicidad de Google, también puede usar la{" "}
        <PolicyLink href={GOOGLE_AD_SETTINGS}>configuración de anuncios de Google</PolicyLink>.
        Si Google Tag Manager carga Google Analytics, Google también ofrece un{" "}
        <PolicyLink href={GOOGLE_ANALYTICS_OPTOUT}>complemento del navegador para inhabilitar Analytics</PolicyLink>.
      </p>

      <h2 className={H2}>Durante cuánto tiempo conservamos la información</h2>
      <p className={P}>
        Los envíos del formulario de contacto los almacena Formspree, y el plazo durante
        el cual se conservan se rige por la{" "}
        <PolicyLink href={FORMSPREE_PRIVACY}>política de privacidad de Formspree</PolicyLink>.{" "}
        <Confirm>
          plazo de conservación de los correos electrónicos, de los registros de llamadas
          y mensajes de texto, y de los datos de analítica
        </Confirm>
      </p>

      <h2 className={H2}>Compartir información</h2>
      <p className={P}>
        El código del sitio no describe un programa para vender información personal. Los
        envíos del formulario se mandan a Formspree para que podamos recibirlos. Los
        mensajes de texto se envían a través de Weave. Otros terceros mencionados arriba
        pueden recibir datos técnicos o de uso cuando se cargan sus scripts o contenidos
        incrustados.{" "}
        <Confirm>
          cualquier otra forma de compartir datos, incluso con aseguradoras o socios de
          publicidad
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
      <p className="text-sm text-[#666] mt-8">
        English:{" "}
        <Link href="/privacy" className="underline font-semibold text-[#0B1D36]" hrefLang="en">
          Privacy Policy
        </Link>
        .
      </p>
    </>
  );
}
