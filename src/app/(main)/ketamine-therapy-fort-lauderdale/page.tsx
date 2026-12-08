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

const PATH = "/ketamine-therapy-fort-lauderdale";
const URL = `${SITE}${PATH}`;
const TITLE = "Ketamine Therapy Near Fort Lauderdale | Aventura Clinic";
const DESCRIPTION =
  "Ketamine therapy for Fort Lauderdale and Broward at our Aventura clinic, right at the county line. IV ketamine and Spravato, a free consultation, and Spanish-speaking care.";
const OG_IMAGE = {
  url: `${SITE}/og/og-home.png`,
  width: 1200,
  height: 630,
  alt: "Rewired Ketamine — ketamine therapy in Aventura, Florida",
};

export const metadata: Metadata = {
  title: { absolute: `${TITLE} | Rewired Ketamine` },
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
    q: "Where is your clinic, and how close is it to Fort Lauderdale?",
    a: "Our clinic is in Aventura, at 2820 NE 214th St, Suite 1002, right at the Broward County line in the northeast corner of Miami-Dade. It is an easy drive from Fort Lauderdale, Hollywood, and Hallandale Beach, and we regularly see people from Pembroke Pines, Pompano Beach, and other parts of Broward as well.",
  },
  {
    q: "How do I get to your office from Fort Lauderdale, Hollywood, or Hallandale?",
    a: "Hallandale Beach and Hollywood sit just north of Aventura; many people reach us on Federal Highway (US-1) or I-95 heading south, or by crossing into Aventura on local roads near the county line. From Fort Lauderdale, people commonly continue south on I-95 or US-1 and exit toward Aventura. From Pembroke Pines and western Broward, the usual routes involve connecting east and then south. Travel time depends on where you start and on traffic, so we don’t quote a number. After every session you will need someone else to drive you home, which is worth planning before you book.",
  },
  {
    q: "What is the difference between IV ketamine and Spravato?",
    a: "Spravato (esketamine) is a nasal spray that is FDA-approved for treatment-resistant depression in adults and is taken under observation in a certified clinic. IV ketamine is given through an IV in a monitored session and is used off-label for mental health conditions and chronic pain, which means the FDA has not approved it for those uses. Both happen in our Aventura office, and both require a ride home. We walk through the differences in your consultation.",
  },
  {
    q: "Is the first consultation free, and how does cost work?",
    a: "Yes, the first consultation is free, and it’s a good time to ask about cost before you decide anything. Spravato may be covered by some insurance plans, but coverage varies and is not guaranteed. IV ketamine is usually self-pay; some people use HSA or FSA funds. Our cost, insurance, and HSA/FSA pages have more detail.",
  },
  {
    q: "I’ve tried several medications and still feel stuck. Does that mean ketamine will help?",
    a: "Not necessarily. Many people come to us after daily medicines have not given enough relief, or because they want to ask about options that are not a long-term daily pill. That is a common and understandable reason to have a conversation. It is not a promise that ketamine therapy will help you. A clinician reviews your history, current medicines, and health before deciding whether it may be appropriate.",
  },
  {
    q: "Do you see people for depression, anxiety, PTSD, or chronic pain?",
    a: "Those are among the reasons people from Broward ask about care here. IV ketamine is used off-label for mental health conditions and chronic pain; Spravato is FDA-approved for treatment-resistant depression in adults. Whether either option may be appropriate depends on a clinical review, not on a search or a self-assessment.",
  },
  {
    q: "Do you offer care in Spanish?",
    a: "Yes. Our Medical Director, Dr. Jacob Silverstone, is a native Mexican Spanish speaker, and our team offers Spanish-speaking care from the first call through your visits. ¡Hablamos Español!",
  },
  {
    q: "Do I need a ride home after a session?",
    a: "Yes. You should not drive after IV ketamine or Spravato. Please arrange for someone to take you home, or plan a ride, and avoid driving until the next day after a restful sleep, as your clinician advises. If you are coming from farther north in Broward, it helps to plan that ride at the same time you plan the visit.",
  },
  {
    q: "Where do I park, and how early should I arrive?",
    a: "We are in the Serena Hotel Offices building — not Aventura Medical Center — and we share the garage with the hotel. Park on the 4th or 5th floor, take the Offices elevator to the 10th floor, and turn right. Please arrive about 15 minutes early so you can settle in without rushing. There is a map and a full set of arrival notes on our location page.",
  },
];

