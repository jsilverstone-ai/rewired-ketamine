import type { ReactNode } from "react";

/** Shared clinic phone actions. Use these hrefs so tel: and sms: stay consistent for GTM. */
export const CLINIC_TEL_HREF = "tel:+13056766070";
export const CLINIC_SMS_HREF = "sms:+13056766070";
export const CLINIC_PHONE_DISPLAY = "(305) 676-6070";

export const CALL_LABEL = { en: "Call", es: "Llamar" } as const;
export const TEXT_LABEL = { en: "Text", es: "Enviar mensaje" } as const;

type Lang = "en" | "es";

export function CallLink({
  lang = "en",
  className,
  children,
}: {
  lang?: Lang;
  className?: string;
  children?: ReactNode;
}) {
  return (
    <a href={CLINIC_TEL_HREF} data-contact="phone" className={className}>
      {children ?? CALL_LABEL[lang]}
    </a>
  );
}

export function TextLink({
  lang = "en",
  className,
  children,
}: {
  lang?: Lang;
  className?: string;
  children?: ReactNode;
}) {
  return (
    <a href={CLINIC_SMS_HREF} data-contact="sms" className={className}>
      {children ?? TEXT_LABEL[lang]}
    </a>
  );
}

/** "Or call or text (305) 676-6070" with separate tel: and sms: actions. */
export function CallOrTextLine({
  lang,
  className,
  linkClassName,
  prefix,
  suffix,
  as: Tag = "p",
}: {
  lang: Lang;
  className?: string;
  linkClassName?: string;
  prefix?: ReactNode;
  suffix?: ReactNode;
  as?: "p" | "span" | "div";
}) {
  const callWord = lang === "es" ? "llame" : "call";
  const textWord = lang === "es" ? "envíe un mensaje" : "text";
  const mid = lang === "es" ? " o " : " or ";
  const al = lang === "es" ? " al " : " ";
  return (
    <Tag className={className}>
      {prefix}
      {lang === "es" ? "O " : "Or "}
      <a href={CLINIC_TEL_HREF} data-contact="phone" className={linkClassName}>
        {callWord}
      </a>
      {mid}
      <a href={CLINIC_SMS_HREF} data-contact="sms" className={linkClassName}>
        {textWord}
      </a>
      {al}
      {CLINIC_PHONE_DISPLAY}
      {suffix}
    </Tag>
  );
}

/** Footer / body line: "Call or text" with both actions on the displayed number. */
export function CallOrTextPhrase({
  lang,
  className,
  linkClassName,
  suffix,
  as: Tag = "p",
}: {
  lang: Lang;
  className?: string;
  linkClassName?: string;
  suffix?: ReactNode;
  as?: "p" | "span" | "div";
}) {
  return (
    <Tag className={className}>
      {lang === "es" ? "Llame al " : "Call "}
      <a href={CLINIC_TEL_HREF} data-contact="phone" className={linkClassName}>
        {CLINIC_PHONE_DISPLAY}
      </a>
      {lang === "es" ? " o envíe un mensaje al " : " or text "}
      <a href={CLINIC_SMS_HREF} data-contact="sms" className={linkClassName}>
        {CLINIC_PHONE_DISPLAY}
      </a>
      {suffix}
    </Tag>
  );
}
