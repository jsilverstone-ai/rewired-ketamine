"use client";

import Image from "next/image";
import HeardAboutUsField from "@/components/HeardAboutUsField";
import Link from "next/link";
import Script from "next/script";
import { useState } from "react";
import { usePathname } from "next/navigation";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { CareTeamBlock, StartingPriceNote, GoogleRatingLine } from "@/components/TrustSignals";
import GuideDragon, { OpenGuideButton } from "@/components/GuideDragon";

export default function Home() {
const [openExpect, setOpenExpect] = useState<string | null>("before");
const pathname = usePathname();


  return (
   <main className="min-h-screen bg-[#F6F1E8] text-[#1a1a1a] pb-60 lg:pb-0">
{/* LocalBusiness Schema for SEO */}
<script
  type="application/ld+json"
  dangerouslySetInnerHTML={{
    __html: JSON.stringify({
      "@context": "https://schema.org",
      "@type": ["MedicalClinic", "LocalBusiness"],
      "name": "Rewired Ketamine",
"url": "https://www.rewiredketamine.com",
"image": "https://www.rewiredketamine.com/logo.png",
      "telephone": "+1-305-676-6070",
      "email": "info@rewiredketamine.com",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "2820 NE 214th St #1002",
        "addressLocality": "Aventura",
        "addressRegion": "FL",
        "postalCode": "33180",
        "addressCountry": "US"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": 25.9730993,
        "longitude": -80.1449845
      },
      "openingHoursSpecification": {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        "opens": "09:00",
        "closes": "17:00"
      },
      "priceRange": "$$",
      "description": "Rewired Ketamine offers fully guided ketamine infusion therapy in Aventura for depression, anxiety, PTSD, and chronic pain. Serving Miami, Fort Lauderdale, and South Florida."
    })
  }}
/>      
<script
  type="application/ld+json"
  dangerouslySetInnerHTML={{
    __html: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What is ketamine therapy at Rewired Ketamine in Aventura?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Rewired Ketamine is a locally owned clinic in Aventura offering fully guided ketamine sessions for people who have not gotten enough relief from usual treatments. Care is in person, with a clinical team present for the session—not a mail-order protocol."
          }
        },
        {
          "@type": "Question",
          "name": "Do you treat patients from Miami and Fort Lauderdale?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. The clinic is in Aventura and regularly sees people from Miami, North Miami Beach, Fort Lauderdale, and the rest of South Florida. If you searched “ketamine Miami” or “ketamine near me,” this is the office those searches should lead to."
          }
        },
        {
          "@type": "Question",
          "name": "Who is ketamine therapy for?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "People often come to us for treatment-resistant depression, anxiety, PTSD, OCD, chronic pain, and related concerns when usual care has not been enough. A consult and medical screening decide whether ketamine is appropriate. It is not a first-line option for everyone."
          }
        },
        {
          "@type": "Question",
          "name": "What happens during a guided infusion session?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "You are in a private treatment room with monitoring and staff nearby. Sessions are typically about an hour, with time afterward to settle before you leave with a driver. We talk through the plan before the first visit so nothing is a surprise."
          }
        },
        {
          "@type": "Question",
          "name": "How is this different from at-home or unsupervised ketamine?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "In-clinic care means dosing, monitoring, and support happen in the same room. We also offer structured at-home options when they are a fit—still with screening and follow-up, not an anonymous kit. The goal is a guided medical process."
          }
        },
        {
          "@type": "Question",
          "name": "How do I start?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Book a free consult. We review history, medications, and goals, explain off-label use and possible dissociation, and only then schedule treatment if you are a candidate. ¡Hablamos Español!"
          }
        },
        {
          "@type": "Question",
          "name": "What safety monitoring do you use?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Sessions include monitoring and a staffed recovery window. We screen for issues such as uncontrolled blood pressure, active psychosis, or unstable substance use before anyone starts. Exact steps are covered in consent."
          }
        },
        {
          "@type": "Question",
          "name": "How many sessions do people typically need?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Many people begin with a short series over a few weeks, then decide on boosters based on how they actually feel—not a fixed product calendar. Your clinician will set the plan after the consult."
          }
        }
      ]
    })
  }}
/>

<SiteHeader />
{/* ===== HERO ===== */}
<section
  id="main-content"
  className="relative pt-28 pb-32 md:pt-36 md:pb-40 px-6 overflow-hidden"
