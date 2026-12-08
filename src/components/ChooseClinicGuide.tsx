import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import SiteHeaderEs from "@/components/es/SiteHeaderEs";
import SiteFooterEs from "@/components/es/SiteFooterEs";
import StickyContactBar from "@/components/StickyContactBar";
import { CrisisNote } from "@/components/RelatedQuestions";
import { CallLink, TextLink } from "@/components/ClinicContact";
import { JsonLd } from "@/components/JsonLd";
import { SITE } from "@/data/medical-review";
import { GUIDE_SLUG } from "@/data/area-pages";
import { GUIDE_EN, GUIDE_ES } from "@/data/choose-clinic-guide";

type Lang = "en" | "es";

const A = "text-[#C9A66B] font-semibold hover:underline";

const EN_URL = `${SITE}/${GUIDE_SLUG}`;
const ES_URL = `${SITE}/es/${GUIDE_SLUG}`;

const OG = {
  en: { url: `${SITE}/og/og-home.png`, width: 1200, height: 630, alt: "Rewired Ketamine — ketamine therapy in Aventura, Florida" },
  es: { url: `${SITE}/og/og-home-es.png`, width: 1200, height: 630, alt: "Rewired Ketamine — terapia de ketamina en Aventura, Florida" },
};

export function guideMetadata(lang: Lang): Metadata {
  const c = lang === "es" ? GUIDE_ES : GUIDE_EN;
  const url = lang === "es" ? ES_URL : EN_URL;
  return {
    title: { absolute: `${c.title} | Rewired Ketamine` },
    description: c.description,
    openGraph: {
      title: c.title,
      description: c.description,
      url,
      siteName: "Rewired Ketamine",
      locale: lang === "es" ? "es_ES" : "en_US",
      type: "article",
      images: [OG[lang]],
    },
    twitter: { card: "summary_large_image", title: c.title, description: c.description, images: [OG[lang].url] },
    alternates: {
      canonical: url,
      languages: { en: EN_URL, es: ES_URL, "x-default": EN_URL },
    },
  };
}

