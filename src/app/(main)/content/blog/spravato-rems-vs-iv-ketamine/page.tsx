import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

export default function SpravatoREMSvsIVKetamine() {

  return (
    <main className="min-h-screen bg-[#F8F5F0] text-[#1a1a1a]">
      
      <SiteHeader />

      {/* HERO */}
      <section className="relative bg-[#0B1D36] text-white py-20 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-[#C9A66B] font-semibold tracking-wide mb-3">AVENTURA • SOUTH FLORIDA</p>
          <h1 className="text-3xl md:text-5xl font-bold mb-6">
            Spravato REMS vs IV Ketamine
          </h1>
          <p className="text-lg md:text-xl text-white/80 mb-8">
            How in-clinic esketamine works at our Aventura clinic, and how it differs from IV ketamine.
          </p>
          <p className="text-[#C9A66B] font-bold text-lg md:text-xl">
            <Link href="/es#bienvenida" className="hover:underline">¡Hablamos Español!</Link>
          </p>
        </div>
      </section>

      <section id="main-content" className="py-16 px-6 bg-white">
        <div className="max-w-3xl mx-auto prose prose-lg">
          <p className="text-sm text-[#C9A66B] font-semibold mb-2">October 2026</p>
          <p className="text-lg leading-relaxed mb-6">
            Spravato is FDA-approved esketamine nasal spray. For treatment-resistant depression in adults, it may be used on its own or with an oral antidepressant (monotherapy has been approved since January 17, 2025). For depressive symptoms in major depressive disorder with acute suicidal ideation or behavior, it is used with an oral antidepressant. It is not taken home. Under the REMS program it is self-administered only in a certified clinic, then followed by at least two hours of on-site monitoring. You should not drive until the next day after a restful sleep. That is different from IV ketamine, which is a different route and is used off-label for depression. Neither is a cure, and neither is automatically better than the other.
          </p>
          <p className="text-lg leading-relaxed mb-6">
            A 2025 review in <em>Neuropsychiatric Disease and Treatment</em> summarized trials of intranasal esketamine, including TRANSFORM-2, SUSTAIN-1, and ASPIRE. Those studies are often cited for rapid antidepressant effects, often within hours, through NMDA receptor antagonism. Side effects discussed in the literature include dissociation and blood pressure changes, which is why the observation window exists. This is a research summary, not a promise about any one person.
          </p>
          <h2 className="text-2xl font-bold text-[#0B1D36] mt-10 mb-4">How Spravato REMS works</h2>
          <p className="text-lg leading-relaxed mb-6">
            REMS means the medicine is restricted to certified sites. At Rewired Ketamine in Aventura, Spravato is given in the office under observation. You stay for at least two hours of monitoring after the dose and should not drive until the next day after a restful sleep. Visits are scheduled, not mailed. A consult and medical screening decide whether it is appropriate.
          </p>
          <h2 className="text-2xl font-bold text-[#0B1D36] mt-10 mb-4">Spravato vs IV ketamine</h2>
          <p className="text-lg leading-relaxed mb-6">
            People comparing Spravato and IV ketamine are usually asking about setting, monitoring, and insurance. Spravato is a branded nasal spray given under REMS. IV ketamine is an infusion, also given in clinic, with a different dosing and recovery pattern. We offer both. The right fit is decided after a consult, not by a headline.
          </p>
          <h2 className="text-2xl font-bold text-[#0B1D36] mt-10 mb-4">Spravato in Aventura, serving Miami</h2>
          <p className="text-lg leading-relaxed mb-6">
            Rewired Ketamine is a locally owned, REMS-certified clinic in Aventura. Patients searching Spravato Aventura or esketamine Miami are usually looking for an in-person visit in the North Miami metro. We serve Miami, Fort Lauderdale, and South Florida. ¡Hablamos Español!
          </p>
          <p className="text-lg leading-relaxed mb-6">
            Details on visits, monitoring, and insurance are on our{" "}
            <Link href="/services/spravato" className="text-[#C9A66B] font-semibold hover:underline">Spravato</Link>
            {" "}page. Depression care is described on{" "}
            <Link href="/treatments/depression" className="text-[#C9A66B] font-semibold hover:underline">depression</Link>
            . A free consult is the place to ask which option, if either, fits.
          </p>
          <p className="text-sm text-[#666] mt-8">
            Source: Raza et al., <em>Neuropsychiatric Disease and Treatment</em>, 2025;21:2125–2140. DOI 10.2147/NDT.S548944.
          </p>
        </div>
      </section>
      {/* CTA */}
      <section className="py-20 px-6 bg-[#0B1D36] text-white">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to take the next step?</h2>
          <p className="text-xl text-white/80 mb-10">Book a free consultation* at our locally owned Aventura clinic. No pressure — just honest answers and a clear path forward. ¡Hablamos Español!</p>
          <Link href="/#contact" className="inline-block bg-[#C9A66B] text-[#0B1D36] font-bold px-10 py-4 rounded-full text-lg hover:bg-white transition">Book Free Consultation</Link>
        </div>
      </section>

      {/* FOOTER */}
      <SiteFooter />
    </main>
  );
}