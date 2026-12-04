"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { CLINIC_PHONE_DISPLAY, CLINIC_SMS_HREF, CLINIC_TEL_HREF } from "@/components/ClinicContact";

/**
 * Friendly guide character + short educational self-check.
 *
 * Compliance notes (Florida medical advertising rules):
 *  - The dragon is a guide only. It never speaks about its own experience, never claims
 *    anyone was helped, and there are no testimonials or outcome claims.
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
      {/* head */}
      <circle cx="66" cy="46" r="25" fill="#C9A66B" />
      {/* horns */}
      <path d="M50 28 L46 12 L59 24 Z" fill="#0B1D36" />
      <path d="M74 24 L84 11 L86 29 Z" fill="#0B1D36" />
      {/* snout */}
      <ellipse cx="80" cy="54" rx="13" ry="10" fill="#E3C88F" />
      <circle cx="76" cy="52" r="1.6" fill="#0B1D36" opacity="0.7" />
      <circle cx="85" cy="52" r="1.6" fill="#0B1D36" opacity="0.7" />
      {/* gentle eye + soft brow */}
      <circle cx="66" cy="42" r="3.4" fill="#0B1D36" />
      <circle cx="67.2" cy="40.8" r="1" fill="#fff" />
      <path d="M59 34 Q66 31 72 35" stroke="#0B1D36" strokeWidth="1.8" fill="none" strokeLinecap="round" />
      {/* small, kind smile */}
      <path d="M74 59 Q80 63 86 58" stroke="#0B1D36" strokeWidth="2" fill="none" strokeLinecap="round" />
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
    id: "therapy",
    prompt: "Have you tried talk therapy or counseling?",
    options: [
      { value: "yes", label: "Yes" },
      { value: "no", label: "Not yet" },
      { value: "skip", label: "I’d rather not say" },
    ],
  },
  {
    id: "option",
    prompt: "Which option are you curious about?",
    options: [
      { value: "iv", label: "IV ketamine" },
      { value: "spravato", label: "Spravato nasal spray" },
      { value: "unsure", label: "I’m not sure — I’d like to understand the difference" },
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
  {
    id: "language",
    prompt: "Which language would you be most comfortable with?",
    options: [
      { value: "en", label: "English" },
      { value: "es", label: "Español" },
      { value: "either", label: "Either is fine" },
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

  if (answers.option === "spravato") {
    notes.push(
      <li key="option">
        Spravato is FDA-approved for treatment-resistant depression in adults. You can{" "}
        <Link href="/services/spravato" onClick={onNavigate} className={linkClass}>
          read about Spravato here
        </Link>
        .
      </li>,
    );
  } else if (answers.option === "iv") {
    notes.push(
      <li key="option">
        IV ketamine is used off-label for mental health conditions, and our team explains what that means before
        anything is scheduled. You can{" "}
        <Link href="/services/ketamine-infusion" onClick={onNavigate} className={linkClass}>
          read about IV ketamine here
        </Link>
        .
      </li>,
    );
  } else {
    notes.push(
      <li key="option">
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

  if (answers.language === "es") {
    notes.push(
      <li key="lang">
        Our team offers Spanish-speaking care. ¡Hablamos Español!{" "}
        <Link href="/es#contact" onClick={onNavigate} className={linkClass}>
          Contáctenos en español
        </Link>
        .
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

  const progress = question ? `Question ${step + 1} of ${total}` : null;

  return (
    <>
      {/* Launcher: sits above the mobile sticky Call/Text bar (about 5.5rem tall) so it never covers it. */}
      {!open && (
        <div className="fixed right-3 bottom-[6.25rem] lg:bottom-6 lg:right-6 z-40 flex items-end gap-2 max-w-[calc(100vw-1.5rem)]">
          {bubbleVisible && (
            <div className="hidden sm:block relative bg-white border border-[#e6e0d6] shadow-md rounded-2xl px-4 py-3 max-w-[15rem] text-sm text-[#0B1D36] leading-snug">
              <button
                type="button"
                onClick={() => setBubbleVisible(false)}
                aria-label="Dismiss message"
                className="absolute -top-2 -left-2 h-6 w-6 rounded-full bg-[#0B1D36] text-white text-xs leading-none"
              >
                <span aria-hidden="true">×</span>
              </button>
              Not sure where to start? I’ll walk you through it.
            </div>
          )}
          <button
            type="button"
            onClick={openGuide}
            aria-haspopup="dialog"
            aria-label="Open the guide: Is ketamine therapy worth exploring? A short self-check"
            className="flex items-center gap-1 rounded-full bg-[#0B1D36] shadow-lg border-2 border-[#C9A66B] pl-1 pr-3 py-1 text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A66B]"
          >
            <DragonIcon size={44} />
            <span className="text-sm font-semibold">Need a guide?</span>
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
              <DragonIcon size={56} className="shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold tracking-widest uppercase text-[#7A6548]">Your guide</p>
                <h2
                  id="guide-title"
                  ref={headingRef}
                  tabIndex={-1}
                  className="font-serif text-xl font-bold text-[#0B1D36] leading-snug outline-none"
                >
                  {step === -1 && "Is ketamine therapy worth exploring?"}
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
                    If you’ve been feeling stuck, you’re not alone. Not sure where to start? I’ll walk you through it.
                  </p>
                  <p>
                    Here are six short questions to help you think about what to ask. There are no right or wrong
                    answers, and you can close this at any time.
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
                    Any change to your current medicines is something to talk through with your prescriber.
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
