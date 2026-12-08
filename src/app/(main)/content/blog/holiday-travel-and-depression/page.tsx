import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  "headline": "Holiday Travel and Depression: Protecting Sleep and Routine in December",
  "description": "December travel can disrupt sleep, medication timing, and routine, and add family stress. Practical ways to protect your mood, plus 988 if you need help now.",
  "mainEntityOfPage": "https://www.rewiredketamine.com/content/blog/holiday-travel-and-depression",
  "url": "https://www.rewiredketamine.com/content/blog/holiday-travel-and-depression",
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
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">Holiday Travel and Depression: Protecting Sleep and Routine in December</h1>
          <p className="text-xl text-white/85 max-w-2xl mx-auto mb-8">
            Airports, late nights, and family gatherings can unsettle a mood that was barely holding steady. Here is how to plan around that.
          </p>
          <p className="text-[#C9A66B] font-bold text-lg md:text-xl"><Link href="/es/content/blog/holiday-travel-and-depression" className="hover:underline">¡Hablamos Español!</Link></p>
        </div>
      </section>

      <section className="py-20 px-6">
        <div className="max-w-3xl mx-auto">
          <div className="text-[#444] space-y-5 text-lg leading-relaxed">
            <p>
              December travel is often packed into a few short weeks: flights, time changes, house guests, or a long drive to see family. For someone living with <Link href="/treatments/depression" className={A}>depression</Link>, that disruption is not only inconvenient. Sleep slips, meals get irregular, medications can be taken late, and old family patterns can come back all at once.
            </p>
            <p>
              This is not a reason to avoid every trip. It is a reason to treat the trip as part of your care, not as a break from it.
            </p>
          </div>

          <h2 className="text-2xl md:text-3xl font-bold text-[#0B1D36] mt-14 mb-5">What often unravels first</h2>
          <div className="text-[#444] space-y-5 text-lg leading-relaxed">
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>Sleep.</strong> Early flights, late dinners, and unfamiliar beds shorten or fragment sleep, which can worsen mood the next day.</li>
              <li><strong>Routine.</strong> The ordinary anchors — a morning walk, a therapy appointment, a regular bedtime — are easy to drop when the calendar is full.</li>
              <li><strong>Medications and alcohol.</strong> Time zones and packed days make it easier to miss a dose. Alcohol at gatherings can also interfere with sleep and with some medications.</li>
              <li><strong>Family stress.</strong> Grief, conflict, or the pressure to be “fine” for the holidays can pile on top of symptoms you were already managing.</li>
            </ul>
          </div>

          <h2 className="text-2xl md:text-3xl font-bold text-[#0B1D36] mt-14 mb-5">If you already have a care plan</h2>
          <div className="text-[#444] space-y-5 text-lg leading-relaxed">
            <p>
              Talk with your psychiatrist or therapist before you leave, even briefly. Ask what to do if your sleep falls apart, if a dose is missed, or if your mood drops while you are away. Pack enough medication for the whole trip, plus a little extra, and keep it in your carry-on.
            </p>
            <p>
              If you are already receiving ketamine or Spravato, ask the clinic how to time sessions around travel. A session is not a way to “reset” a hard holiday. It still requires a medical plan, a ride home, and time to recover. Do not schedule a visit for the same day you fly if you will not have a driver or a quiet place to rest.
            </p>
          </div>

          <h2 className="text-2xl md:text-3xl font-bold text-[#0B1D36] mt-14 mb-5">If you are considering treatment this winter</h2>
          <div className="text-[#444] space-y-5 text-lg leading-relaxed">
            <p>
              Ketamine and Spravato are not a holiday quick fix. They may help some people with treatment-resistant depression after a medical evaluation, and they are not right for everyone. Starting care in December can still make sense if your symptoms are already hard to live with — but the first step is a consultation, not a last-minute session before a flight.
            </p>
            <p>
              Our <Link href="/" className={A}>clinic in Aventura</Link> serves people from Miami and the rest of Miami-Dade. The <Link href="/location" className={A}>location page</Link> has parking and arrival details, and you will need someone to drive you home after each visit.
            </p>
          </div>

          <h2 className="text-2xl md:text-3xl font-bold text-[#0B1D36] mt-14 mb-5">Small protections that travel well</h2>
          <div className="text-[#444] space-y-5 text-lg leading-relaxed">
            <ul className="list-disc pl-6 space-y-2">
              <li>Protect a sleep window as carefully as you protect a boarding time.</li>
              <li>Keep one or two ordinary habits, even in a shortened form — a short walk, a regular meal, a call with the person who knows your baseline.</li>
              <li>Decide in advance how you will leave a gathering if you need to, so you are not inventing an exit in the moment.</li>
              <li>Limit alcohol if it usually worsens your sleep or mood.</li>
            </ul>
          </div>

          <div className="bg-white border-2 border-[#7A1F1F]/40 rounded-2xl p-6 my-10">
            <h2 className="font-bold mb-3 text-lg text-[#7A1F1F]">If you are in crisis, get help today</h2>
            <ul className="space-y-2 text-[#333] text-lg leading-relaxed">
              <li><strong>Call or text <a href="tel:988" className="underline">988</a></strong> to reach the Suicide &amp; Crisis Lifeline, 24 hours a day.</li>
              <li>For help in Spanish, <strong>call 988 and press 2</strong>, or <strong>text AYUDA to 988</strong>.</li>
              <li>If you are in immediate danger, <strong>call <a href="tel:911" className="underline">911</a></strong> or go to the nearest emergency room.</li>
            </ul>
          </div>

          <p className="text-sm text-[#666] mt-12 leading-relaxed">
            This article is for general education and is not medical advice. Ketamine and Spravato are not right for everyone. A medical evaluation decides whether either is appropriate for you.
          </p>
        </div>
      </section>

      <section className="py-20 px-6 bg-[#0B1D36] text-white">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Want to talk before you travel?</h2>
          <p className="text-xl text-white/80 mb-10">Get in touch with our locally owned Aventura clinic. We can help you think through timing, rides, and whether now is the right time to start. ¡Hablamos Español!</p>
          <Link href="/#contact" className="inline-block bg-[#C9A66B] text-[#0B1D36] font-bold px-10 py-4 rounded-full text-lg hover:bg-white transition">Book a Consultation</Link>
          <p className="text-white/70 mt-6">Call <a href="tel:+13056766070" data-contact="phone" className="underline hover:text-[#C9A66B]">(305) 676-6070</a> or text <a href="sms:+13056766070" data-contact="sms" className="underline hover:text-[#C9A66B]">(305) 676-6070</a> · Aventura, FL</p>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
