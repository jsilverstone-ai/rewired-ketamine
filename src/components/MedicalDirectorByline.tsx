"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  MEDICAL_DIRECTOR,
  MEDICAL_DIRECTOR_LAST_REVIEWED,
  formatReviewDate,
  showsMedicalDirectorByline,
} from "@/data/medical-review";

/**
 * "Medically reviewed by ..." strip rendered by the shared site headers (SiteHeader / SiteHeaderEs)
 * on treatment pages and blog posts only. Name, role and date come from src/data/medical-review.ts.
 */
export default function MedicalDirectorByline({ lang }: { lang: "en" | "es" }) {
  const pathname = usePathname();
  if (!showsMedicalDirectorByline(pathname)) return null;
  const es = lang === "es";
  return (
    <div className="bg-[#F8F5F0] border-b border-[#e6dfd2]">
      <p className="max-w-5xl mx-auto px-6 py-2 text-xs sm:text-sm text-[#444] text-center">
        {es ? "Revisado médicamente por " : "Medically reviewed by "}
        <Link href={es ? "/es/providers" : "/providers"} className="font-semibold text-[#0B1D36] hover:text-[#C9A66B]">
          {MEDICAL_DIRECTOR.name}
        </Link>
        {", "}
        {es ? MEDICAL_DIRECTOR.roleEs : MEDICAL_DIRECTOR.roleEn}
        <span className="mx-2 text-[#C9A66B]" aria-hidden="true">•</span>
        <span className="whitespace-nowrap">
          {es ? "Última revisión: " : "Last reviewed: "}
          <time dateTime={MEDICAL_DIRECTOR_LAST_REVIEWED}>{formatReviewDate(MEDICAL_DIRECTOR_LAST_REVIEWED, lang)}</time>
        </span>
      </p>
    </div>
  );
}
