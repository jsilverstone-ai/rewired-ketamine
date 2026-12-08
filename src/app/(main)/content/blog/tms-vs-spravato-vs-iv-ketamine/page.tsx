import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  "headline": "TMS vs Spravato vs IV Ketamine: An Honest Comparison",
  "description": "How TMS, Spravato, and IV ketamine differ in visits, FDA status, insurance, and side effects. Rewired Ketamine does not offer TMS.",
  "mainEntityOfPage": "https://www.rewiredketamine.com/content/blog/tms-vs-spravato-vs-iv-ketamine",
  "url": "https://www.rewiredketamine.com/content/blog/tms-vs-spravato-vs-iv-ketamine",
  "datePublished": "2026-11-30",
  "dateModified": "2026-11-30",
  "inLanguage": "en-US",
  "author": { "@type": "Person", "name": "Dr. Jacob Silverstone", "url": "https://www.rewiredketamine.com/providers" },
  "publisher": {
    "@type": "MedicalClinic",
    "name": "Rewired Ketamine",
    "url": "https://www.rewiredketamine.com",
    "logo": { "@type": "ImageObject", "url": "https://www.rewiredketamine.com/logo.png" }
  },
  "image": "https://www.rewiredketamine.com/opengraph-image.png"
};

const A = "text-[#C9A66B] font-semibold hover:underline";

