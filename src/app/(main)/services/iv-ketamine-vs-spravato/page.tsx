import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

export default function IVKetamineVsSpravatoPage() {

  return (
    <main className="min-h-screen bg-[#F8F5F0] text-[#1a1a1a]">
      <SiteHeader />

      <section className="bg-[#0B1D36] text-white py-20 px-6 text-center">
        <p className="text-[#C9A66B] font-semibold tracking-wide mb-3">AVENTURA • SOUTH FLORIDA</p>
        <h1 className="text-3xl md:text-5xl font-bold mb-6">IV Ketamine vs Spravato in Aventura and Miami</h1>
        <p className="text-lg md:text-xl text-white/80 max-w-3xl mx-auto mb-6">
          A short clinical comparison of in-clinic IV ketamine and Spravato (esketamine) at Rewired Ketamine in Aventura. Serving Miami, Fort Lauderdale, and South Florida.
        </p>
        <p className="text-[#C9A66B] font-bold text-lg"><Link href="/es#bienvenida" className="hover:underline">¡Hablamos Español!</Link></p>
      </section>

<section id="main-content" className="py-16 px-6 bg-white">
  <div className="max-w-4xl mx-auto">
    <h2 className="text-3xl font-bold text-[#0B1D36] mb-6">IV Ketamine vs Spravato in Aventura and Miami</h2>
    <p className="text-lg leading-relaxed mb-6">
      Rewired Ketamine offers both IV ketamine and Spravato (esketamine nasal spray) at our Aventura clinic. They are different treatments. This page explains the main differences so you can ask better questions and decide which conversation makes sense for you.
    </p>
    <p className="text-lg leading-relaxed mb-10">
      We do not claim one is better for everyone. The right option depends on your history, goals, insurance, and what kind of support you want during treatment.
    </p>

    <h3 className="text-2xl font-bold text-[#0B1D36] mb-6">Quick comparison</h3>
    <div className="overflow-x-auto mb-10" tabIndex={0} role="region" aria-label="Comparison of IV ketamine and Spravato">
      <table className="w-full border border-gray-200 text-sm">
        <thead className="bg-[#0B1D36] text-white">
          <tr>
            <th className="p-4 text-left"><span className="sr-only">Topic</span></th>
            <th className="p-4 text-left">IV Ketamine</th>
            <th className="p-4 text-left">Spravato (esketamine)</th>
          </tr>
        </thead>
        <tbody>
          <tr className="border-b"><td className="p-4 font-semibold">Route</td><td className="p-4">Intravenous infusion</td><td className="p-4">Nasal spray</td></tr>
          <tr className="border-b"><td className="p-4 font-semibold">Setting</td><td className="p-4">Private treatment room at our Aventura clinic</td><td className="p-4">Private treatment room at our Aventura clinic</td></tr>
          <tr className="border-b"><td className="p-4 font-semibold">Monitoring</td><td className="p-4">Continuous monitoring during the session</td><td className="p-4">At least 2 hours of monitoring under REMS; do not drive until the next day after a restful sleep</td></tr>
          <tr className="border-b"><td className="p-4 font-semibold">Insurance</td><td className="p-4">Typically cash-pay</td><td className="p-4">Often covered by insurance for treatment-resistant depression (prior authorization usually required)</td></tr>
          <tr className="border-b"><td className="p-4 font-semibold">Guidance</td><td className="p-4">Fully guided sessions available</td><td className="p-4">Administered under observation per REMS</td></tr>
          <tr><td className="p-4 font-semibold">Typical use</td><td className="p-4">Treatment-resistant depression, anxiety, PTSD, chronic pain, and related concerns</td><td className="p-4">FDA-approved for treatment-resistant depression in adults (alone or with an oral antidepressant), and for MDD with acute suicidal ideation or behavior (with an oral antidepressant)</td></tr>
        </tbody>
      </table>
    </div>

    <h3 className="text-2xl font-bold text-[#0B1D36] mb-4">How IV ketamine works at Rewired</h3>
    <p className="leading-relaxed mb-6">
      IV ketamine is given as a controlled infusion in a private room. A clinical team member stays with you. Monitoring is continuous. Sessions are typically about an hour, with time afterward to settle before you leave with a driver.
    </p>
    <p className="leading-relaxed mb-6">
      Fully guided sessions are available. Pricing for mental-health IV starts at $440 per session and $2,300 for a six-session series. Guided options are listed separately so you can see the full cost. See the <Link href="/services/ketamine-therapy-cost" className="text-[#C9A66B] font-semibold hover:underline">cost page</Link> for details.
    </p>

    <h3 className="text-2xl font-bold text-[#0B1D36] mb-4">How Spravato works at Rewired</h3>
    <p className="leading-relaxed mb-6">
      Spravato is an FDA-approved nasal spray (esketamine). Since January 17, 2025, it is approved for treatment-resistant depression in adults either on its own or with an oral antidepressant. For depressive symptoms in major depressive disorder with acute suicidal ideation or behavior, it is still used with an oral antidepressant. It is given in the office under observation. Rewired Ketamine is a REMS-certified clinic, which means we follow the required monitoring and reporting rules.
    </p>
    <p className="leading-relaxed mb-6">
      Most patients who qualify for Spravato use insurance. Prior authorization is usually required. After each dose, patients stay for at least two hours of monitoring and should not drive until the next day after a restful sleep.
    </p>

    <h3 className="text-2xl font-bold text-[#0B1D36] mb-4">Who each option may fit</h3>
    <p className="font-semibold mb-2">IV ketamine may be a better conversation if you:</p>
    <ul className="list-disc pl-6 mb-6 space-y-1">
      <li>Want a fully guided in-clinic experience</li>
      <li>Are looking at conditions beyond treatment-resistant depression (anxiety, PTSD, chronic pain, etc.)</li>
      <li>Prefer a cash-pay option with clear package pricing</li>
      <li>Want the option of longer or more supported sessions</li>
    </ul>
    <p className="font-semibold mb-2">Spravato may be a better conversation if you:</p>
    <ul className="list-disc pl-6 mb-6 space-y-1">
      <li>Have a diagnosis of treatment-resistant depression</li>
      <li>Want to use insurance</li>
      <li>Are comfortable with a nasal spray under REMS observation</li>
      <li>Prefer the structure of an FDA-approved product</li>
    </ul>
    <p className="mb-10">Many people start by asking about one and end up discussing both. That is normal.</p>

    <h3 className="text-2xl font-bold text-[#0B1D36] mb-4">What to ask when comparing clinics in Aventura</h3>
    <ul className="list-disc pl-6 mb-10 space-y-1">
      <li>Who stays with you during the session?</li>
      <li>What monitoring is used?</li>
      <li>Is the session fully guided?</li>
      <li>What happens after the infusion or Spravato dose?</li>
      <li>Is integration included or separate?</li>
      <li>What is the full cost of a typical course (IV) or the insurance process (Spravato)?</li>
      <li>If Spravato is discussed, is the clinic REMS-certified and will they handle prior authorization?</li>
    </ul>

    <div className="text-center">
      <Link href="/#contact" className="inline-block bg-[#C9A66B] text-[#0B1D36] font-bold px-8 py-4 rounded hover:bg-[#0B1D36] hover:text-white transition">
        Book a Free Consultation
      </Link>
      <p className="mt-4 text-sm">Or <a href="tel:+13056766070" data-contact="phone" className="font-semibold hover:text-[#C9A66B] transition">call</a> or <a href="sms:+13056766070" data-contact="sms" className="font-semibold hover:text-[#C9A66B] transition">text</a> (305) 676-6070</p>
    </div>
  </div>
</section>

      <SiteFooter />
    </main>
  );
}