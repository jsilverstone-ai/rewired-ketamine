import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import SiteHeaderEs from "@/components/es/SiteHeaderEs";
import SiteFooterEs from "@/components/es/SiteFooterEs";
import StickyContactBar from "@/components/StickyContactBar";
import { CrisisNote } from "@/components/RelatedQuestions";
import { CallLink, TextLink, CLINIC_PHONE_DISPLAY } from "@/components/ClinicContact";
import { JsonLd } from "@/components/JsonLd";
import { SITE } from "@/data/medical-review";
import { AREA_PAGES, GUIDE_SLUG, getAreaPage, type AreaPageKey } from "@/data/area-pages";

type Lang = "en" | "es";

const A = "text-[#C9A66B] font-semibold hover:underline";
const H2 = "font-serif text-3xl md:text-4xl font-bold text-[#0B1D36] mb-6";
const BODY = "text-[#444] text-lg leading-relaxed space-y-5";

const OG_IMAGE = {
  en: { url: `${SITE}/og/og-home.png`, width: 1200, height: 630, alt: "Rewired Ketamine — ketamine therapy in Aventura, Florida" },
  es: { url: `${SITE}/og/og-home-es.png`, width: 1200, height: 630, alt: "Rewired Ketamine — terapia de ketamina en Aventura, Florida" },
};

function urls(slug: string) {
  const en = `${SITE}/${slug}`;
  const es = `${SITE}/es/${slug}`;
  return { en, es };
}

export function areaMetadata(key: AreaPageKey, lang: Lang): Metadata {
  const page = getAreaPage(key);
  const copy = page[lang];
  const u = urls(page.slug);
  const url = u[lang];
  return {
    title: { absolute: `${copy.title} | Rewired Ketamine` },
    description: copy.description,
    openGraph: {
      title: copy.title,
      description: copy.description,
      url,
      siteName: "Rewired Ketamine",
      locale: lang === "es" ? "es_US" : "en_US",
      type: "website",
      images: [OG_IMAGE[lang]],
    },
    twitter: {
      card: "summary_large_image",
      title: copy.title,
      description: copy.description,
      images: [OG_IMAGE[lang].url],
    },
    alternates: {
      canonical: url,
      languages: { en: u.en, es: u.es, "x-default": u.en },
    },
  };
}