export default function Page() {
  return (
    <main className="min-h-screen bg-[#F8F5F0] text-[#1a1a1a]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <SiteHeader />

      <section id="main-content" className="bg-[#0B1D36] text-white py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-[#C9A66B] font-semibold tracking-widest uppercase text-sm mb-4">Aventura • South Florida</p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">TMS vs Spravato vs IV Ketamine: An Honest Comparison</h1>
          <p className="text-xl text-white/85 max-w-2xl mx-auto mb-8">
            Three different options people consider after usual antidepressants have not been enough. We offer two of them. We do not offer TMS.
          </p>
          <p className="text-[#C9A66B] font-bold text-lg md:text-xl"><Link href="/es/content/blog/tms-vs-spravato-vs-iv-ketamine" className="hover:underline">¡Hablamos Español!</Link></p>
        </div>
      </section>

      <section className="py-20 px-6">
        <div className="max-w-3xl mx-auto">
          <div className="text-[#444] space-y-5 text-lg leading-relaxed">
            <p>
              If you have been living with <Link href="/treatments/depression" className={A}>depression</Link> that has not improved enough with medication or therapy, you may be looking at three names at once: TMS, Spravato, and IV ketamine. They are not interchangeable. They work in different ways, ask different things of your week, and are covered differently by insurance.
            </p>
            <p>
              Rewired Ketamine, a locally owned clinic in Aventura, offers in-clinic <Link href="/services/spravato" className={A}>Spravato (esketamine)</Link> and IV ketamine. We do not offer TMS. That is worth saying up front, so this comparison is not a sales pitch for a service we happen to sell.
            </p>
          </div>

          <h2 className="text-2xl md:text-3xl font-bold text-[#0B1D36] mt-14 mb-5">The three options, in plain language</h2>
          <div className="text-[#444] space-y-5 text-lg leading-relaxed">
            <p>
              <strong>TMS</strong> (transcranial magnetic stimulation) uses magnetic pulses on the scalp to stimulate areas of the brain involved in mood. It does not involve ketamine. Sessions are usually brief, repeated many times over several weeks, and you can typically drive yourself afterward. Devices have been cleared or approved by the FDA for certain depression indications. We do not provide TMS and would refer you to a clinic that does if that is the better fit.
            </p>
            <p>
              <strong>Spravato</strong> is esketamine, a nasal spray that is FDA-approved for treatment-resistant depression in adults, used on its own or with an oral antidepressant. It is given in a certified clinic, and you are observed for at least two hours. You cannot drive yourself home. We bill Spravato in-network with UnitedHealthcare, Cigna, and Aetna. Prior authorization is usually required, and your copay, coinsurance, and deductible are set by your plan. Coverage is not guaranteed.
            </p>
            <p>
              <strong>IV ketamine</strong> is ketamine given as an infusion in the clinic. It is not FDA-approved for depression, so this use is off-label. It may help some people with treatment-resistant depression, and it does not help everyone. At our clinic it is cash-pay. You will need a driver after each visit. For a closer look at how it compares with Spravato, see our <Link href="/services/iv-ketamine-vs-spravato" className={A}>IV ketamine vs Spravato page</Link>.
            </p>
          </div>

          <h2 className="text-2xl md:text-3xl font-bold text-[#0B1D36] mt-14 mb-5">Side by side</h2>
          <div className="overflow-x-auto mb-6" tabIndex={0} role="region" aria-label="TMS, Spravato and IV ketamine side by side">
            <table className="w-full text-left border border-[#eee] text-sm md:text-base">
              <thead className="bg-[#F8F5F0] text-[#0B1D36]">
                <tr>
                  <th className="p-2 md:p-3"><span className="sr-only">Topic</span></th>
                  <th className="p-2 md:p-3">TMS</th>
                  <th className="p-2 md:p-3">Spravato</th>
                  <th className="p-2 md:p-3">IV ketamine</th>
                </tr>
              </thead>
              <tbody className="text-[#444]">
                <tr className="border-t border-[#eee]">
                  <td className="p-2 md:p-3 font-semibold">What it is</td>
                  <td className="p-2 md:p-3">Magnetic stimulation of the brain, no medication</td>
                  <td className="p-2 md:p-3">Esketamine nasal spray, given in clinic</td>
                  <td className="p-2 md:p-3">Ketamine infusion, given in clinic</td>
                </tr>
                <tr className="border-t border-[#eee]">
                  <td className="p-2 md:p-3 font-semibold">FDA status for depression</td>
                  <td className="p-2 md:p-3">Devices cleared or approved for certain indications</td>
                  <td className="p-2 md:p-3">FDA-approved for treatment-resistant depression in adults</td>
                  <td className="p-2 md:p-3">Off-label for depression</td>
                </tr>
                <tr className="border-t border-[#eee]">
                  <td className="p-2 md:p-3 font-semibold">Typical visit</td>
                  <td className="p-2 md:p-3">Brief sessions, often five days a week at first</td>
                  <td className="p-2 md:p-3">Dosing plus at least two hours of observation</td>
                  <td className="p-2 md:p-3">An infusion, with monitoring before you leave</td>
                </tr>
                <tr className="border-t border-[#eee]">
                  <td className="p-2 md:p-3 font-semibold">Can you drive yourself?</td>
                  <td className="p-2 md:p-3">Usually yes</td>
                  <td className="p-2 md:p-3">No</td>
                  <td className="p-2 md:p-3">No</td>
                </tr>
                <tr className="border-t border-[#eee]">
                  <td className="p-2 md:p-3 font-semibold">Insurance, in general</td>
                  <td className="p-2 md:p-3">Often covered when criteria are met; it depends on the plan</td>
                  <td className="p-2 md:p-3">Often covered with prior authorization; we bill UHC, Cigna, and Aetna in-network</td>
                  <td className="p-2 md:p-3">Usually not covered; cash-pay at our clinic, with a superbill</td>
                </tr>
                <tr className="border-t border-[#eee]">
                  <td className="p-2 md:p-3 font-semibold">Offered at Rewired?</td>
                  <td className="p-2 md:p-3">No</td>
                  <td className="p-2 md:p-3">Yes</td>
                  <td className="p-2 md:p-3">Yes</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-[#444] text-lg leading-relaxed mb-6">
            Common short-term effects of Spravato and ketamine can include dissociation, dizziness, nausea, sleepiness, and a temporary rise in blood pressure. TMS can cause scalp discomfort or headache, and, rarely, a seizure. None of these treatments is a cure, and none helps every person.
          </p>

          <h2 className="text-2xl md:text-3xl font-bold text-[#0B1D36] mt-14 mb-5">How to think about choosing</h2>
          <div className="text-[#444] space-y-5 text-lg leading-relaxed">
            <p>
              The better option depends on your diagnosis, what you have already tried, whether you can come in several times a week, whether you have a driver, and what your insurance will actually pay. A clinician who knows your history should help you weigh that — including a TMS clinic, if that is the direction that fits.
            </p>
            <p>
              If Spravato is on the table, start with our <Link href="/services/spravato" className={A}>Spravato page</Link> and the <Link href="/services/ketamine-insurance" className={A}>insurance guide</Link>, which explain prior authorization and what your plan may still leave you paying. If you are comparing only the two treatments we offer, the <Link href="/services/iv-ketamine-vs-spravato" className={A}>IV ketamine vs Spravato</Link> page goes deeper.
            </p>
            <p>
              Our <Link href="/location" className={A}>Aventura office</Link> serves people from Miami and the rest of Miami-Dade. The <Link href="/" className={A}>homepage</Link> is the best place to see how to get started.
            </p>
          </div>

          <p className="text-sm text-[#666] mt-12 leading-relaxed">
            This article is for general education and is not medical advice. Ketamine, Spravato, and TMS are not right for everyone. A medical evaluation decides whether any of them is appropriate for you. If you are in crisis, call or text 988 (Suicide &amp; Crisis Lifeline) or call 911.
          </p>
        </div>
      </section>

      <section className="py-20 px-6 bg-[#0B1D36] text-white">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Have questions about which option fits?</h2>
          <p className="text-xl text-white/80 mb-10">Get in touch with our locally owned Aventura clinic. We will be honest about what we offer — and what we do not. ¡Hablamos Español!</p>
          <Link href="/#contact" className="inline-block bg-[#C9A66B] text-[#0B1D36] font-bold px-10 py-4 rounded-full text-lg hover:bg-white transition">Book a Consultation</Link>
          <p className="text-white/70 mt-6">Call <a href="tel:+13056766070" data-contact="phone" className="underline hover:text-[#C9A66B]">(305) 676-6070</a> or text <a href="sms:+13056766070" data-contact="sms" className="underline hover:text-[#C9A66B]">(305) 676-6070</a> · Aventura, FL</p>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