export default function ChooseClinicGuide({ lang }: { lang: Lang }) {
  const es = lang === "es";
  const c = es ? GUIDE_ES : GUIDE_EN;
  const url = es ? ES_URL : EN_URL;
  const Header = es ? SiteHeaderEs : SiteHeader;
  const Footer = es ? SiteFooterEs : SiteFooter;
  const consultHref = es ? "/es#contact" : "/#contact";

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${url}#article`,
        url,
        headline: c.h1,
        description: c.description,
        inLanguage: es ? "es-US" : "en-US",
        publisher: { "@id": `${SITE}/#clinic` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: es ? "Inicio" : "Home", item: es ? `${SITE}/es` : SITE },
          { "@type": "ListItem", position: 2, name: c.title, item: url },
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

  return (
    <>
      <JsonLd data={jsonLd} />
      <main id="main-content" className="min-h-screen bg-[#F8F5F0] text-[#1a1a1a] pb-24 lg:pb-0">
        <Header />

        <section className="bg-[#0B1D36] text-white py-20 px-6 text-center">
          <p className="text-[#C9A66B] font-semibold tracking-widest uppercase text-sm mb-4">{c.eyebrow}</p>
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold leading-tight max-w-4xl mx-auto mb-6">{c.h1}</h1>
          <p className="text-lg text-white/85 max-w-2xl mx-auto leading-relaxed">{c.hero}</p>
        </section>

        <section className="py-14 px-6">
          <div className="max-w-3xl mx-auto text-[#444] text-lg leading-relaxed space-y-5">
            {c.intro.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <nav aria-label={c.checklistHeading} className="bg-white rounded-xl border border-[#eee] p-6">
              <p className="font-semibold text-[#0B1D36] mb-3">{c.checklistHeading}</p>
              <ol className="space-y-2">
                {c.sections.map((s) => (
                  <li key={s.id}>
                    <a href={`#${s.id}`} className={A}>{s.heading}</a>
                  </li>
                ))}
              </ol>
            </nav>
          </div>
        </section>

        {c.sections.map((s, idx) => (
          <section
            key={s.id}
            id={s.id}
            className={`py-12 px-6 scroll-mt-24 ${idx % 2 === 0 ? "bg-white" : ""}`}
            aria-labelledby={`${s.id}-heading`}
          >
            <div className="max-w-3xl mx-auto">
              <h2 id={`${s.id}-heading`} className="font-serif text-3xl font-bold text-[#0B1D36] mb-6">{s.heading}</h2>
              {s.items.map((item) => (
                <div key={item.t} className="space-y-4">
                  <p className="text-xl font-semibold text-[#0B1D36]">{item.t}</p>
                  <p className="text-[#444] text-lg leading-relaxed">{item.d}</p>
                  <div className="rounded-xl border-l-4 border-[#C9A66B] bg-[#F8F5F0] p-5">
                    <p className="font-semibold text-[#0B1D36] mb-2">{c.askLabel}</p>
                    <ul className="list-disc pl-5 space-y-1 text-[#444] leading-relaxed">
                      {item.ask.map((q) => (
                        <li key={q}>{q}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}

        <section className="py-14 px-6" aria-labelledby="redflags-heading">
          <div className="max-w-3xl mx-auto">
            <h2 id="redflags-heading" className="font-serif text-3xl font-bold text-[#0B1D36] mb-6">{c.redFlagsHeading}</h2>
            <ul className="list-disc pl-6 space-y-2 text-lg text-[#444] leading-relaxed">
              {c.redFlags.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="py-14 px-6 bg-white" aria-labelledby="us-heading">
          <div className="max-w-3xl mx-auto">
            <h2 id="us-heading" className="font-serif text-3xl font-bold text-[#0B1D36] mb-6">{c.usHeading}</h2>
            <div className="text-[#444] text-lg leading-relaxed space-y-4">
              {c.us.map((p) => (
                <p key={p}>{p}</p>
              ))}
              <p>
                <Link href={es ? "/es/providers" : "/providers"} className={A}>
                  {es ? "Conozca a nuestro equipo →" : "Meet our providers →"}
                </Link>
                {" · "}
                <Link href={es ? "/es/services/ketamine-therapy-cost" : "/services/ketamine-therapy-cost"} className={A}>
                  {es ? "Costos →" : "Cost overview →"}
                </Link>
                {" · "}
                <Link href={es ? "/es/services/ketamine-insurance" : "/services/ketamine-insurance"} className={A}>
                  {es ? "Seguros →" : "Insurance →"}
                </Link>
              </p>
            </div>
          </div>
        </section>

        <section className="py-14 px-6" aria-labelledby="guide-faq-heading">
          <div className="max-w-3xl mx-auto">
            <h2 id="guide-faq-heading" className="font-serif text-3xl font-bold text-[#0B1D36] mb-6">{c.faqHeading}</h2>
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

        <section className="py-14 px-6 bg-white">
          <div className="max-w-3xl mx-auto">
            <CrisisNote lang={lang} />
            <div className="bg-[#0B1D36] text-white rounded-xl p-8 text-center">
              <h2 className="font-serif text-2xl md:text-3xl font-bold mb-3">{c.ctaHeading}</h2>
              <p className="text-white/85 leading-relaxed mb-6">{c.ctaText}</p>
              <div className="w-full max-w-sm mx-auto flex flex-col gap-3">
                <Link href={consultHref} className="block w-full text-center bg-[#C9A66B] text-[#0B1D36] px-6 py-3 text-sm font-semibold">
                  {c.consult}
                </Link>
                <div className="grid grid-cols-2 gap-3">
                  <CallLink lang={lang} className="block text-center border border-white/70 text-white px-6 py-3 text-sm font-semibold" />
                  <TextLink lang={lang} className="block text-center border border-white/70 text-white px-6 py-3 text-sm font-semibold" />
                </div>
              </div>
            </div>
            <p className="text-sm text-[#666] leading-relaxed mt-8">{c.disclaimer}</p>
          </div>
        </section>

        <Footer />
        {es ? (
          <div className="fixed bottom-0 left-0 right-0 z-50 lg:hidden border-t border-[#e6e0d6] bg-[#F6F1E8]/90 backdrop-blur-sm">
            <div className="max-w-lg mx-auto px-4 py-3 grid grid-cols-3 gap-2">
              <CallLink lang="es" className="text-center border border-[#0B1D36] text-[#0B1D36] py-3 text-sm font-semibold leading-tight" />
              <TextLink lang="es" className="text-center border border-[#0B1D36] text-[#0B1D36] py-3 text-sm font-semibold leading-tight" />
              <Link href="/es#contact" className="text-center bg-[#C9A66B] text-[#0B1D36] py-3 text-sm font-semibold">
                Consulta Gratuita
              </Link>
            </div>
          </div>
        ) : (
          <StickyContactBar />
        )}
      </main>
    </>
  );
}
