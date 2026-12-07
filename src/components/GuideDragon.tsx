"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { CLINIC_PHONE_DISPLAY, CLINIC_SMS_HREF, CLINIC_TEL_HREF } from "@/components/ClinicContact";

/**
 * Friendly guide character (Dr. Agon) + short educational self-check.
 *
 * Compliance notes (Florida medical advertising rules):
 *  - Dr. Agon is a cartoon guide only, not a real doctor. He never speaks about his own
 *    experience, never claims anyone was helped (no “ketamine helped me”), and there are
 *    no testimonials or outcome claims. Wording uses “may help.”
 *  - Answers live only in React state in this window. Nothing is stored (no cookies,
 *    localStorage, or sessionStorage), sent to a server, or tracked as an analytics event.
 *  - The result is educational and non-diagnostic. The only way health details leave the
 *    page is if the visitor chooses to type them into the existing contact form.
 */

export const OPEN_GUIDE_EVENT = "rewired:open-guide";

/** Button that opens the guide from anywhere on the page. */
export function OpenGuideButton({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <button
      type="button"
      className={className}
      onClick={() => window.dispatchEvent(new Event(OPEN_GUIDE_EVENT))}
    >
      {children}
    </button>
  );
}

/** Simple, calm cartoon dragon drawn in code. Decorative only. */
export function DragonIcon({ size = 64, className }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      role="presentation"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      {/* tail */}
      <path d="M30 96 C10 98 6 80 16 74 C12 86 22 88 34 84 Z" fill="#B28F55" />
      {/* wing */}
      <path d="M44 70 C28 56 22 40 26 28 C38 34 52 46 58 64 Z" fill="#0B1D36" opacity="0.88" />
      {/* back spikes */}
      <path d="M40 62 L34 52 L48 56 Z M52 56 L48 45 L60 52 Z" fill="#0B1D36" />
      {/* body */}
      <ellipse cx="62" cy="82" rx="30" ry="27" fill="#C9A66B" />
      {/* belly */}
      <ellipse cx="68" cy="88" rx="17" ry="18" fill="#F6E7C8" />
      {/* feet */}
      <ellipse cx="54" cy="108" rx="10" ry="5" fill="#B28F55" />
      <ellipse cx="80" cy="108" rx="10" ry="5" fill="#B28F55" />
      {/* head, turned toward a 3/4–front view so both eyes show */}
      <circle cx="64" cy="45" r="26" fill="#C9A66B" />
      {/* horns */}
      <path d="M48 27 L42 10 L58 25 Z" fill="#0B1D36" />
      <path d="M74 24 L86 9 L88 27 Z" fill="#0B1D36" />
      {/* two clearly visible eyes (whites, pupils, highlights) — left slightly smaller for 3/4 */}
      <ellipse cx="52" cy="42" rx="7.4" ry="8.2" fill="#fff" />
      <circle cx="53.2" cy="43.4" r="4.4" fill="#0B1D36" />
      <circle cx="55" cy="41.6" r="1.6" fill="#fff" />
      <path d="M45 34 Q52 30.5 59 34" stroke="#0B1D36" strokeWidth="2.1" fill="none" strokeLinecap="round" />
      <ellipse cx="76" cy="41" rx="8" ry="8.6" fill="#fff" />
      <circle cx="75.2" cy="42.4" r="4.6" fill="#0B1D36" />
      <circle cx="77" cy="40.6" r="1.7" fill="#fff" />
      <path d="M68 33 Q76 29.5 84 33" stroke="#0B1D36" strokeWidth="2.1" fill="none" strokeLinecap="round" />
      {/* muzzle sits below the eyes so it never covers them */}
      <ellipse cx="66" cy="59" rx="15" ry="10" fill="#E3C88F" />
      <circle cx="60" cy="57" r="1.8" fill="#0B1D36" opacity="0.7" />
      <circle cx="72" cy="57" r="1.8" fill="#0B1D36" opacity="0.7" />
      {/* small, kind smile */}
      <path d="M56 65 Q66 72 76 65" stroke="#0B1D36" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      {/* simple navy/gold stethoscope around the neck, hanging to the chest */}
      <path
        d="M50 68 Q62 80 78 70"
        stroke="#0B1D36"
        strokeWidth="2.6"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M78 70 Q88 80 84 96"
        stroke="#0B1D36"
        strokeWidth="2.6"
        fill="none"
        strokeLinecap="round"
      />
      <circle cx="84" cy="101" r="6.5" fill="#C9A66B" stroke="#0B1D36" strokeWidth="1.8" />
      <circle cx="84" cy="101" r="2.6" fill="#F6E7C8" stroke="#0B1D36" strokeWidth="1.2" />
    </svg>
  );
}

