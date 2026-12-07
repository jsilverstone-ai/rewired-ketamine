/**
 * Optional "How did you hear about us?" dropdown for the consultation forms
 * (English homepage and /es). The forms post to Formspree, which includes every
 * named field in the submission email, so staff see the answer as
 * "how_did_you_hear: <option>".
 *
 * Option values are English on both languages so staff read one consistent list;
 * only the visible labels are translated (Spanish uses usted).
 * Not required, no default value, no tracking.
 */
const OPTIONS: { value: string; en: string; es: string }[] = [
  { value: "Google search", en: "Google search", es: "Búsqueda en Google" },
  { value: "Google Maps", en: "Google Maps", es: "Google Maps" },
  { value: "Instagram", en: "Instagram", es: "Instagram" },
  { value: "Facebook", en: "Facebook", es: "Facebook" },
  { value: "Referral from a provider", en: "Referral from a provider", es: "Recomendación de un proveedor" },
  { value: "Friend or family", en: "Friend or family", es: "Un amigo o familiar" },
  { value: "Online ad", en: "Online ad", es: "Anuncio en línea" },
  { value: "Other", en: "Other", es: "Otro" },
];

export default function HeardAboutUsField({ lang = "en" }: { lang?: "en" | "es" }) {
  const es = lang === "es";
  const id = "how_did_you_hear";
  return (
    <div className="mb-6">
      <label htmlFor={id} className="block text-sm font-medium text-[#0B1D36] mb-1.5">
        {es ? "¿Cómo se enteró de nosotros? (opcional)" : "How did you hear about us? (optional)"}
      </label>
      <select
        id={id}
        name="how_did_you_hear"
        defaultValue=""
        className="w-full px-4 py-3 rounded-lg border border-gray-300 bg-white focus:outline-none focus:ring-2 focus:ring-[#C9A66B] focus:border-transparent"
      >
        <option value="">{es ? "Seleccione una opción" : "Select an option"}</option>
        {OPTIONS.map((o) => (
          <option key={o.value} value={o.value}>
            {es ? o.es : o.en}
          </option>
        ))}
      </select>
    </div>
  );
}
