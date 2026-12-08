import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import StickyContactBar from "@/components/StickyContactBar";
import GuideDragon, { OpenGuideButton } from "@/components/GuideDragon";
import { CrisisNote } from "@/components/RelatedQuestions";
import { CallLink, TextLink, CLINIC_PHONE_DISPLAY } from "@/components/ClinicContact";
import { JsonLd } from "@/components/JsonLd";
import { SITE, CLINIC_REF } from "@/data/medical-review";

const PATH = "/ketamine-therapy-miami";
const URL = `${SITE}${PATH}`;
const TITLE = "Ketamine Therapy Guide for Miami: Cost, IV vs Spravato";
const DESCRIPTION =
  "A plain-language guide for people in Miami-Dade: what IV ketamine and Spravato cost, how they differ, what the first visits are like, and how insurance works at our Aventura clinic. Free consultation and Spanish-speaking care.";
const OG_IMAGE = {
  url: `${SITE}/og/og-home.png`,
  width: 1200,
  height: 630,
  alt: "Rewired Ketamine — ketamine therapy in Aventura, Florida",
};

export const metadata: Metadata = {
  title: { absolute: `${TITLE} | Rewired` },
  description: DESCRIPTION,
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: URL,
    siteName: "Rewired Ketamine",
    locale: "en_US",
    type: "website",
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [OG_IMAGE.url],
  },
  alternates: {
    canonical: URL,
  },
};

const FAQ: { q: string; a: string }[] = [
  {
    q: "Where is your ketamine clinic, and is it really “Miami”?",
    a: "Our clinic is at 2820 NE 214th St, Suite 1002, in Aventura, in the northeast corner of Miami-Dade County just south of the Broward County line. Many people reach us from Miami Beach, North Miami, and North Miami Beach, as well as from Hallandale Beach, Hollywood, and Fort Lauderdale. Brickell and Downtown Miami are a longer drive, and travel time depends on traffic.",
  },
  {
    q: "What is the difference between IV ketamine and Spravato?",
    a: "Spravato (esketamine) is a nasal spray that is FDA-approved for treatment-resistant depression in adults and is taken under observation in a certified clinic. IV ketamine is given through an IV in a monitored session and is used off-label for mental health conditions, which means the FDA has not approved it for that purpose. Our team explains both during your consultation so you can decide with full information.",
  },
  {
    q: "Is there a cost to talk with you first?",
    a: "No. The first consultation is free. It’s a chance to ask questions, including about cost and insurance, before you decide anything.",
  },
  {
    q: "Will my insurance cover ketamine therapy?",
    a: "Spravato may be covered by some insurance plans, but coverage varies by plan and is not guaranteed. IV ketamine is usually self-pay, and some people use HSA or FSA funds. We link to our cost and insurance pages above so you can see how it works before you call.",
  },
  {
    q: "I’ve tried several medications. Does that mean ketamine therapy is right for me?",
    a: "Not necessarily. Having tried medication without enough relief is one reason people ask about ketamine therapy, but it isn’t a promise that it will help you. A clinician reviews your history, current medicines, and health to decide whether it may be appropriate.",
  },
  {
    q: "Can ketamine therapy replace my daily medication?",
    a: "We can’t promise that. Ketamine therapy is given in scheduled sessions rather than as a daily pill, and Spravato is used alongside your care team’s plan. Any change to your current medicines is something to discuss with your prescriber.",
  },
  {
    q: "Who may not be a candidate?",
    a: "People with uncontrolled high blood pressure, a history of psychosis, or unstable substance use are generally not candidates until those issues are addressed, and there are other medical considerations our clinicians review with you. A screening visit is how we find out what’s safe for you.",
  },
  {
    q: "Do you offer care in Spanish?",
    a: "Yes. Our Medical Director, Dr. Jacob Silverstone, is a native Mexican Spanish speaker, and our team offers Spanish-speaking care. ¡Hablamos Español!",
  },
  {
    q: "Do I need someone to take me home?",
    a: "Yes. You should not drive after a session, so please arrange for someone to take you home, or plan a ride, and avoid driving until the next day after a restful sleep, as your clinician advises.",
  },
  {
    q: "Where do I park, and how early should I arrive?",
    a: "Park on the 4th or 5th floor of the garage we share with the Serena Hotel, take the Offices elevator to the 10th floor, and turn right. Please arrive about 15 minutes early so you can settle in without rushing.",
  },
];