const UI = {
  en: {
    home: "Home",
    consult: "Free Consultation",
    servicesHeading: "Care at our Aventura clinic",
    services: [
      {
        t: "IV ketamine",
        d: "You rest in a private room while ketamine is given through an IV and our team stays nearby. IV ketamine is used off-label for depression, anxiety, PTSD, and chronic pain, meaning the FDA has not approved it for those conditions. For some people it may help when usual treatments have not been enough; it does not work for everyone.",
        href: "/services/ketamine-infusion",
        link: "Learn about IV ketamine →",
      },
      {
        t: "Free consultation*",
        d: "Your first consultation is free. We listen to what you have tried, answer questions about cost, and a clinician reviews whether ketamine therapy may be appropriate for you. You do not have to decide anything on the spot.",
        href: "/#contact",
        link: "Request a free consultation →",
      },
      {
        t: "Spanish-speaking care",
        d: "Our Medical Director, Dr. Jacob Silverstone, is a native Mexican Spanish speaker, and our team offers Spanish-speaking care from your first call through your visits. ¡Hablamos Español!",
        href: "/es",
        link: "Visite nuestra página en español →",
      },
    ],
    teamHeading: "Who you’ll meet",
    team:
      "Our clinical leadership includes Jacob Silverstone, DPM, Medical Director, and Kelsey Vivatson, PMHNP-BC, APRN, Clinical Director.",
    teamLink: "Meet our providers →",
    teamHref: "/providers",
    guideHeading: "Comparing clinics?",
    guide:
      "If you are looking at more than one clinic, our neutral checklist covers the questions worth asking about licenses, screening, monitoring, pricing, Spanish-language care, aftercare, and insurance.",
    guideLink: "How to choose a ketamine clinic in South Florida →",
    locationLink: "Map, photo of the building, and full arrival notes →",
    locationHref: "/location",
    phone: "Phone",
    disclaimer:
      "This page is for general education and is not medical advice. Ketamine for mental health conditions and chronic pain is used off-label. Individual responses vary, and nothing here is a promise of results. A licensed clinician decides whether treatment is appropriate for you.",
    broward: { href: "/ketamine-therapy-fort-lauderdale", label: "Ketamine therapy for Fort Lauderdale and Broward" },
    miami: { href: "/ketamine-therapy-miami", label: "Guide to ketamine therapy in Miami" },
    guideHref: `/${GUIDE_SLUG}`,
  },
  es: {
    home: "Inicio",
    consult: "Consulta Gratuita",
    servicesHeading: "Atención en nuestra clínica de Aventura",
    services: [
      {
        t: "Ketamina IV",
        d: "Usted descansa en una habitación privada mientras se le administra ketamina por vía intravenosa y nuestro equipo permanece cerca. La ketamina IV se usa fuera de indicación para la depresión, la ansiedad, el TEPT y el dolor crónico, es decir, la FDA no la ha aprobado para esas condiciones. A algunas personas les puede ayudar cuando los tratamientos habituales no han sido suficientes; no funciona para todos.",
        href: "/es/services/ketamine-infusion",
        link: "Conozca la ketamina IV →",
      },
      {
        t: "Consulta gratuita*",
        d: "Su primera consulta es gratuita. Le escuchamos sobre lo que ya ha probado, respondemos sus preguntas sobre el costo, y un clínico revisa si la terapia con ketamina puede ser apropiada para usted. No tiene que decidir nada en ese momento.",
        href: "/es#contact",
        link: "Solicite una consulta gratuita →",
      },
      {
        t: "Atención en español",
        d: "Nuestro Director Médico, el Dr. Jacob Silverstone, habla español mexicano como lengua materna, y nuestro equipo ofrece atención en español desde su primera llamada hasta sus visitas. ¡Hablamos Español!",
        href: "/es/providers",
        link: "Conozca a nuestro equipo →",
      },
    ],
    teamHeading: "A quién va a conocer",
    team:
      "Nuestro liderazgo clínico incluye a Jacob Silverstone, DPM, Director Médico, y a Kelsey Vivatson, PMHNP-BC, APRN, Directora Clínica.",
    teamLink: "Conozca a nuestros proveedores →",
    teamHref: "/es/providers",
    guideHeading: "¿Está comparando clínicas?",
    guide:
      "Si está considerando más de una clínica, nuestra lista neutral incluye las preguntas que vale la pena hacer sobre licencias, evaluación médica, monitoreo, precios, atención en español, seguimiento e integración, y seguros.",
    guideLink: "Cómo elegir una clínica de ketamina en el sur de Florida →",
    locationLink: "Mapa, foto del edificio e indicaciones completas de llegada →",
    locationHref: "/es/location",
    phone: "Teléfono",
    disclaimer:
      "Esta página es solo para fines educativos y no es un consejo médico. La ketamina para condiciones de salud mental y dolor crónico se usa fuera de indicación. Las respuestas individuales varían, y nada de lo aquí escrito es una promesa de resultados. Un clínico con licencia decide si el tratamiento es apropiado para usted.",
    broward: null,
    miami: null,
    guideHref: `/es/${GUIDE_SLUG}`,
  },
} as const;

