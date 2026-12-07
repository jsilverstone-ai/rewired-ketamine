// Clinical reviewer shown on the YMYL tool, HSA/FSA and insurer pages.
// Name and credentials come from the providers page (src/app/(main)/providers).
// Update LAST_REVIEWED whenever the reviewer signs off on a change.
export const MEDICAL_REVIEWER = {
  name: "Kelsey Vivatson, PMHNP-BC, APRN",
  roleEn: "Clinical Director, Rewired Ketamine",
  roleEs: "Directora Clínica, Rewired Ketamine",
  providersHrefEn: "/providers",
  providersHrefEs: "/es/providers",
};

export const LAST_REVIEWED = "2026-11-25";
export const LAST_REVIEWED_LABEL_EN = "November 25, 2026";
export const LAST_REVIEWED_LABEL_ES = "25 de noviembre de 2026";

export const SITE = "https://www.rewiredketamine.com";

export const CLINIC_REF = { "@id": `${SITE}/#clinic` };

export const REVIEWER_JSONLD = {
  "@type": "Person",
  name: "Kelsey Vivatson",
  jobTitle: "Psychiatric Mental Health Nurse Practitioner (PMHNP-BC, APRN)",
  url: `${SITE}/providers`,
};

export type Source = { label: string; href: string; site: string };

// ---------------------------------------------------------------------------
// Trust signals (seo/trust-signals).
// Credentials below are copied word-for-word from the providers page
// (src/app/(main)/providers/page.tsx and its /es twin). Do not upgrade them here;
// change the providers page first, then mirror it.
// ---------------------------------------------------------------------------

/** Byline shown on treatment pages and blog posts (site header strip). Wording is "Reviewed by" / "Revisado por", not "Medically reviewed by". */
export const MEDICAL_DIRECTOR = {
  name: "Jacob Silverstone, DPM",
  roleEn: "Medical Director",
  roleEs: "Director Médico",
};

/**
 * "Last reviewed" date for the Medical Director byline on treatment pages and blog posts.
 * Update this one ISO date (YYYY-MM-DD) whenever the Medical Director re-reviews the content.
 */
export const MEDICAL_DIRECTOR_LAST_REVIEWED = "2026-12-07";

const MONTHS_EN = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const MONTHS_ES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];

/** Formats an ISO date (YYYY-MM-DD) without any timezone shift. */
export function formatReviewDate(iso: string, lang: "en" | "es"): string {
  const [y, m, d] = iso.split("-").map(Number);
  return lang === "es" ? `${d} de ${MONTHS_ES[m - 1]} de ${y}` : `${MONTHS_EN[m - 1]} ${d}, ${y}`;
}

/**
 * Which pages get the Medical Director byline: individual treatment pages and individual English
 * blog posts. Index pages are skipped. Spanish blog posts already carry their own reviewer byline
 * (BlogPostEs), so they are skipped too.
 */
export function showsMedicalDirectorByline(pathname: string | null): boolean {
  if (!pathname) return false;
  const p = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  return /^(\/es)?\/treatments\/[^/]+$/.test(p) || /^\/content\/blog\/[^/]+$/.test(p);
}
