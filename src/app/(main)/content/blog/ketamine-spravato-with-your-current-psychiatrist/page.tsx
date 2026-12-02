import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  "headline": "Starting Ketamine or Spravato Without Leaving Your Psychiatrist or Therapist",
  "description": "Ketamine or Spravato care is meant to complement the clinicians you already see, not replace them. What coordination looks like, and what to ask before you start.",
  "mainEntityOfPage": "https://www.rewiredketamine.com/content/blog/ketamine-spravato-with-your-current-psychiatrist",
  "url": "https://www.rewiredketamine.com/content/blog/ketamine-spravato-with-your-current-psychiatrist",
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
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">Starting Ketamine or Spravato Without Leaving Your Psychiatrist or Therapist</h1>
          <p className="text-xl text-white/85 max-w-2xl mx-auto mb-8">
            Care here is meant to sit alongside the clinicians you already trust, not take their place.
          </p>
          <p className="text-[#C9A66B] font-bold text-lg md:text-xl"><Link href="/es/content/blog/ketamine-spravato-with-your-current-psychiatrist" className="hover:underline">¡Hablamos Español!</Link></p>
        </div>
      </section>

      <section className="py-20 px-6">
        <div className="max-w-3xl mx-auto">
          <div className="text-[#444] space-y-5 text-lg leading-relaxed">
            <p>
              Many people who consider <Link href="/services/spravato" className={A}>Spravato</Link> or IV ketamine already have a psychiatrist, a therapist, or both. That relationship does not have to end for this treatment to begin. At Rewired Ketamine, care is meant to complement the clinicians you already see, not replace them.
            </p>
            <p>
              We are not looking to take over your ongoing psychiatric or therapy care. If a clinician referred you, they remain your clinician. If you found us on your own, you can keep the team you already have.
            </p>
          </div>

          <h2 className="text-2xl md:text-3xl font-bold text-[#0B1D36] mt-14 mb-5">How coordination usually works</h2>
          <div className="text-[#444] space-y-5 text-lg leading-relaxed">
            <p>
              With your permission, we coordinate with your existing care team and keep them updated on your plan and your progress. That typically means a records request or a brief summary, and a way for your psychiatrist or therapist to reach us if a medication or safety question comes up.
            </p>
            <p>
              Coordination only happens if you agree to it. You decide what is shared, and with whom. If you do not already have a therapist and want one, we also offer <Link href="/services/talk-therapy" className={A}>talk therapy</Link> and can help you find a specialist. That is an option, not a requirement to switch.
            </p>
          </div>

          <h2 className="text-2xl md:text-3xl font-bold text-[#0B1D36] mt-14 mb-5">What to ask your current psychiatrist or therapist</h2>
          <div className="text-[#444] space-y-5 text-lg leading-relaxed">
            <p>A short conversation before you start can prevent confusion later. Useful questions include:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Do you support me adding ketamine or Spravato to my current plan?</li>
              <li>Are there medications I take that you want the clinic to know about?</li>
              <li>Should I change or stop any medication before a session? (Do not stop a medication on your own.)</li>
              <li>What would you like to hear back after the first visits?</li>
              <li>Who should I call first if my mood or sleep changes between sessions?</li>
            </ul>
          </div>

          <h2 className="text-2xl md:text-3xl font-bold text-[#0B1D36] mt-14 mb-5">Medications and insurance</h2>
          <div className="text-[#444] space-y-5 text-lg leading-relaxed">
            <p>
              Many people continue their current antidepressant while receiving IV ketamine. For Spravato, the FDA allows it to be used on its own or with an oral antidepressant for treatment-resistant depression in adults. That decision is made with your clinician, based on your history.
            </p>
            <p>
              If you are using insurance for Spravato, we bill in-network with UnitedHealthcare, Cigna, and Aetna. Prior authorization is usually required, and your plan — not the clinic — sets your copay, coinsurance, and deductible. Coverage is not guaranteed. Some insurer criteria ask that the prescriber is, or consults with, a psychiatrist. Details are on our <Link href="/services/ketamine-insurance" className={A}>insurance page</Link>.
            </p>
          </div>

          <h2 className="text-2xl md:text-3xl font-bold text-[#0B1D36] mt-14 mb-5">A clear division of roles</h2>
          <div className="text-[#444] space-y-5 text-lg leading-relaxed">
            <p>
              Your psychiatrist or therapist knows your longer story. We focus on whether ketamine or Spravato is appropriate, on the sessions themselves, and on staying in communication. If something needs to change in your everyday medications, that conversation belongs with the clinician who prescribes them, with our input when you want it.
            </p>
            <p>
              If you are looking for care from Miami or elsewhere in Miami-Dade, our <Link href="/location" className={A}>Aventura clinic</Link> is the office, and the <Link href="/" className={A}>homepage</Link> explains how to get started. You can also read about <Link href="/treatments/depression" className={A}>ketamine for depression</Link>.
            </p>
          </div>

          <p className="text-sm text-[#777] mt-12 leading-relaxed">
            This article is for general education and is not medical advice. Ketamine and Spravato are not right for everyone. A medical evaluation decides whether either is appropriate for you. If you are in crisis, call or text 988 (Suicide &amp; Crisis Lifeline) or call 911.
          </p>
        </div>
      </section>

      <section className="py-20 px-6 bg-[#0B1D36] text-white">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to talk it through?</h2>
          <p className="text-xl text-white/80 mb-10">Get in touch with our locally owned Aventura clinic. No pressure — just honest answers, including how we work with the clinicians you already see. ¡Hablamos Español!</p>
          <Link href="/#contact" className="inline-block bg-[#C9A66B] text-[#0B1D36] font-bold px-10 py-4 rounded-full text-lg hover:bg-white transition">Book a Consultation</Link>
          <p className="text-white/70 mt-6">Call <a href="tel:+13056766070" data-contact="phone" className="underline hover:text-[#C9A66B]">(305) 676-6070</a> or text <a href="sms:+13056766070" data-contact="sms" className="underline hover:text-[#C9A66B]">(305) 676-6070</a> · Aventura, FL</p>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