>
  {/* Optimized background image */}
          <Image
            src="/clinic.jpg"
            alt="Rewired Ketamine clinic in Aventura, Florida"
            fill
            priority
            fetchPriority="high"
            className="object-cover object-center"
            sizes="100vw"
          />

  {/* Dark overlay */}
  <div className="absolute inset-0 bg-[#0B1D36]/75 z-0"></div>

{/* Content */}
<div className="relative z-10 max-w-4xl mx-auto text-center text-white">
  <p className="text-[#C9A66B] font-semibold tracking-widest uppercase text-sm mb-4">
    Aventura • Northeast Miami-Dade
  </p>

  <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-[3.25rem] font-bold leading-tight mb-6">
    Ketamine Therapy in Miami,
    <span className="block mt-2 text-2xl sm:text-3xl md:text-4xl font-semibold text-white/90">
      at Our Clinic in Aventura
    </span>
  </h1>

  <p className="text-base md:text-lg text-white/85 max-w-2xl mx-auto leading-relaxed mb-6">
    If you’ve tried medication after medication and still feel stuck, you’re not alone. Our Aventura clinic offers fully guided IV ketamine and Spravato — care that may help with treatment-resistant depression, anxiety, PTSD, and chronic pain.
  </p>
  <p className="text-sm md:text-base text-white/80 max-w-2xl mx-auto leading-relaxed mb-6">
    Worried about cost? Your first consultation is free, and{" "}
    <Link href="/services/ketamine-insurance" className="text-[#C9A66B] font-semibold underline underline-offset-2">
      Spravato may be covered by insurance
    </Link>
    .
  </p>

<Link
  href={pathname === "/" ? "/es#bienvenida" : `/es${pathname}`}
  className="inline-block text-[#C9A66B] font-bold text-lg hover:underline"
>
  ¡Hablamos Español!
</Link>
<div className="mt-8 w-full max-w-sm mx-auto flex flex-col gap-3">
  <Link
    href="/#contact"
    className="block w-full text-center bg-[#C9A66B] text-[#0B1D36] px-6 py-3 text-sm font-semibold"
  >
    Free Consultation
  </Link>
  <div className="grid grid-cols-2 gap-3">
    <a
      href="tel:+13056766070"
      data-contact="phone"
      className="block w-full text-center border border-white/70 text-white px-6 py-3 text-sm font-semibold"
    >
      Call
    </a>
    <a
      href="sms:+13056766070"
      data-contact="sms"
      className="block w-full text-center border border-white/70 text-white px-6 py-3 text-sm font-semibold"
    >
      Text
    </a>
  </div>
</div>
</div>
</section>

      <section className="py-16 px-6 bg-[#F8F5F0]" aria-labelledby="miami-heading">
        <div className="max-w-3xl mx-auto">
          <h2 id="miami-heading" className="font-serif text-3xl md:text-4xl font-bold text-[#0B1D36] mb-6 text-center">
            A ketamine clinic in Aventura, serving Miami and Miami-Dade
          </h2>
          <div className="text-[#444] text-lg leading-relaxed space-y-5">
            <p>
              Rewired Ketamine is in Aventura, at the northern end of Miami-Dade County, just south of the Broward County line. People come to us from Miami, North Miami, Miami Beach, and the rest of Miami-Dade, as well as from Fort Lauderdale and other parts of Broward.
            </p>
            <p>
              If you were searching for a{" "}
              <Link href="/location" className="text-[#C9A66B] font-semibold hover:underline">
                ketamine clinic in Miami
              </Link>
              , this is our office — in Aventura, with in-person, fully guided sessions. You will need someone to drive you home after each visit. Parking, arrival instructions, and a map are on our{" "}
              <Link href="/location" className="text-[#C9A66B] font-semibold hover:underline">
                location page
              </Link>
              .
            </p>
            <p>
              Not sure what to expect? Read our{" "}
              <Link href="/ketamine-therapy-miami" className="text-[#C9A66B] font-semibold hover:underline">
                guide to ketamine therapy in Miami
              </Link>{" "}
              — IV ketamine versus Spravato, who may be a candidate, how cost and insurance work, and what a first visit looks like.
            </p>
          </div>
        </div>
      </section>
      