/** Tiny gold/orange flame for the launcher puff. Decorative only. */
function FlamePuff({ puffing }: { puffing: boolean }) {
  return (
    <svg
      viewBox="0 0 32 40"
      role="presentation"
      aria-hidden="true"
      focusable="false"
      className={`agon-flame ${puffing ? "is-puffing" : ""}`}
    >
      <path d="M16 38 C7 28 8 16 16 2 C24 16 25 28 16 38 Z" fill="#E39B2E" />
      <path d="M16 34 C10 26 11 18 16 8 C21 18 22 26 16 34 Z" fill="#F4C56A" />
      <path d="M16 28 C13 23 13.5 19 16 14 C18.5 19 19 23 16 28 Z" fill="#FBE7B0" />
    </svg>
  );
}

type Option = { value: string; label: string };
type Question = { id: string; prompt: string; hint?: string; options: Option[] };

const QUESTIONS: Question[] = [
  {
    id: "focus",
    prompt: "What feels heaviest right now?",
    hint: "Pick the one that fits best. There are no wrong answers.",
    options: [
      { value: "depression", label: "Low mood or depression" },
      { value: "anxiety", label: "Anxiety or constant worry" },
      { value: "ptsd", label: "Trauma or PTSD" },
      { value: "pain", label: "Chronic pain" },
      { value: "unsure", label: "I’m not sure yet" },
    ],
  },
  {
    id: "meds",
    prompt: "Have you tried medication for this?",
    options: [
      { value: "none", label: "Not yet" },
      { value: "one", label: "Yes, one or two medications" },
      { value: "many", label: "Yes, several, and I still feel stuck" },
      { value: "skip", label: "I’d rather not say" },
    ],
  },
  {
    id: "interest",
    prompt: "What are you most interested in exploring?",
    options: [
      { value: "beyond-daily", label: "An option besides taking a daily medication long-term" },
      { value: "iv", label: "IV ketamine" },
      { value: "spravato", label: "Spravato nasal spray" },
      { value: "unsure", label: "I’m not sure yet — I’d like to understand the options" },
    ],
  },
  {
    id: "cost",
    prompt: "How do you feel about cost and insurance?",
    options: [
      { value: "worried", label: "It worries me a lot" },
      { value: "some", label: "I have some questions" },
      { value: "fine", label: "It’s not my main concern" },
    ],
  },
];

const linkClass = "font-semibold text-[#0B1D36] underline underline-offset-2 hover:text-[#7A6548]";

function ResultNotes({ answers, onNavigate }: { answers: Record<string, string>; onNavigate: () => void }) {
  const notes: ReactNode[] = [];

  if (answers.meds === "one" || answers.meds === "many") {
    notes.push(
      <li key="meds">
        Trying medication and still feeling stuck is more common than people think, and it isn’t a personal failing.
        Ketamine therapy is one option some people choose to talk through with a clinician.
      </li>,
    );
  } else if (answers.meds === "none") {
    notes.push(
      <li key="meds">
        You haven’t tried medication yet, so your first step may be talking with a prescriber about the full range of
        options. Our team can help you think through where ketamine therapy might fit, if at all.
      </li>,
    );
  }

  if (answers.interest === "spravato") {
    notes.push(
      <li key="interest">
        Spravato is FDA-approved for treatment-resistant depression in adults. You can{" "}
        <Link href="/services/spravato" onClick={onNavigate} className={linkClass}>
          read about Spravato here
        </Link>
        .
      </li>,
    );
  } else if (answers.interest === "iv") {
    notes.push(
      <li key="interest">
        IV ketamine is used off-label for mental health conditions, and our team explains what that means before
        anything is scheduled. You can{" "}
        <Link href="/services/ketamine-infusion" onClick={onNavigate} className={linkClass}>
          read about IV ketamine here
        </Link>
        .
      </li>,
    );
  } else if (answers.interest === "beyond-daily") {
    notes.push(
      <li key="interest">
        Looking for an option besides a daily pill is a common reason people ask about ketamine therapy. IV ketamine
        and Spravato are given in scheduled clinic visits, not as a daily medication. That structure may help some
        people, but we can’t promise that anyone will be able to reduce or stop their current medicines. That’s a
        conversation to have with your prescriber. You can also read about{" "}
        <Link href="/services/iv-ketamine-vs-spravato" onClick={onNavigate} className={linkClass}>
          IV ketamine versus Spravato
        </Link>
        .
      </li>,
    );
  } else {
    notes.push(
      <li key="interest">
        Here is a plain-language look at{" "}
        <Link href="/services/iv-ketamine-vs-spravato" onClick={onNavigate} className={linkClass}>
          IV ketamine versus Spravato
        </Link>
        . Whether either is appropriate is a conversation for you and a clinician.
      </li>,
    );
  }

  if (answers.cost === "worried" || answers.cost === "some") {
    notes.push(
      <li key="cost">
        Cost is a fair thing to ask about up front. Your first consultation is free, and Spravato may be covered by
        some insurance plans (coverage varies and isn’t guaranteed). See{" "}
        <Link href="/services/ketamine-insurance" onClick={onNavigate} className={linkClass}>
          insurance
        </Link>{" "}
        and{" "}
        <Link href="/services/ketamine-therapy-cost" onClick={onNavigate} className={linkClass}>
          cost
        </Link>{" "}
        information.
      </li>,
    );
  }

  return <ul className="list-disc pl-5 space-y-3 text-[#444] leading-relaxed">{notes}</ul>;
}

