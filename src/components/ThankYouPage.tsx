import Link from "next/link";
import { CrisisNote } from "@/components/RelatedQuestions";
import SiteFooter from "@/components/SiteFooter";
import SiteFooterEs from "@/components/es/SiteFooterEs";
import SiteHeader from "@/components/SiteHeader";
import SiteHeaderEs from "@/components/es/SiteHeaderEs";
import {
  CallLink,
  TextLink,
  CLINIC_PHONE_DISPLAY,
} from "@/components/ClinicContact";

const btn =
  "inline-block min-w-[10rem] text-center border border-[#0B1D36] text-[#0B1D36] px-8 py-3 text-sm font-semibold hover:bg-[#0B1D36] hover:text-white transition";

export default function ThankYouPage({ lang }: { lang: "en" | "es" }) {
  const es = lang === "es";
  return (
    <main id="main-content" className="min-h-screen bg-[#F8F5F0] text-[#1a1a1a]">
      {es ? <SiteHeaderEs /> : <SiteHeader />}

      <section className="py-24 px-6">
        <div className="max-w-2xl mx-auto text-center">
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-[#0B1D36] mb-6">
            {es ? "Gracias" : "Thank you"}
          </h1>
          <p className="text-lg text-[#444] leading-relaxed mb-4">
            {es ? "Recibimos su mensaje." : "We received your message."}
          </p>
          <p className="text-lg text-[#444] leading-relaxed mb-10">
            {es
              ? "Le responderemos en un plazo de un día hábil."
              : "We'll get back to you within one business day."}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-4">
            <CallLink lang={lang} className={btn} />
            <TextLink lang={lang} className={btn} />
          </div>
          <p className="text-sm text-[#555] mb-12">{CLINIC_PHONE_DISPLAY}</p>

          <CrisisNote lang={lang} />

          <p className="mt-10">
            <Link
              href={es ? "/es" : "/"}
              className="font-semibold text-[#0B1D36] underline hover:text-[#C9A66B] transition"
            >
              {es ? "Volver al inicio" : "Back to the homepage"}
            </Link>
          </p>
        </div>
      </section>

      {es ? <SiteFooterEs /> : <SiteFooter />}
    </main>
  );
}