{/* ===== TRUST BAR ===== */}
<section className="bg-[#0B1D36] py-6">
  <div className="max-w-6xl mx-auto px-6 flex flex-wrap justify-center gap-x-10 gap-y-3 text-center text-white/90 text-sm md:text-base">
    <span>Locally owned Aventura clinic</span>
    <span>Fully guided sessions available</span>
    <span>Serving Miami & South Florida</span>
    <span>¡Hablamos Español!</span>
  </div>
</section>
<StartingPriceNote lang="en" />
<CareTeamBlock lang="en" />
{/* Am I a candidate */}
<section className="py-20 px-6 bg-white">
  <div className="max-w-3xl mx-auto">
    <p className="text-[#C9A66B] text-sm font-semibold tracking-widest uppercase mb-3 text-center">
      A simple starting point
    </p>
    <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#0B1D36] text-center mb-6">
      Is ketamine therapy worth exploring?
    </h2>
    <p className="text-[#555] text-center max-w-2xl mx-auto mb-10 leading-relaxed">
      This is not intended as a diagnosis. Use this as a checklist to help you book a free consultation* at our Aventura clinic.
    </p>

    <ul className="space-y-4 text-[#444] text-lg leading-relaxed">
      <li className="border-b border-[#eee] pb-4">Have you tried traditional treatment and still do not feel enough relief, or are you looking for alternative care?</li>
      <li className="border-b border-[#eee] pb-4">Is depression, anxiety, PTSD, or related symptoms affecting your quality of life?</li>
      <li className="border-b border-[#eee] pb-4"> Do you want medically supervised care, not a one-size-fits-all program?</li>
      <li className="border-b border-[#eee] pb-4"> Are fully guided sessions appealing to you, or do you want that option?</li>
      <li className="pb-2">Do you prefer a locally owned clinic in Aventura serving Miami and South Florida?</li>
    </ul>

    <div className="text-center mt-10">
      <OpenGuideButton className="mb-4 inline-block border border-[#0B1D36] text-[#0B1D36] px-6 py-3 text-sm font-semibold hover:bg-[#0B1D36] hover:text-white transition-colors">
        Take the 1-minute guided self-check
      </OpenGuideButton>
      <br />
      <Link
        href="/#contact"
        className="inline-block bg-[#C9A66B] text-[#0B1D36] px-8 py-3 text-sm font-semibold"
      >
        Book a Free Consultation
      </Link>
      <p className="text-sm text-[#666] mt-4">
        Or <a href="tel:+13056766070" data-contact="phone" className="text-[#0B1D36] underline">call</a> or <a href="sms:+13056766070" data-contact="sms" className="text-[#0B1D36] underline">text</a> (305) 676-6070
      </p>
    </div>
  </div>
</section>
{/* What to expect */}
<section className="py-20 px-6 bg-[#F6F1E8]">
  <div className="max-w-3xl mx-auto">
    <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#0B1D36] text-center mb-10">
      What to expect
    </h2>

    <div className="divide-y divide-[#e6e0d6] border-y border-[#e6e0d6]">
      {[
        {
          id: "before",
          title: "Before your visit",
          body: "We start with a conversation and clinical review. Arrive about 15 minutes early so you can park, check in, and settle in without rushing. Fully guided sessions are available if you want extra support.",
        },
        {
          id: "during",
          title: "During a session",
          body: "Sessions are monitored in a private, calm setting. Rooms can be adjusted for light, sound, and comfort. Your plan is individualized — there is not one standard experience for every person.",
        },
        {
          id: "after",
          title: "After a session",
          body: "Plan time to rest and reorient before leaving. Some people notice shifts quickly; others need more time. We stay available with clear next steps and integration support when helpful.",
        },
      ].map((item) => (
        <div key={item.id}>
          <button
            type="button"
            className="w-full flex items-center justify-between py-5 text-left"
            onClick={() => setOpenExpect(openExpect === item.id ? null : item.id)}
            aria-expanded={openExpect === item.id}
          >
            <span className="font-serif text-xl text-[#0B1D36]">{item.title}</span>
            <span className="text-[#C9A66B] text-2xl leading-none">
              {openExpect === item.id ? "−" : "+"}
            </span>
          </button>
          {openExpect === item.id && (
            <p className="pb-5 text-[#555] leading-relaxed">{item.body}</p>
          )}
        </div>
      ))}
    </div>
  </div>