export default function GuideDragon() {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(-1); // -1 intro, 0..n-1 questions, n result
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [bubbleVisible, setBubbleVisible] = useState(true);
  const [puffing, setPuffing] = useState(false);
  const puffCountRef = useRef(0);

  const dialogRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);

  const total = QUESTIONS.length;
  const onResult = step === total;
  const question = step >= 0 && step < total ? QUESTIONS[step] : null;

  const openGuide = useCallback(() => {
    returnFocusRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setStep(-1);
    setAnswers({});
    setOpen(true);
  }, []);

  const closeGuide = useCallback(() => {
    setOpen(false);
    setStep(-1);
    setAnswers({});
  }, []);

  // Let other buttons on the page open the guide.
  useEffect(() => {
    window.addEventListener(OPEN_GUIDE_EVENT, openGuide);
    return () => window.removeEventListener(OPEN_GUIDE_EVENT, openGuide);
  }, [openGuide]);

  // Modal behavior: lock scroll, Escape to close, keep Tab inside, restore focus.
  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        e.preventDefault();
        closeGuide();
        return;
      }
      if (e.key !== "Tab" || !dialogRef.current) return;
      const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;
      if (e.shiftKey && (active === first || active === headingRef.current)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && active === last) {
        e.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);
    const returnTo = returnFocusRef.current;
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      returnTo?.focus();
    };
  }, [open, closeGuide]);

  // Move focus to the heading whenever the step changes so screen readers announce it.
  useEffect(() => {
    if (open) headingRef.current?.focus();
  }, [open, step]);


  // Cute flame puff on the launcher: first at ~3s, then every 10–12s, at most 4 times.
  // Fully skipped when the visitor prefers reduced motion.
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let cancelled = false;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const MAX_PUFFS = 4;
    const PUFF_MS = 1150;

    function puff() {
      if (cancelled || puffCountRef.current >= MAX_PUFFS) return;
      puffCountRef.current += 1;
      setPuffing(true);
      timers.push(
        setTimeout(() => {
          if (!cancelled) setPuffing(false);
        }, PUFF_MS),
      );
    }

    function schedule(delay: number) {
      timers.push(
        setTimeout(() => {
          if (cancelled || puffCountRef.current >= MAX_PUFFS) return;
          puff();
          if (puffCountRef.current < MAX_PUFFS) {
            schedule(10000 + Math.random() * 2000);
          }
        }, delay),
      );
    }

    schedule(3000);

    return () => {
      cancelled = true;
      timers.forEach(clearTimeout);
    };
  }, []);

  const progress = question ? `Question ${step + 1} of ${total}` : null;

  return (
    <>
      {/*
        Launcher sits above the mobile sticky Call/Text bar (~5.5rem tall) so it never covers it.
        bottom-[7.25rem] leaves a clear gap once Dr. Agon is larger; on desktop there is no sticky bar.
      */}
      {!open && (
        <div className="fixed right-3 bottom-[7.25rem] lg:bottom-6 lg:right-6 z-40 flex items-end gap-2 max-w-[calc(100vw-1.5rem)] pointer-events-none">
          {bubbleVisible && (
            <div className="pointer-events-auto relative bg-white border border-[#e6e0d6] shadow-md rounded-2xl px-4 py-3 w-[12.25rem] sm:w-[16.5rem] text-sm text-[#0B1D36] leading-snug">
              <button
                type="button"
                onClick={() => setBubbleVisible(false)}
                aria-label="Dismiss message"
                className="absolute -top-2 -left-2 h-6 w-6 rounded-full bg-[#0B1D36] text-white text-xs leading-none"
              >
                <span aria-hidden="true">×</span>
              </button>
              <p className="font-semibold pr-1 sm:hidden">Take my 1-minute quiz, and I’ll guide you!</p>
              <p className="font-semibold pr-1 hidden sm:block">
                Hi, I’m Dr. Agon! Take my 1-minute quiz, and I’ll guide you.
              </p>
              <button
                type="button"
                onClick={openGuide}
                className="mt-2.5 w-full bg-[#C9A66B] text-[#0B1D36] py-2 px-3 text-sm font-semibold"
              >
                Start the quiz
              </button>
            </div>
          )}
          <button
            type="button"
            onClick={openGuide}
            aria-haspopup="dialog"
            aria-label="Open the guide with Dr. Agon. Take my 1-minute quiz, and I’ll guide you. Start the quiz."
            className="pointer-events-auto rio-wave relative overflow-visible flex items-center justify-center rounded-full bg-[#0B1D36] shadow-lg border-2 border-[#C9A66B] p-1.5 text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A66B]"
          >
            <span className="relative inline-flex overflow-visible">
              <DragonIcon size={72} className="w-16 h-16 lg:w-[4.5rem] lg:h-[4.5rem]" />
              {/* Flame sits at the mouth and puffs up and to the right, away from the bubble (left) and the sticky bar (below). */}
              <span
                className="absolute pointer-events-none"
                style={{ left: "48%", top: "42%" }}
              >
                <FlamePuff puffing={puffing} />
              </span>
            </span>
            <span className="sr-only">Dr. Agon, your guide. Start the quiz.</span>
          </button>
        </div>
      )}

      {open && (
        <div className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center bg-[#0B1D36]/70 sm:p-4">
          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="guide-title"
            className="relative w-full sm:max-w-lg max-h-[92vh] overflow-y-auto rounded-t-2xl sm:rounded-2xl bg-[#F8F5F0] text-[#1a1a1a] shadow-2xl"
          >
            <div className="flex items-start gap-3 p-5 pb-2">
              <DragonIcon size={64} className="shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold tracking-widest uppercase text-[#7A6548]">Your guide, Dr. Agon</p>
                <h2
                  id="guide-title"
                  ref={headingRef}
                  tabIndex={-1}
                  className="font-serif text-xl font-bold text-[#0B1D36] leading-snug outline-none"
                >
                  {step === -1 && "Hi, I’m Dr. Agon! Let’s see how ketamine may help you."}
                  {question && question.prompt}
                  {onResult && "Thank you for taking a moment"}
                </h2>
              </div>
              <button
                type="button"
                onClick={closeGuide}
                aria-label="Close the guide"
                className="shrink-0 h-9 w-9 rounded-full border border-[#d8d0c0] text-[#0B1D36] text-lg leading-none"
              >
                <span aria-hidden="true">×</span>
              </button>
            </div>

            <div className="px-5 pb-4">
              {step === -1 && (
                <div className="space-y-4 text-[#444] leading-relaxed">
                  <p>
                    If you’ve been feeling stuck, you’re not alone. I’ll walk you through a few short questions to
                    help you think about what to ask. There are four questions, with no right or wrong answers, and
                    you can close this at any time.
                  </p>
                  <p className="text-sm text-[#555]">
                    I’m a cartoon guide, not a real doctor, so this isn’t medical advice. Our clinicians will answer
                    your questions at your free consultation.
                  </p>
                  <button
                    type="button"
                    onClick={() => setStep(0)}
                    className="w-full bg-[#0B1D36] text-white py-3 text-sm font-semibold"
                  >
                    Let’s begin
                  </button>
                </div>
              )}

              {question && (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (answers[question.id]) setStep(step + 1);
                  }}
                >
                  <p className="text-sm text-[#7A6548] mb-3" aria-live="polite">
                    {progress}
                  </p>
                  <fieldset>
                    <legend className="sr-only">{question.prompt}</legend>
                    {question.hint && <p className="text-sm text-[#555] mb-3">{question.hint}</p>}
                    <div className="space-y-2">
                      {question.options.map((o) => {
                        const checked = answers[question.id] === o.value;
                        return (
                          <label
                            key={o.value}
                            className={`flex items-center gap-3 border rounded-lg px-4 py-3 cursor-pointer text-[#1a1a1a] ${
                              checked ? "border-[#0B1D36] bg-white ring-1 ring-[#0B1D36]" : "border-[#d8d0c0] bg-white"
                            } focus-within:outline focus-within:outline-2 focus-within:outline-[#C9A66B]`}
                          >
                            <input
                              type="radio"
                              name={`guide-${question.id}`}
                              value={o.value}
                              checked={checked}
                              onChange={() => setAnswers((a) => ({ ...a, [question.id]: o.value }))}
                              className="h-4 w-4 accent-[#0B1D36]"
                            />
                            <span>{o.label}</span>
                          </label>
                        );
                      })}
                    </div>
                  </fieldset>
                  <div className="mt-4 grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setStep(step - 1)}
                      className="border border-[#0B1D36] text-[#0B1D36] py-3 text-sm font-semibold"
                    >
                      Back
                    </button>
                    <button
                      type="submit"
                      disabled={!answers[question.id]}
                      className="bg-[#0B1D36] text-white py-3 text-sm font-semibold disabled:opacity-40"
                    >
                      {step === total - 1 ? "See what’s next" : "Next"}
                    </button>
                  </div>
                </form>
              )}

              {onResult && (
                <div className="space-y-4">
                  <p className="text-[#444] leading-relaxed">
                    Thank you for sharing. Based on your answers, ketamine therapy{" "}
                    <strong>may be worth discussing with our team</strong>. This is for education only. It isn’t a
                    diagnosis, and only a licensed clinician who knows your history can say whether it’s right for you.
                  </p>
                  <ResultNotes answers={answers} onNavigate={closeGuide} />
                  <p className="text-sm text-[#555] leading-relaxed">
                    Any change to your current medicines is something to talk through with your prescriber. If you’d
                    be more comfortable in Spanish, our team offers Spanish-speaking care. ¡Hablamos Español!
                  </p>
                  <div className="space-y-3 pt-1">
                    <Link
                      href="/#contact"
                      onClick={closeGuide}
                      className="block w-full text-center bg-[#C9A66B] text-[#0B1D36] py-3 text-sm font-semibold"
                    >
                      Free Consultation
                    </Link>
                    <div className="grid grid-cols-2 gap-3">
                      <a
                        href={CLINIC_TEL_HREF}
                        data-contact="phone"
                        className="text-center border border-[#0B1D36] text-[#0B1D36] py-3 text-sm font-semibold"
                      >
                        Call
                      </a>
                      <a
                        href={CLINIC_SMS_HREF}
                        data-contact="sms"
                        className="text-center border border-[#0B1D36] text-[#0B1D36] py-3 text-sm font-semibold"
                      >
                        Text
                      </a>
                    </div>
                    <p className="text-xs text-[#555] text-center">
                      {CLINIC_PHONE_DISPLAY}. Please leave medical details out of the contact form; we’ll talk
                      privately during your consultation.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setAnswers({});
                        setStep(-1);
                      }}
                      className="w-full text-sm font-semibold text-[#0B1D36] underline underline-offset-2"
                    >
                      Start over
                    </button>
                  </div>
                </div>
              )}
            </div>

            <div className="border-t border-[#e6e0d6] bg-white/60 px-5 py-4 text-xs text-[#555] leading-relaxed space-y-2">
              <p>
                <strong>Not medical advice.</strong> This self-check is educational and does not diagnose or treat any
                condition. Your answers stay in this window; they aren’t saved or sent anywhere.
              </p>
              <p>
                <strong>If you are in crisis or thinking about harming yourself,</strong> call or text{" "}
                <a href="tel:988" className="font-semibold underline">988</a> (Suicide &amp; Crisis Lifeline) or call{" "}
                <a href="tel:911" className="font-semibold underline">911</a>. Ketamine therapy is not emergency care.
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
