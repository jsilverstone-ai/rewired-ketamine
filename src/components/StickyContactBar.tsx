import Link from "next/link";
import { CallLink, TextLink } from "@/components/ClinicContact";

/**
 * Mobile-only sticky Call / Text / Free Consultation bar (English).
 * Same look as the bar on the homepage; use on pages that do not already have one.
 * Pages that include it should add bottom padding on small screens so content clears the bar. Use `pb-60 lg:pb-0` when Dr. Agon is also on the page (bar + launcher clearance); `pb-24 lg:pb-0` is enough for the bar alone.
 */
export default function StickyContactBar() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 lg:hidden border-t border-[#e6e0d6] bg-[#F6F1E8]/90 backdrop-blur-sm">
      <div className="max-w-lg mx-auto px-4 py-3 grid grid-cols-3 gap-2">
        <CallLink className="text-center border border-[#0B1D36] text-[#0B1D36] py-3 text-sm font-semibold" />
        <TextLink className="text-center border border-[#0B1D36] text-[#0B1D36] py-3 text-sm font-semibold" />
        <Link
          href="/#contact"
          className="text-center bg-[#C9A66B] text-[#0B1D36] py-3 text-sm font-semibold"
        >
          Free Consultation
        </Link>
      </div>
    </div>
  );
}