export default function AreaLandingPage({ areaKey, lang }: { areaKey: AreaPageKey; lang: Lang }) {
  const page = getAreaPage(areaKey);
  const c = page[lang];
  const ui = UI[lang];
  const es = lang === "es";
  const u = urls(page.slug);
  const url = u[lang];
  const prefix = es ? "/es" : "";
  const city = es ? page.cityEs : page.cityEn;

  const others = AREA_PAGES.filter((p) => p.key !== page.key).map((p) => ({
    href: `${prefix}/${p.slug}`,
    label: es ? `Terapia de ketamina cerca de ${p.cityEs}` : `Ketamine therapy near ${p.cityEn}`,
  }));

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["MedicalClinic", "LocalBusiness"],
        "@id": `${SITE}/#clinic`,
        name: "Rewired Ketamine",
        url: SITE,
        telephone: "+1-305-676-6070",
        email: "info@rewiredketamine.com",
        image: `${SITE}/logo.png`,
        address: {
          "@type": "PostalAddress",
          streetAddress: "2820 NE 214th St #1002",
          addressLocality: "Aventura",
          addressRegion: "FL",
          postalCode: "33180",
          addressCountry: "US",
        },
        geo: { "@type": "GeoCoordinates", latitude: 25.9730993, longitude: -80.1449845 },
        openingHoursSpecification: {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
          opens: "09:00",
          closes: "17:00",
        },
        areaServed: [city, "Aventura", "South Florida"],
      },
      {
        "@type": "MedicalWebPage",
        "@id": `${url}#webpage`,
        url,
        name: c.title,
        description: c.description,
        inLanguage: es ? "es-US" : "en-US",
        about: { "@id": `${SITE}/#clinic` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: ui.home, item: es ? `${SITE}/es` : SITE },
          { "@type": "ListItem", position: 2, name: c.breadcrumb, item: url },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: c.faq.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };

  const Header = es ? SiteHeaderEs : SiteHeader;
  const Footer = es ? SiteFooterEs : SiteFooter;
  const consultHref = es ? "/es#contact" : "/#contact";

  return (
    <>
      <JsonLd data={jsonLd} />
      <main id="main-content" className="min-h-screen bg-[#F8F5F0] text-[#1a1a1a] pb-24 lg:pb-0">
        <Header />

        <section className="bg-[#0B1D36] text-white py-20 px-6 text-center">
          <p className="text-[#C9A66B] font-semibold tracking-widest uppercase text-sm mb-4">{c.eyebrow}</p>
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold leading-tight max-w-4xl mx-auto mb-6">
            {c.h1}
          </h1>
          <p className="text-lg text-white/85 max-w-2xl mx-auto leading-relaxed mb-8">{c.hero}</p>
          <div className="w-full max-w-sm mx-auto flex flex-col gap-3">
            <Link href={consultHref} className="block w-full text-center bg-[#C9A66B] text-[#0B1D36] px-6 py-3 text-sm font-semibold">
              {ui.consult}
            </Link>
            <div className="grid grid-cols-2 gap-3">
              <CallLink lang={lang} className="block text-center border border-white/70 text-white px-6 py-3 text-sm font-semibold" />
              <TextLink lang={lang} className="block text-center border border-white/70 text-white px-6 py-3 text-sm font-semibold" />
            </div>
          </div>
          <p className="mt-6 text-[#C9A66B] font-bold">¡Hablamos Español!</p>
        </section>

        <section className="py-16 px-6">
          <div className="max-w-3xl mx-auto">
            <h2 className={H2}>{c.localHeading}</h2>
            <div className={BODY}>
              {c.local.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 px-6 bg-white" aria-labelledby="directions-heading">
          <div className="max-w-3xl mx-auto">
            <h2 id="directions-heading" className={H2}>{c.directionsHeading}</h2>
            <div className={BODY}>
              <p>{c.directionsIntro}</p>
              <ul className="list-disc pl-6 space-y-2">
                {c.routes.map((r) => (
                  <li key={r.label}>
                    <strong>{r.label}:</strong> {r.text}
                  </li>
                ))}
              </ul>
              <p>{c.landmarks}</p>
            </div>
          </div>
        </section>

        <section className="py-16 px-6" aria-labelledby="arrive-heading">
          <div className="max-w-3xl mx-auto">
            <h2 id="arrive-heading" className={H2}>{c.arriveHeading}</h2>
            <address className="not-italic text-[#444] text-lg leading-relaxed mb-6">
              <strong>Rewired Ketamine</strong>
              <br />
              2820 NE 214th St, Suite 1002
              <br />
              Aventura, FL 33180
              <br />
              {ui.phone}: {CLINIC_PHONE_DISPLAY}
            </address>
            <ul className="list-disc pl-6 space-y-2 text-lg text-[#444] leading-relaxed">
              {c.arrive.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
            <p className="mt-6">
              <Link href={ui.locationHref} className={A}>{ui.locationLink}</Link>
            </p>
          </div>
        </section>

        <section className="py-16 px-6 bg-white" aria-labelledby="services-heading">
          <div className="max-w-3xl mx-auto">
            <h2 id="services-heading" className={H2}>{ui.servicesHeading}</h2>
            <div className="grid gap-6 md:grid-cols-3">
              {ui.services.map((s) => (
                <div key={s.t} className="bg-[#F8F5F0] rounded-xl border border-[#eee] p-6">
                  <h3 className="font-serif text-2xl font-bold text-[#0B1D36] mb-3">{s.t}</h3>
                  <p className="text-[#444] leading-relaxed mb-3">{s.d}</p>
                  <Link href={s.href} className={A}>{s.link}</Link>
                </div>
              ))}
            </div>
            <div className="mt-10 rounded-xl border-l-4 border-[#C9A66B] bg-[#F8F5F0] p-6">
              <h3 className="font-serif text-2xl font-bold text-[#0B1D36] mb-2">{ui.teamHeading}</h3>
              <p className="text-[#444] leading-relaxed mb-2">{ui.team}</p>
              <Link href={ui.teamHref} className={A}>{ui.teamLink}</Link>
            </div>
          </div>
        </section>

        <section className="py-16 px-6" aria-labelledby="faq-heading">
          <div className="max-w-3xl mx-auto">
            <h2 id="faq-heading" className={H2}>{c.faqHeading}</h2>
            <div className="space-y-4">
              {c.faq.map((f) => (
                <details key={f.q} className="group bg-white rounded-xl border border-[#eee] p-5">
                  <summary className="cursor-pointer font-semibold text-[#0B1D36] text-lg">{f.q}</summary>
                  <p className="mt-3 text-[#444] leading-relaxed">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 px-6 bg-white" aria-labelledby="nearby-heading">
          <div className="max-w-3xl mx-auto">
            <h2 id="nearby-heading" className={H2}>{c.nearbyHeading}</h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-lg">
              {others.map((o) => (
                <li key={o.href}>
                  <Link href={o.href} className={A}>{o.label}</Link>
                </li>
              ))}
              {ui.broward && (
                <li><Link href={ui.broward.href} className={A}>{ui.broward.label}</Link></li>
              )}
              {ui.miami && (
                <li><Link href={ui.miami.href} className={A}>{ui.miami.label}</Link></li>
              )}
              <li><Link href={ui.locationHref} className={A}>{es ? "Ubicación y estacionamiento" : "Location and parking"}</Link></li>
            </ul>
            <div className="mt-10 rounded-xl bg-[#F8F5F0] border border-[#eee] p-6">
              <h3 className="font-serif text-2xl font-bold text-[#0B1D36] mb-2">{ui.guideHeading}</h3>
              <p className="text-[#444] leading-relaxed mb-2">{ui.guide}</p>
              <Link href={ui.guideHref} className={A}>{ui.guideLink}</Link>
            </div>
          </div>
        </section>

        <section className="py-16 px-6">
          <div className="max-w-3xl mx-auto">
            <CrisisNote lang={lang} />
            <div className="bg-[#0B1D36] text-white rounded-xl p-8 text-center">
              <h2 className="font-serif text-2xl md:text-3xl font-bold mb-3">{c.ctaHeading}</h2>
              <p className="text-white/85 leading-relaxed mb-6">{c.ctaText}</p>
              <div className="w-full max-w-sm mx-auto flex flex-col gap-3">
                <Link href={consultHref} className="block w-full text-center bg-[#C9A66B] text-[#0B1D36] px-6 py-3 text-sm font-semibold">
                  {ui.consult}
                </Link>
                <div className="grid grid-cols-2 gap-3">
                  <CallLink lang={lang} className="block text-center border border-white/70 text-white px-6 py-3 text-sm font-semibold" />
                  <TextLink lang={lang} className="block text-center border border-white/70 text-white px-6 py-3 text-sm font-semibold" />
                </div>
              </div>
            </div>
            <p className="text-sm text-[#666] leading-relaxed mt-8">{ui.disclaimer}</p>
          </div>
        </section>

        <Footer />
        {es ? <SpanishStickyBar /> : <StickyContactBar />}
      </main>
    </>
  );
}

function SpanishStickyBar() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 lg:hidden border-t border-[#e6e0d6] bg-[#F6F1E8]/90 backdrop-blur-sm">
      <div className="max-w-lg mx-auto px-4 py-3 grid grid-cols-3 gap-2">
        <CallLink lang="es" className="text-center border border-[#0B1D36] text-[#0B1D36] py-3 text-sm font-semibold leading-tight" />
        <TextLink lang="es" className="text-center border border-[#0B1D36] text-[#0B1D36] py-3 text-sm font-semibold leading-tight" />
        <Link href="/es#contact" className="text-center bg-[#C9A66B] text-[#0B1D36] py-3 text-sm font-semibold">
          Consulta Gratuita
        </Link>
      </div>
    </div>
  );
}