const AREAS = [
  "Miami Beach",
  "North Miami",
  "North Miami Beach",
  "Sunny Isles Beach",
  "Hallandale Beach",
  "Hollywood",
  "Fort Lauderdale",
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "MedicalWebPage",
      "@id": `${URL}#webpage`,
      url: URL,
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: "en-US",
      isPartOf: CLINIC_REF,
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE },
        { "@type": "ListItem", position: 2, name: "Ketamine Therapy Guide for Miami", item: URL },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: FAQ.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

const A = "text-[#C9A66B] font-semibold hover:underline";
const H2 = "font-serif text-3xl md:text-4xl font-bold text-[#0B1D36] mb-6";
const BODY = "text-[#444] text-lg leading-relaxed space-y-5";

export default function KetamineTherapyMiamiPage() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <main id="main-content" className="min-h-screen bg-[#F8F5F0] text-[#1a1a1a] pb-60 lg:pb-0">
        <SiteHeader />

        {/* Hero */}
        <section className="bg-[#0B1D36] text-white py-20 px-6 text-center">
          <p className="text-[#C9A66B] font-semibold tracking-widest uppercase text-sm mb-4">
            Aventura • Northeast Miami-Dade
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold leading-tight max-w-4xl mx-auto mb-6">
            A Miami Guide to Ketamine Therapy: Cost, IV vs. Spravato, and What to Expect
          </h1>
          <p className="text-lg text-white/85 max-w-2xl mx-auto leading-relaxed mb-8">
            Fully guided IV ketamine and Spravato, in person, with a team that takes time to listen. Care that may help
            with treatment-resistant depression, anxiety, PTSD, and chronic pain.
          </p>
          <p className="text-white/85 max-w-2xl mx-auto leading-relaxed mb-8">
            This guide is for people in Miami-Dade. To learn about the clinic itself, visit the{" "}
            <Link href="/" className="text-[#C9A66B] font-semibold underline">Rewired Ketamine clinic in Aventura, serving Miami</Link>{" "}
            homepage.
          </p>
          <div className="w-full max-w-sm mx-auto flex flex-col gap-3">
            <Link
              href="/#contact"
              className="block w-full text-center bg-[#C9A66B] text-[#0B1D36] px-6 py-3 text-sm font-semibold"
            >
              Free Consultation
            </Link>
            <div className="grid grid-cols-2 gap-3">
              <CallLink className="block text-center border border-white/70 text-white px-6 py-3 text-sm font-semibold" />
              <TextLink className="block text-center border border-white/70 text-white px-6 py-3 text-sm font-semibold" />
            </div>
          </div>
          <p className="mt-6 text-[#C9A66B] font-bold">¡Hablamos Español!</p>
        </section>

        {/* Warm opening + cost reassurance */}
        <section className="py-16 px-6">
          <div className="max-w-3xl mx-auto">
            <h2 className={H2}>If you’ve tried medication after medication and still feel stuck, you’re not alone</h2>
            <div className={BODY}>
              <p>
                Many people who find their way to this page have been carrying something heavy for a long time. They’ve
                seen doctors, tried one prescription and then another, and stayed hopeful through each new attempt. When
                it still doesn’t feel like enough, it’s easy to feel tired, frustrated, and alone. It does not mean you
                did anything wrong, and it does not mean you’re out of options to ask about.
              </p>
              <p>
                Ketamine therapy is one of those options. It isn’t right for everyone, and we won’t pretend it is. What
                we can do is explain it plainly, review your history carefully, and help you decide what makes sense
                with the people who know you best.
              </p>
            </div>

            <div className="mt-8 rounded-xl border-l-4 border-[#C9A66B] bg-white p-6 shadow-sm">
              <h3 className="font-serif text-2xl font-bold text-[#0B1D36] mb-3">Worried about cost? Start here.</h3>
              <ul className="list-disc pl-5 space-y-2 text-[#444] leading-relaxed">
                <li>Your first consultation is free. You can ask about cost before deciding anything.</li>
                <li>
                  Spravato may be covered by insurance. Coverage varies by plan and isn’t guaranteed. See{" "}
                  <Link href="/services/ketamine-insurance" className={A}>how insurance works</Link>.
                </li>
                <li>
                  IV ketamine is usually self-pay; some people use HSA or FSA funds. See{" "}
                  <Link href="/services/hsa-fsa-ketamine" className={A}>HSA and FSA information</Link>.
                </li>
                <li>
                  Read our{" "}
                  <Link href="/services/ketamine-therapy-cost" className={A}>cost overview</Link>{" "}
                  or try the{" "}
                  <Link href="/tools/ketamine-cost-calculator" className={A}>cost calculator</Link>.
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Where we are */}
        <section className="py-16 px-6 bg-white" aria-labelledby="where-heading">
          <div className="max-w-3xl mx-auto">
            <h2 id="where-heading" className={H2}>Where we are: Aventura, in northeast Miami-Dade</h2>
            <div className={BODY}>
              <p>
                <Link href="/" className={A}>Rewired Ketamine is a ketamine clinic in Aventura</Link>, in the northeast corner of Miami-Dade County, just south of the
                Broward County line. If you were searching for a ketamine clinic in Miami, this is our office: a
                locally owned clinic with in-person, fully guided care. It’s a calmer setting than a hospital, and you
                can see exactly where we are on our{" "}
                <Link href="/location" className={A}>location page</Link>.
              </p>
              <p>People regularly travel to us from:</p>
            </div>
            <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2 text-lg text-[#444]">
              {AREAS.map((a) => (
                <li key={a} className="flex gap-2">
                  <span aria-hidden="true" className="text-[#C9A66B]">•</span>
                  <span>{a}</span>
                </li>
              ))}
            </ul>
            <div className={`${BODY} mt-5`}>
              <p>
                Brickell and Downtown Miami are a longer drive. Travel time depends on where you start and on traffic,
                so if distance is a concern, call or text us and we’ll talk through what the visits would look like.
              </p>
              <p>
                If you live in Broward — Hallandale Beach, Hollywood, Fort Lauderdale, Pembroke Pines, or farther north
                — see our guide to{" "}
                <Link href="/ketamine-therapy-fort-lauderdale" className={A}>ketamine therapy for Fort Lauderdale and Broward</Link>.
              </p>
              <p>
                We also have local pages with directions and parking notes for{" "}
                <Link href="/ketamine-therapy-north-miami-beach" className={A}>North Miami Beach</Link>,{" "}
                <Link href="/ketamine-therapy-sunny-isles-beach" className={A}>Sunny Isles Beach</Link>,{" "}
                <Link href="/ketamine-therapy-hallandale-beach" className={A}>Hallandale Beach</Link>, and{" "}
                <Link href="/ketamine-therapy-hollywood" className={A}>Hollywood</Link>.
              </p>
            </div>
          </div>
        </section>

        {/* IV vs Spravato */}
        <section className="py-16 px-6" aria-labelledby="options-heading">
          <div className="max-w-4xl mx-auto">
            <h2 id="options-heading" className={`${H2} text-center`}>IV ketamine and Spravato: what’s the difference?</h2>
            <p className="text-[#444] text-lg leading-relaxed max-w-3xl mx-auto text-center mb-10">
              We offer two clinic-based options. They’re related, but they aren’t the same, and the right fit depends on
              your history, your health, and your goals. Deciding between them is part of your consultation.
            </p>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl border border-[#eee] p-6">
                <h3 className="font-serif text-2xl font-bold text-[#0B1D36] mb-3">IV ketamine</h3>
                <ul className="list-disc pl-5 space-y-2 text-[#444] leading-relaxed">
                  <li>Given through an IV while you rest in a private room, with our clinical team nearby.</li>
                  <li>
                    <strong>Used off-label</strong> for depression, anxiety, PTSD, and chronic pain. That means the FDA
                    has not approved ketamine for these conditions, though clinicians may prescribe it when they judge
                    it appropriate.
                  </li>
                  <li>Usually scheduled as a short series of sessions over several weeks, set by your clinician.</li>
                  <li>Usually self-pay. HSA or FSA funds may be an option.</li>
                </ul>
                <p className="mt-4">
                  <Link href="/services/ketamine-infusion" className={A}>Learn about IV ketamine →</Link>
                </p>
              </div>
              <div className="bg-white rounded-xl border border-[#eee] p-6">
                <h3 className="font-serif text-2xl font-bold text-[#0B1D36] mb-3">Spravato (esketamine)</h3>
                <ul className="list-disc pl-5 space-y-2 text-[#444] leading-relaxed">
                  <li>A nasal spray that you self-administer while a clinician observes.</li>
                  <li>
                    <strong>FDA-approved</strong> for treatment-resistant depression in adults. Our clinic is
                    REMS-certified, which the program requires.
                  </li>
                  <li>You stay for monitoring after each dose, and the schedule follows the label and your clinician’s plan.</li>
                  <li>May be covered by some insurance plans. Coverage varies and isn’t guaranteed.</li>
                </ul>
                <p className="mt-4">
                  <Link href="/services/spravato" className={A}>Learn about Spravato →</Link>
                </p>
              </div>
            </div>
            <p className="text-center text-[#444] text-lg mt-8">
              Still sorting it out? Read our side-by-side guide to{" "}
              <Link href="/services/iv-ketamine-vs-spravato" className={A}>IV ketamine versus Spravato</Link>.
            </p>
          </div>
        </section>

        {/* Beyond daily medication */}
        <section className="py-16 px-6 bg-white" aria-labelledby="beyond-heading">
          <div className="max-w-3xl mx-auto">
            <h2 id="beyond-heading" className={H2}>Options beyond daily medication</h2>
            <div className={BODY}>
              <p>
                Some people come to us because daily medication hasn’t given them enough relief. Others are hoping for
                a different kind of care, or worry about the idea of taking pills for the long term. Both are
                understandable reasons to ask questions.
              </p>
              <p>
                Ketamine therapy is not a daily pill. IV ketamine and Spravato are given in the clinic, in scheduled
                sessions, with a clinician present. For some people, that structure may help when daily medicines have
                not been enough or aren’t a good fit. We can’t promise that it will help you, and we don’t promise that
                anyone will be able to reduce or stop their medicines.
              </p>
              <p>
                Please don’t change or stop any medication on your own. Whether any adjustment makes sense is a
                conversation to have with your prescriber. With your permission, we’re glad to coordinate with them.
                Many people also pair ketamine therapy with{" "}
                <Link href="/services/talk-therapy" className={A}>talk therapy</Link>{" "}
                and{" "}
                <Link href="/services/medical-management" className={A}>ongoing medical management</Link>, which are
                worth discussing as part of the bigger picture.
              </p>
            </div>
          </div>
        </section>

        {/* What to expect */}
        <section className="py-16 px-6" aria-labelledby="expect-heading">
          <div className="max-w-3xl mx-auto">
            <h2 id="expect-heading" className={H2}>What to expect, from first call to integration</h2>
            <p className="text-[#444] text-lg leading-relaxed mb-8">
              Starting something new can feel like a lot. Here is the path, one step at a time, so there are fewer
              unknowns.
            </p>
            <ol className="space-y-6">
              {[
                {
                  t: "1. A free consultation*",
                  d: "You talk with our team about what you’ve been going through, what you’ve tried, and what you’re hoping for. You can ask anything, including about cost and insurance. There’s no pressure to decide that day.",
                },
                {
                  t: "2. A careful medical review",
                  d: "We review your history, your current medications, and your health, including blood pressure, to see whether ketamine therapy may be appropriate and safe for you. If it isn’t the right fit, we’ll say so.",
                },
                {
                  t: "3. A plan that fits",
                  d: "If you move forward, we explain whether IV ketamine or Spravato makes more sense, what the schedule would look like, and what to expect during and after each session, including possible side effects such as dissociation, dizziness, or nausea.",
                },
                {
                  t: "4. Your sessions",
                  d: "IV ketamine is usually scheduled as a series of sessions over a few weeks. Spravato follows the schedule on its label. In either case, you rest in a comfortable private room while our team monitors you. Many people ask about our fully guided sessions, in which a team member stays with you for support.",
                },
                {
                  t: "5. Getting home safely",
                  d: "Plan for someone to drive you home after every session, and for a quiet rest of the day. You should not drive until the next day.",
                },
                {
                  t: "6. Integration",
                  d: "After sessions, we help you make sense of the experience and decide on next steps, so that care doesn’t end when you walk out the door. Follow-up and coordination with your other providers are part of the plan.",
                },
              ].map((s) => (
                <li key={s.t} className="bg-white rounded-xl border border-[#eee] p-6">
                  <h3 className="font-serif text-xl font-bold text-[#0B1D36] mb-2">{s.t}</h3>
                  <p className="text-[#444] leading-relaxed">{s.d}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Candidates */}
        <section className="py-16 px-6 bg-white" aria-labelledby="candidate-heading">
          <div className="max-w-3xl mx-auto">
            <h2 id="candidate-heading" className={H2}>Who may be a candidate, and who may not</h2>
            <div className={BODY}>
              <p>
                Only a clinician who has reviewed your history can tell you whether ketamine therapy is appropriate.
                In general, people ask about it when they:
              </p>
            </div>
            <ul className="list-disc pl-6 mt-4 space-y-2 text-lg text-[#444] leading-relaxed">
              <li>live with depression, anxiety, PTSD, or chronic pain that hasn’t improved enough with usual treatment;</li>
              <li>have tried one or more medications, or therapy, without getting the relief they hoped for;</li>
              <li>are adults who can arrange a ride home after sessions; and</li>
              <li>want medically supervised care in a clinic setting.</li>
            </ul>
            <div className={`${BODY} mt-6`}>
              <p>Ketamine therapy may not be appropriate if you have:</p>
            </div>
            <ul className="list-disc pl-6 mt-4 space-y-2 text-lg text-[#444] leading-relaxed">
              <li>uncontrolled high blood pressure;</li>
              <li>a history of psychosis or a psychotic disorder;</li>
              <li>active, unstable substance use; or</li>
              <li>other medical conditions or medicines that our clinicians identify during screening.</li>
            </ul>
            <p className="text-[#444] text-lg leading-relaxed mt-6">
              This list is not complete and it isn’t medical advice. If you’re not sure where you fit, the screening
              conversation is the way to find out, and it’s free. You can also try our short{" "}
              <Link href="/tools" className={A}>screening tools</Link>, or walk through the guide below.
            </p>
          </div>
        </section>

        {/* Guide */}
        <section className="py-16 px-6" aria-labelledby="guide-heading">
          <div className="max-w-3xl mx-auto text-center">
            <h2 id="guide-heading" className="font-serif text-3xl font-bold text-[#0B1D36] mb-4">
              Not sure where to start? Take Dr. Agon’s 1-minute quiz.
            </h2>
            <p className="text-[#444] text-lg leading-relaxed mb-6">
              Take Dr. Agon’s 1-minute quiz — four short questions to help you think about what to ask. It’s educational, not a diagnosis, and your
              answers aren’t saved.
            </p>
            <OpenGuideButton className="inline-block bg-[#0B1D36] text-white px-6 py-3 text-sm font-semibold">
              Start the quiz
            </OpenGuideButton>
          </div>
        </section>

        {/* Spanish */}
        <section className="py-16 px-6 bg-white" aria-labelledby="spanish-heading">
          <div className="max-w-3xl mx-auto">
            <h2 id="spanish-heading" className={H2}>Care in Spanish, from people who speak it</h2>
            <div className={BODY}>
              <p>
                Talking about how you feel is hard enough. It shouldn’t also mean searching for the right words in a
                second language. Our Medical Director, Dr. Jacob Silverstone, is a native Mexican Spanish speaker, and
                our team offers Spanish-speaking care from your first call through your sessions.
              </p>
              <p>
                ¿Prefiere leer en español? Visite nuestra{" "}
                <Link href="/es" className={A}>página en español</Link>.
              </p>
            </div>
          </div>
        </section>

        {/* Visit */}
        <section className="py-16 px-6" aria-labelledby="visit-heading">
          <div className="max-w-3xl mx-auto">
            <h2 id="visit-heading" className={H2}>Visit us in Aventura</h2>
            <address className="not-italic text-[#444] text-lg leading-relaxed mb-6">
              <strong>Rewired Ketamine</strong>
              <br />
              2820 NE 214th St, Suite 1002
              <br />
              Aventura, FL 33180
              <br />
              Phone: {CLINIC_PHONE_DISPLAY}
            </address>
            <div className={BODY}>
              <p>
                We’re in the Serena Hotel Offices building. It is not Aventura Medical Center. We share the garage with
                the hotel:
              </p>
            </div>
            <ul className="list-disc pl-6 mt-4 space-y-2 text-lg text-[#444] leading-relaxed">
              <li>Park on the 4th or 5th floor of the garage.</li>
              <li>Take the Offices elevator (not the Hotel one) to the 10th floor.</li>
              <li>Turn right as you exit. Our suite is just down the hallway on the right.</li>
              <li>Please arrive about 15 minutes early so you can settle in without rushing.</li>
            </ul>
            <p className="text-[#444] text-lg leading-relaxed mt-6">
              Our office is open Monday through Friday, 9:00 AM to 5:00 PM. Find a map and more details on the{" "}
              <Link href="/location" className={A}>location page</Link>.
            </p>
            <div className="mt-6 grid grid-cols-2 gap-3 max-w-sm">
              <CallLink className="block text-center border border-[#0B1D36] text-[#0B1D36] px-6 py-3 text-sm font-semibold" />
              <TextLink className="block text-center border border-[#0B1D36] text-[#0B1D36] px-6 py-3 text-sm font-semibold" />
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-16 px-6 bg-white" aria-labelledby="faq-heading">
          <div className="max-w-3xl mx-auto">
            <h2 id="faq-heading" className={H2}>Frequently asked questions</h2>
            <div className="space-y-4">
              {FAQ.map((f) => (
                <details key={f.q} className="group bg-[#F8F5F0] rounded-xl border border-[#eee] p-5">
                  <summary className="cursor-pointer font-semibold text-[#0B1D36] text-lg">{f.q}</summary>
                  <p className="mt-3 text-[#444] leading-relaxed">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Crisis + final CTA */}
        <section className="py-16 px-6">
          <div className="max-w-3xl mx-auto">
            <CrisisNote />
            <div className="bg-[#0B1D36] text-white rounded-xl p-8 text-center">
              <h2 className="font-serif text-2xl md:text-3xl font-bold mb-3">Ready to ask your questions?</h2>
              <p className="text-white/85 leading-relaxed mb-6">
                Book a free consultation*, or call or text us. We’ll listen first.
              </p>
              <div className="w-full max-w-sm mx-auto flex flex-col gap-3">
                <Link
                  href="/#contact"
                  className="block w-full text-center bg-[#C9A66B] text-[#0B1D36] px-6 py-3 text-sm font-semibold"
                >
                  Free Consultation
                </Link>
                <div className="grid grid-cols-2 gap-3">
                  <CallLink className="block text-center border border-white/70 text-white px-6 py-3 text-sm font-semibold" />
                  <TextLink className="block text-center border border-white/70 text-white px-6 py-3 text-sm font-semibold" />
                </div>
              </div>
            </div>
            <p className="text-sm text-[#666] leading-relaxed mt-8">
              This page is for general education and is not medical advice. Ketamine for mental health conditions and
              chronic pain is used off-label. Individual responses vary, and nothing here is a promise of results. A
              licensed clinician decides whether treatment is appropriate for you.
            </p>
          </div>
        </section>

        <SiteFooter />
        <GuideDragon />
        <StickyContactBar />
      </main>
    </>
  );
}