</section>
      <section className="py-12 px-6 bg-white">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-lg text-[#444] leading-relaxed mb-4">
            Guided ketamine therapy in Aventura for patients from Miami and Fort Lauderdale. In-clinic IV ketamine and Spravato (REMS) at our Aventura office. Fully guided sessions are available. ¡Hablamos Español!
          </p>
          <p className="text-lg text-[#444] leading-relaxed">
            See{" "}
            <Link href="/services" className="text-[#C9A66B] font-semibold hover:underline">
              our services
            </Link>{" "}
            or{" "}
            <Link href="/location" className="text-[#C9A66B] font-semibold hover:underline">
              location and parking
            </Link>
            .
          </p>
        </div>
      </section>
      {/* FAQ Section */}
      <section className="py-16 bg-[#F6F1E8]">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-10">
            Frequently Asked Questions
          </h2>

          <div className="faq-list space-y-8">
            <div>
              <h3 className="text-lg font-semibold mb-2">
                What is ketamine therapy at Rewired Ketamine in Aventura?
              </h3>
              <p className="text-slate-600">
                Rewired Ketamine is a locally owned clinic in Aventura offering fully guided ketamine sessions for people who have not gotten enough relief from usual treatments. Care is in person, with a clinical team present for the session—not a mail-order protocol.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-2">
                Do you treat patients from Miami and Fort Lauderdale?
              </h3>
              <p className="text-slate-600">
                Yes. The clinic is in Aventura and regularly sees people from Miami, North Miami Beach, Fort Lauderdale, and the rest of South Florida. If you searched “ketamine Miami” or “ketamine near me,” this is the office those searches should lead to.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-2">
                Who is ketamine therapy for?
              </h3>
              <p className="text-slate-600">
                People often come to us for treatment-resistant depression, anxiety, PTSD, OCD, chronic pain, and related concerns when usual care has not been enough. A consult and medical screening decide whether ketamine is appropriate. It is not a first-line option for everyone.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-2">
                What happens during a guided infusion session?
              </h3>
              <p className="text-slate-600">
                You are in a private treatment room with monitoring and staff nearby. Sessions are typically about an hour, with time afterward to settle before you leave with a driver. We talk through the plan before the first visit so nothing is a surprise.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-2">
                How is this different from at-home or unsupervised ketamine?
              </h3>
              <p className="text-slate-600">
                In-clinic care means dosing, monitoring, and support happen in the same room. We also offer structured at-home options when they are a fit—still with screening and follow-up, not an anonymous kit. The goal is a guided medical process.
              </p>
            </div>
                        <div>
              <h3 className="text-lg font-semibold mb-2">
                Do you offer Spravato?
              </h3>
              <p className="text-slate-600">
                Yes. Rewired Ketamine is a REMS-certified clinic in Aventura offering Spravato (esketamine nasal spray) for treatment-resistant depression. It is given in the office under observation and is different from IV ketamine. See{" "}
                <Link href="/services/spravato" className="text-[#C9A66B] font-semibold hover:underline">
                  Spravato
                </Link>{" "}
                for how visits and insurance work. ¡Hablamos Español!
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-2">
                How do I start?
              </h3>
              <p className="text-slate-600">
                Book a free consult. We review history, medications, and goals, explain off-label use and possible dissociation, and only then schedule treatment if you are a candidate. ¡Hablamos Español!
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-2">
                What safety monitoring do you use?
              </h3>
              <p className="text-slate-600">
                Sessions include monitoring and a staffed recovery window. We screen for issues such as uncontrolled blood pressure, active psychosis, or unstable substance use before anyone starts. Exact steps are covered in consent.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-2">
                How many sessions do people typically need?
              </h3>
              <p className="text-slate-600">
                Many people begin with a short series over a few weeks, then decide on boosters based on how they actually feel—not a fixed product calendar. Your clinician will set the plan after the consult.
              </p>
            </div>
          </div>
        </div>
      </section>

{/* ===== HOW WE HELP ===== */}
<section id="how-we-help" className="py-24 px-6">
  <div className="max-w-6xl mx-auto">
    <div className="text-center mb-16">
<h2 className="font-serif text-4xl md:text-5xl font-bold text-[#0B1D36] mb-5">How We Help</h2>
      <p className="text-xl text-[#555] max-w-3xl mx-auto">
        At our Aventura ketamine clinic, we offer fully guided sessions designed with care for people living with depression, anxiety, PTSD, and chronic pain — care that may help.
      </p>
    </div>

<div className="help-grid">
<div>
        <h3 className="text-2xl font-semibold text-[#0B1D36] mb-4">Guided Sessions Available</h3>
        <p className="text-[#555] leading-relaxed">
          Every ketamine infusion is carefully supervised and guided by our clinical team so you feel safe and supported the entire time.
        </p>
      </div>
<div>
        <h3 className="text-2xl font-semibold text-[#0B1D36] mb-4">Hands-On Integration</h3>
        <p className="text-[#555] leading-relaxed">
          Our integration team works with you after each session to help you process your experience and decide on next steps.
        </p>
      </div>
<div>
        <h3 className="text-2xl font-semibold text-[#0B1D36] mb-4">Personalized Care</h3>
        <p className="text-[#555] leading-relaxed">
          Treatment plans tailored to you — whether you’re seeking relief from depression, anxiety, PTSD, chronic pain, or other conditions in South Florida.
        </p>
      </div>
    </div>
  </div>
</section>

{/* ===== EXPERIENCE ===== */}
<section id="experience" className="py-24 px-6 bg-[#F8F5F0]">
  <div className="max-w-3xl mx-auto text-center">
    <h2 className="text-4xl md:text-5xl font-bold text-[#0B1D36] mb-8">The Experience</h2>
    <p className="text-xl text-[#444] mb-8">Your comfort comes first.</p>
    <p className="text-lg text-[#555] mb-6 leading-relaxed">
      Every treatment space at our Aventura ketamine clinic is thoughtfully designed so you can create the exact environment that helps you feel safe and at ease. Prefer soft natural light or complete darkness? Quiet stillness, gentle music, or a television? We offer every combination so the room truly becomes <em>your</em> personal space.
    </p>
    <p className="text-lg text-[#555] leading-relaxed">
      Comfortable recliners, private rooms, and a caring team focused entirely on you. We offer fully guided sessions and stay by your side through integration, with follow-up support after your visit.
    </p>
    <p className="text-lg text-[#555] leading-relaxed mt-6">
      Our clinic is in Aventura and serves patients throughout Miami-Dade and South Florida. See{" "}
      <Link href="/location" className="text-[#C9A66B] font-semibold hover:underline">how to get here</Link>.
    </p>
  </div>
</section>

{/* ===== GOOGLE REVIEWS ===== */}
<section className="pt-20 px-6 pb-60 lg:pb-20 bg-white" aria-labelledby="google-reviews-heading">
  <div className="max-w-6xl mx-auto">
    <div className="text-center mb-10">
      <h2 id="google-reviews-heading" className="font-serif text-3xl md:text-4xl font-bold text-[#0B1D36] mb-4">
        What patients say on Google
      </h2>
      <GoogleRatingLine lang="en" />
    </div>

    {/* Same Elfsight Google Reviews widget as before PR #12 (app ID 00d35db3-…). Lazy-loaded: Next.js Script after the page is idle, plus Elfsight first-activity lazy init. No review filter is configured. */}
    <Script src="https://elfsightcdn.com/platform.js" strategy="lazyOnload" />
    <div
      className="elfsight-app-00d35db3-e7e4-417e-8a0b-dbc5664993a2"
      data-elfsight-app-lazy="first-activity"
    ></div>

    <div className="text-center mt-10">
      <a
        href="https://www.google.com/maps/place/Rewired+Ketamine/@25.9730993,-80.1475594,17z/data=!3m1!4b1!4m6!3m5!1s0x88d9ad36917b816d:0x35046cce92dab559!8m2!3d25.9730993!4d-80.1449845!16s%2Fg%2F11srrh9xgl?entry=ttu"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 text-[#0B1D36] font-semibold hover:text-[#C9A66B] transition"
      >
        Read all reviews on Google
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
        </svg>
      </a>
      <p className="text-sm text-[#555] mt-4 max-w-xl mx-auto">
        Individual experiences vary. Results are not guaranteed.
      </p>
    </div>
  </div>
</section>

      {/* ===== FINAL CTA + CONTACT FORM ===== */}
      <section id="contact" className="py-28 px-6 bg-[#0B1D36] text-white">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to take the first step?</h2>
            <p className="text-xl text-white/80">
              Book a free consultation*. No pressure — just honest answers and a clear path forward.
            </p>
          </div>

          <form 
            action="https://formspree.io/f/mkjwgjzj" 
            method="POST"
            className="bg-white rounded-2xl p-8 md:p-10 text-[#1a1a1a] shadow-xl"
          >
            <input type="hidden" name="_next" value="https://rewiredketamine.com/thank-you" />
            <div className="grid md:grid-cols-2 gap-5 mb-5">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-[#0B1D36] mb-1.5">Full Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  autoComplete="name"
                  required
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#C9A66B] focus:border-transparent"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-[#0B1D36] mb-1.5">Phone *</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  autoComplete="tel"
                  required
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#C9A66B] focus:border-transparent"
                  placeholder="(305) 000-0000"
                />
              </div>
            </div>

            <div className="mb-6">
              <label htmlFor="email" className="block text-sm font-medium text-[#0B1D36] mb-1.5">Email *</label>
              <input
                type="email"
                id="email"
                name="email"
                autoComplete="email"
                required
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#C9A66B] focus:border-transparent"
                placeholder="you@example.com"
              />
            </div>

            <HeardAboutUsField lang="en" />

            <div className="mb-6">
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  name="sms_consent"
                  required
                  className="mt-1 h-4 w-4 rounded border-gray-300 text-[#C9A66B] focus:ring-[#C9A66B]"
                />
                <span className="text-sm text-[#444] leading-relaxed">
                  By submitting this form I agree to receive text messages from Rewired Ketamine
                </span>
              </label>
            </div>

            <button
              type="submit"
              className="w-full bg-[#C9A66B] text-[#0B1D36] font-bold py-4 rounded-full text-lg hover:bg-[#0B1D36] hover:text-white transition"
            >
              Request Free Consultation
            </button>

            <p className="text-center text-sm text-gray-500 mt-4">
              We’ll respond within 1 business day.
            </p>
          </form>

          <div className="mt-14 flex flex-col items-center gap-5 text-white/90 text-center">
            <a href="https://www.google.com/maps/place/Rewired+Ketamine/@25.9730993,-80.1475594,17z/data=!3m1!4b1!4m6!3m5!1s0x88d9ad36917b816d:0x35046cce92dab559!8m2!3d25.9730993!4d-80.1449845!16s%2Fg%2F11srrh9xgl?entry=ttu&g_ep=EgoyMDI2MDgwNC4wIKXMDSoASAFQAw%3D%3D" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-[#C9A66B] transition">
              <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <span>2820 NE 214th St #1002, Aventura, FL 33180</span>
            </a>

            <a href="mailto:info@rewiredketamine.com" className="flex items-center gap-3 hover:text-[#C9A66B] transition">
              <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <span>info@rewiredketamine.com</span>
            </a>

            <a href="tel:+13056766070" data-contact="phone" className="flex items-center gap-3 font-semibold hover:text-[#C9A66B] transition">
              <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              <span>Call (305) 676-6070</span>
            </a>
            <a href="sms:+13056766070" data-contact="sms" className="flex items-center gap-3 font-semibold hover:text-[#C9A66B] transition">
              <span>Text (305) 676-6070</span>
            </a>
          </div>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <SiteFooter />
      {/* Sticky mobile CTA */}
<GuideDragon />
<div className="fixed bottom-0 left-0 right-0 z-50 lg:hidden border-t border-[#e6e0d6] bg-[#F6F1E8]/90 backdrop-blur-sm">
  <div className="max-w-lg mx-auto px-4 py-3 grid grid-cols-3 gap-2">
    <a
      href="tel:+13056766070"
      data-contact="phone"
      className="text-center border border-[#0B1D36] text-[#0B1D36] py-3 text-sm font-semibold"
    >
      Call
    </a>
    <a
      href="sms:+13056766070"
      data-contact="sms"
      className="text-center border border-[#0B1D36] text-[#0B1D36] py-3 text-sm font-semibold"
    >
      Text
    </a>
    <Link
      href="/#contact"
      className="text-center bg-[#C9A66B] text-[#0B1D36] py-3 text-sm font-semibold"
    >
      Free Consultation
    </Link>
  </div>
</div>
    </main>
  );
}

