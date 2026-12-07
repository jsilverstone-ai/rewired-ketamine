import Image from "next/image";
import Link from "next/link";
import { CARE_TEAM, GOOGLE_REVIEWS, IV_STARTING_PRICE } from "@/data/trust";

// Plain, hook-free components (no schema, no client state): their HTML is in the initial server render.

/** "Your care team" block for the homepage. Credentials come from src/data/trust.ts (mirrors /providers). */
export function CareTeamBlock({ lang }: { lang: "en" | "es" }) {
  const es = lang === "es";
  return (
    <section className="py-16 px-6 bg-white" aria-labelledby="care-team-heading">
      <div className="max-w-4xl mx-auto text-center">
        <h2 id="care-team-heading" className="font-serif text-3xl md:text-4xl font-bold text-[#0B1D36] mb-3">
          {es ? "Su equipo de atención" : "Your care team"}
        </h2>
        <p className="text-[#555] max-w-2xl mx-auto mb-10 leading-relaxed">
          {es
            ? "Atención médicamente supervisada en nuestra clínica de Aventura, dirigida por profesionales que usted puede conocer antes de empezar."
            : "Medically supervised care at our Aventura clinic, led by clinicians you can meet before you start."}
        </p>
        <ul className="grid sm:grid-cols-2 gap-8 max-w-2xl mx-auto text-left">
          {CARE_TEAM.map((m) => (
            <li key={m.name} className="flex items-center gap-4">
              <Image
                src={m.photo}
                alt={es ? m.altEs : m.altEn}
                width={96}
                height={96}
                sizes="96px"
                className="w-24 h-24 rounded-full object-cover flex-shrink-0"
              />
              <div>
                <p className="font-bold text-[#0B1D36] leading-snug">{m.name}</p>
                <p className="text-sm text-[#C9A66B] font-semibold uppercase tracking-wide mt-1">{es ? m.roleEs : m.roleEn}</p>
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-10">
          <Link href={es ? "/es/providers" : "/providers"} className="text-[#0B1D36] font-semibold underline underline-offset-4 hover:text-[#C9A66B] transition">
            {es ? "Conozca a todo nuestro equipo →" : "Meet our full team →"}
          </Link>
        </p>
      </div>
    </section>
  );
}

/** Starting-price line for the homepage, linking to the cost page. */
export function StartingPriceNote({ lang }: { lang: "en" | "es" }) {
  const es = lang === "es";
  return (
    <section className="py-6 px-6 bg-[#F8F5F0] border-b border-[#eee]" aria-label={es ? "Costo" : "Cost"}>
      <p className="max-w-3xl mx-auto text-center text-[#0B1D36] text-base md:text-lg">
        {es ? (
          <>
            Ketamina IV desde ${IV_STARTING_PRICE} por infusión. Spravato puede estar cubierto por su seguro.{" "}
          </>
        ) : (
          <>
            IV ketamine from ${IV_STARTING_PRICE} per infusion. Spravato may be covered by insurance.{" "}
          </>
        )}
        <Link
          href={es ? "/es/services/ketamine-therapy-cost" : "/services/ketamine-therapy-cost"}
          className="text-[#0B1D36] font-semibold underline underline-offset-4 hover:text-[#C9A66B] transition whitespace-nowrap"
        >
          {es ? "Ver todos los precios →" : "See full pricing →"}
        </Link>
      </p>
    </section>
  );
}

/** Plain-text Google rating line (no AggregateRating/Review schema). */
export function GoogleRatingLine({ lang, className = "" }: { lang: "en" | "es"; className?: string }) {
  const es = lang === "es";
  return (
    <p className={`text-lg font-semibold text-[#0B1D36] ${className}`}>
      <a href={GOOGLE_REVIEWS.url} target="_blank" rel="noopener noreferrer" className="hover:text-[#C9A66B] transition underline underline-offset-4">
        {es
          ? `${GOOGLE_REVIEWS.rating} en Google (${GOOGLE_REVIEWS.count} reseñas)`
          : `${GOOGLE_REVIEWS.rating} on Google (${GOOGLE_REVIEWS.count} reviews)`}
      </a>
    </p>
  );
}