const AREAS = [
  "Hallandale Beach",
  "Hollywood",
  "Dania Beach",
  "Fort Lauderdale",
  "Pembroke Pines",
  "Pompano Beach",
  "Deerfield Beach",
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
        { "@type": "ListItem", position: 2, name: "Ketamine Therapy Near Fort Lauderdale", item: URL },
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

export default function KetamineTherapyFortLauderdalePage() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <main id="main-content" className="min-h-screen bg-[#F8F5F0] text-[#1a1a1a] pb-60 lg:pb-0">
        <SiteHeader />

        <section className="bg-[#0B1D36] text-white py-20 px-6 text-center">
          <p className="text-[#C9A66B] font-semibold tracking-widest uppercase text-sm mb-4">
            Aventura • Just south of the Broward County line
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold leading-tight max-w-4xl mx-auto mb-6">
            Ketamine Therapy for Fort Lauderdale and Broward, at Our Clinic in Aventura
          </h1>
          <p className="text-lg text-white/85 max-w-2xl mx-auto leading-relaxed mb-8">
            Our clinic is in Aventura, right at the Broward line, an easy drive from Fort Lauderdale, Hollywood, and
            Hallandale Beach. People from across Broward come here for in-person IV ketamine and Spravato — care that
            may help with treatment-resistant depression, anxiety, PTSD, and chronic pain.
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

        <section className="py-16 px-6">
          <div className="max-w-3xl mx-auto">
            <h2 className={H2}>Searching from Broward, and tired of feeling stuck</h2>
            <div className={BODY}>
              <p>
                If you live in Fort Lauderdale or somewhere nearby in Broward, you may have typed a local search because
                you want help close to home. Many people who reach out have already tried medication after medication.
                They feel frustrated, sometimes hopeless, and often a little alone — as if everyone else found a plan
                that worked. Wanting a different option, including one that is not a long-term daily pill, is a fair
                reason to ask questions. It does not mean you failed, and it does not mean we can promise a particular
                result.
              </p>
              <p>
                We can sit down with you, listen, and explain what IV ketamine and Spravato actually involve, including
                cost. The first conversation is a consultation, not a commitment to start treatment.
              </p>
            </div>

            <div className="mt-8 rounded-xl border-l-4 border-[#C9A66B] bg-white p-6 shadow-sm">
              <h3 className="font-serif text-2xl font-bold text-[#0B1D36] mb-3">Cost questions, answered up front</h3>
              <ul className="list-disc pl-5 space-y-2 text-[#444] leading-relaxed">
                <li>Your first consultation is free. Ask about cost before you decide anything.</li>
                <li>
                  Spravato may be covered by insurance. Coverage varies by plan and is not guaranteed. See{" "}
                  <Link href="/services/ketamine-insurance" className={A}>how insurance works</Link>.
                </li>
                <li>
                  IV ketamine is usually self-pay; some people use HSA or FSA funds. See{" "}
                  <Link href="/services/hsa-fsa-ketamine" className={A}>HSA and FSA information</Link>.
                </li>
                <li>
                  Read the{" "}
                  <Link href="/services/ketamine-therapy-cost" className={A}>cost overview</Link>{" "}
                  or try the{" "}
                  <Link href="/tools/ketamine-cost-calculator" className={A}>cost calculator</Link>.
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section className="py-16 px-6 bg-white" aria-labelledby="where-heading">
          <div className="max-w-3xl mx-auto">
            <h2 id="where-heading" className={H2}>Our clinic is in Aventura, right at the Broward line</h2>
            <div className={BODY}>
              <p>
                Our clinic is in Aventura, right at the Broward line, in the northeast corner of Miami-Dade County. The
                county line runs between Aventura and Hallandale Beach, so for many people in southern Broward it is an
                easy drive. You can see the building and a map on our{" "}
                <Link href="/location" className={A}>location page</Link>.
              </p>
              <p>
                People from Broward often reach us this way, without us promising a drive time, because traffic changes
                by hour and by starting point:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  <strong>Hallandale Beach and Hollywood</strong> are our closest Broward neighbors. US-1 (Federal
                  Highway) and I-95 south, or local roads across the county line, are the usual approaches.
                </li>
                <li>
                  <strong>Fort Lauderdale</strong> is farther north along the same corridors. People typically continue
                  south on I-95 or US-1 and exit toward Aventura.
                </li>
                <li>
                  <strong>Pembroke Pines and other western Broward cities</strong> usually involve heading east and then
                  south, depending on where you start.
                </li>
                <li>
                  <strong>Pompano Beach and Deerfield Beach</strong> sit farther up the coast; the same southbound
                  routes are the ones people most often use.
                </li>
              </ul>
              <p>We regularly see people who live in:</p>
            </div>
            <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2 text-lg text-[#444]">
              {AREAS.map((a) => (
                <li key={a} className="flex gap-2">
                  <span aria-hidden="true" className="text-[#C9A66B]">
                    •
                  </span>
                  <span>{a}</span>
                </li>
              ))}
            </ul>
            <div className={`${BODY} mt-5`}>
              <p>
                If you are coming from Miami-Dade instead, our{" "}
                <Link href="/ketamine-therapy-miami" className={A}>guide to ketamine therapy in Miami</Link>{" "}
                is the better starting point. Either way, plan a ride home after every visit — you should not drive
                yourself.
              </p>
              <p>
                If you are coming from Hollywood or Hallandale Beach, our local pages cover routes and landmarks for{" "}
                <Link href="/ketamine-therapy-hollywood" className={A}>Hollywood</Link> and{" "}
                <Link href="/ketamine-therapy-hallandale-beach" className={A}>Hallandale Beach</Link>.
              </p>
            </div>
          </div>
        </section>

        <section className="py-16 px-6" aria-labelledby="options-heading">
          <div className="max-w-3xl mx-auto">
            <h2 id="options-heading" className={H2}>IV ketamine and Spravato, in the same Aventura office</h2>
            <div className={BODY}>
              <p>
                Both options are given here, in person, with a clinician present. That matters if you are traveling from
                Broward: you are coming for a monitored visit, not picking up a daily prescription, and you will need
                time and a driver around each session. Which option may fit is something we decide with you, based on
                your history, your health, and your goals — not on which town you searched from.
              </p>
            </div>
            <div className="mt-8 space-y-6">
              <div className="bg-white rounded-xl border border-[#eee] p-6">
                <h3 className="font-serif text-2xl font-bold text-[#0B1D36] mb-3">IV ketamine</h3>
                <p className="text-[#444] leading-relaxed mb-3">
                  You rest in a private room while ketamine is given through an IV and our team stays nearby. It is{" "}
                  <strong>used off-label</strong> for depression, anxiety, PTSD, and chronic pain, meaning the FDA has
                  not approved ketamine for those conditions, though a clinician may prescribe it when they judge it
                  appropriate. Visits are usually scheduled as a short series over several weeks. IV ketamine is usually
                  self-pay; HSA or FSA funds may be an option.
                </p>
                <p>
                  <Link href="/services/ketamine-infusion" className={A}>
                    Learn about IV ketamine →
                  </Link>
                </p>
              </div>
              <div className="bg-white rounded-xl border border-[#eee] p-6">
                <h3 className="font-serif text-2xl font-bold text-[#0B1D36] mb-3">Spravato (esketamine)</h3>
                <p className="text-[#444] leading-relaxed mb-3">
                  Spravato is a nasal spray that you self-administer while a clinician observes, then you remain for
                  monitoring. It is <strong>FDA-approved</strong> for treatment-resistant depression in adults, and our
                  clinic is REMS-certified, which the program requires. The visit schedule follows the label and your
                  clinician’s plan. Spravato may be covered by some insurance plans; coverage varies and is not
                  guaranteed.
                </p>
                <p>
                  <Link href="/services/spravato" className={A}>
                    Learn about Spravato →
                  </Link>
                </p>
              </div>
            </div>
            <p className="text-[#444] text-lg leading-relaxed mt-8">
              For a closer comparison, see{" "}
              <Link href="/services/iv-ketamine-vs-spravato" className={A}>IV ketamine versus Spravato</Link>.
            </p>
          </div>
        </section>

        <section className="py-16 px-6 bg-white" aria-labelledby="beyond-heading">
          <div className="max-w-3xl mx-auto">
            <h2 id="beyond-heading" className={H2}>When daily medication hasn’t been enough</h2>
            <div className={BODY}>
              <p>
                A lot of the people who call us from Broward are not looking for “one more pill.” They have already
                given daily medication a serious try, or they are uneasy about staying on it indefinitely, and they
                want to understand what else exists. Ketamine therapy is given in scheduled clinic sessions, not as a
                daily home dose of IV ketamine or Spravato.
              </p>
              <p>
                For some people, that structure may help when usual medicines have not been enough or are not a good
                fit. We cannot promise that it will help you, and we do not promise that anyone will be able to reduce
                or stop their current medicines. Please do not change or stop a prescription on your own. If an
                adjustment ever makes sense, that conversation belongs with your prescriber. With your permission, we
                are glad to coordinate with them, and many people also continue{" "}
                <Link href="/services/talk-therapy" className={A}>talk therapy</Link>{" "}
                and{" "}
                <Link href="/services/medical-management" className={A}>medical management</Link>{" "}
                alongside visits here.
              </p>
            </div>
          </div>
        </section>

        <section className="py-16 px-6" aria-labelledby="expect-heading">
          <div className="max-w-3xl mx-auto">
            <h2 id="expect-heading" className={H2}>What a visit from Broward actually involves</h2>
            <p className="text-[#444] text-lg leading-relaxed mb-8">
              Coming from north of the county line adds a little logistics. Here is the shape of care, so the trip is
              not a mystery.
            </p>
            <ol className="space-y-6">
              {[
                {
                  t: "Start with a free conversation",
                  d: "Call, text, or book a consult. We will hear what you have tried, what you are hoping for, and any questions about cost or insurance. You do not have to decide on the spot.",
                },
                {
                  t: "A medical review before any treatment",
                  d: "We look at your history, medicines, and health — including blood pressure — to see whether ketamine therapy may be appropriate and safe. If it is not a fit, we will say so.",
                },
                {
                  t: "A clear plan, including the commute",
                  d: "If you move forward, we explain whether IV ketamine or Spravato makes more sense, how visits are typically spaced, and what side effects can include, such as dissociation, dizziness, or nausea. We also talk through arrival, parking, and who will drive you home after each session.",
                },
                {
                  t: "Sessions in a private room",
                  d: "You rest in a comfortable private room while our team monitors you. Fully guided sessions, in which a team member stays with you for support, are available if you want that. IV ketamine is usually a series of visits over a few weeks; Spravato follows its labeled schedule.",
                },
                {
                  t: "A quiet ride home, then follow-up",
                  d: "Plan for someone else to drive you home and for a quiet rest of the day. You should not drive until the next day. After sessions, we help you make sense of the experience and stay in touch with your other providers, so care does not end when you leave the garage.",
                },
              ].map((s, i) => (
                <li key={s.t} className="bg-white rounded-xl border border-[#eee] p-6">
                  <h3 className="font-serif text-xl font-bold text-[#0B1D36] mb-2">
                    {i + 1}. {s.t}
                  </h3>
                  <p className="text-[#444] leading-relaxed">{s.d}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="py-16 px-6 bg-white" aria-labelledby="candidate-heading">
          <div className="max-w-3xl mx-auto">
            <h2 id="candidate-heading" className={H2}>Who may be a candidate — and when we say no</h2>
            <div className={BODY}>
              <p>
                Only a clinician who has reviewed your history can say whether ketamine therapy is appropriate for you.
                People often ask about it when depression, anxiety, PTSD, or chronic pain has not improved enough with
                usual care, when they can arrange a ride after visits, and when they want medically supervised treatment
                in a clinic.
              </p>
              <p>
                It may not be appropriate if you have uncontrolled high blood pressure, a history of psychosis or a
                psychotic disorder, active unstable substance use, or other conditions or medicines our clinicians flag
                during screening. That list is not complete, and it is not medical advice. If you are unsure, the
                screening conversation is how we find out, and it is free. You can also try our short{" "}
                <Link href="/tools" className={A}>screening tools</Link>, or start the quiz below.
              </p>
            </div>
          </div>
        </section>

        <section className="py-16 px-6" aria-labelledby="guide-heading">
          <div className="max-w-3xl mx-auto text-center">
            <h2 id="guide-heading" className="font-serif text-3xl font-bold text-[#0B1D36] mb-4">
              Not sure where to start? Take Dr. Agon’s 1-minute quiz.
            </h2>
            <p className="text-[#444] text-lg leading-relaxed mb-6">
              Take Dr. Agon’s 1-minute quiz — four short questions to help you think about what to ask. It’s educational,
              not a diagnosis, and your answers aren’t saved.
            </p>
            <OpenGuideButton className="inline-block bg-[#0B1D36] text-white px-6 py-3 text-sm font-semibold">
              Start the quiz
            </OpenGuideButton>
          </div>
        </section>

        <section className="py-16 px-6 bg-white" aria-labelledby="spanish-heading">
          <div className="max-w-3xl mx-auto">
            <h2 id="spanish-heading" className={H2}>Spanish-speaking care, including for Broward families</h2>
            <div className={BODY}>
              <p>
                You should be able to talk about how you feel in the language that comes naturally. Our Medical
                Director, Dr. Jacob Silverstone, is a native Mexican Spanish speaker, and our team offers
                Spanish-speaking care from your first call through your sessions — whether you are driving down from
                Hallandale, Hollywood, Fort Lauderdale, or farther north.
              </p>
              <p>
                ¿Prefiere leer en español? Visite nuestra{" "}
                <Link href="/es" className={A}>página en español</Link>.
              </p>
            </div>
          </div>
        </section>

        <section className="py-16 px-6" aria-labelledby="visit-heading">
          <div className="max-w-3xl mx-auto">
            <h2 id="visit-heading" className={H2}>Arriving from Broward: parking and directions</h2>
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
                Look for the Serena Hotel Offices — not “Aventura Medical Center.” Nearby construction can make the
                approach confusing if you are coming south on I-95 or US-1 for the first time. We share the parking
                garage with the hotel:
              </p>
            </div>
            <ul className="list-disc pl-6 mt-4 space-y-2 text-lg text-[#444] leading-relaxed">
              <li>Park on the 4th or 5th floor of the garage.</li>
              <li>Take the Offices elevator (not the Hotel one) to the 10th floor.</li>
              <li>Turn right as you exit. Our suite is just down the hallway on the right.</li>
              <li>Please arrive about 15 minutes early so you can settle in without rushing.</li>
            </ul>
            <p className="text-[#444] text-lg leading-relaxed mt-6">
              Our office is open Monday through Friday, 9:00 AM to 5:00 PM. A map, a photo of the building, and a
              copyable set of parking notes are on the{" "}
              <Link href="/location" className={A}>location page</Link>.
            </p>
            <div className="mt-6 grid grid-cols-2 gap-3 max-w-sm">
              <CallLink className="block text-center border border-[#0B1D36] text-[#0B1D36] px-6 py-3 text-sm font-semibold" />
              <TextLink className="block text-center border border-[#0B1D36] text-[#0B1D36] px-6 py-3 text-sm font-semibold" />
            </div>
          </div>
        </section>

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

        <section className="py-16 px-6">
          <div className="max-w-3xl mx-auto">
            <CrisisNote />
            <div className="bg-[#0B1D36] text-white rounded-xl p-8 text-center">
              <h2 className="font-serif text-2xl md:text-3xl font-bold mb-3">Ready to ask your questions?</h2>
              <p className="text-white/85 leading-relaxed mb-6">
                Book a free consultation*, or call or text us. We’ll listen first — whether you’re coming from
                Hallandale, Hollywood, Fort Lauderdale, or farther into Broward.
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
