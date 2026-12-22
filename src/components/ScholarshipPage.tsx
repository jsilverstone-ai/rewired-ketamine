import Link from "next/link";
import SiteFooter from "@/components/SiteFooter";
import SiteFooterEs from "@/components/es/SiteFooterEs";
import SiteHeader from "@/components/SiteHeader";
import SiteHeaderEs from "@/components/es/SiteHeaderEs";
import { JsonLd } from "@/components/JsonLd";
import { SITE, CLINIC_REF } from "@/data/medical-review";

type Lang = "en" | "es";

/**
 * Scholarship Fund / financial assistance pages.
 * English: /scholarship   Spanish: /es/beca
 *
 * The inquiry form posts to the same Formspree form as the homepage consultation forms
 * (https://formspree.io/f/mkjwgjzj). Hidden fields tag each submission as a
 * "Scholarship Fund Inquiry" so staff can tell it apart in the Formspree inbox/email.
 */

export const SCHOLARSHIP_PATHS = { en: "/scholarship", es: "/es/beca" } as const;

// Same Formspree endpoint used by the English and Spanish homepage consultation forms.
const FORMSPREE_ENDPOINT = "https://formspree.io/f/mkjwgjzj";
// Same post-submit redirect the homepage forms use.
const FORMSPREE_NEXT = "https://rewiredketamine.com/thank-you";

const H2 = "text-2xl md:text-3xl font-bold text-[#0B1D36] mb-4";
const P = "text-[#444] text-lg leading-relaxed mb-4";
const UL = "list-disc pl-6 text-[#444] text-lg leading-relaxed mb-4 space-y-2";
const A = "text-[#0B1D36] font-semibold underline hover:text-[#C9A66B] transition";
const INPUT =
  "w-full px-4 py-3 rounded-lg border border-gray-300 bg-white focus:outline-none focus:ring-2 focus:ring-[#C9A66B] focus:border-transparent";
const LABEL = "block text-sm font-medium text-[#0B1D36] mb-1.5";

type Item = { t: string; d: string };
type Faq = { q: string; a: string };
type Opt = { value: string; label: string };
type LinkItem = { href: string; label: string };

type Copy = {
  eyebrow: string;
  h1: string;
  hero: string;
  ctaApply: string;
  ctaTerms: string;
  answerH: string;
  answer: string[];
  donorH: string;
  donor: string[];
  howH: string;
  steps: Item[];
  eligH: string;
  eligIntro: string;
  eligYes: string[];
  eligNoH: string;
  eligNo: string[];
  eligNote: string;
  formH: string;
  formIntro: string;
  privacyTitle: string;
  privacy: string;
  fName: string;
  fEmail: string;
  fPhone: string;
  fLang: string;
  fLangDefault: string;
  fLangOptions: Opt[];
  fTreatment: string;
  fTreatmentOptions: Opt[];
  fSelect: string;
  fNote: string;
  fNoteHelp: string;
  fAck: string;
  fSubmit: string;
  fRespond: string;
  fAlt: string;
  faqH: string;
  faq: Faq[];
  termsH: string;
  termsIntro: string;
  terms: Item[];
  privacyLink: string;
  relatedH: string;
  related: LinkItem[];
  napLine: string;
};

const COPY: Record<Lang, Copy> = {
  en: {
    eyebrow: "AVENTURA • MIAMI • SOUTH FLORIDA",
    h1: "Ketamine Therapy Scholarship Fund",
    hero:
      "Selective, sliding-scale financial assistance for self-pay patients seeking in-clinic IV or IM ketamine therapy at Rewired Ketamine in Aventura, made possible by a generous anonymous donor.",
    ctaApply: "Apply with the inquiry form",
    ctaTerms: "Read the program terms",
    answerH: "What is the Rewired Ketamine Scholarship Fund?",
    answer: [
      "The Rewired Ketamine Scholarship Fund is a private financial assistance program that may help self-pay patients in Miami, Aventura, and across South Florida who cannot afford the full cost of in-clinic IV or IM ketamine therapy. Assistance is selective and based on a sliding scale: the amount of help, if any, depends on each applicant's financial situation and on the funds available at the time.",
      "The fund applies only to ketamine therapy given in person at our Aventura clinic. It does not apply to at-home ketamine programs or to insurance-billed care such as Spravato. Submitting an inquiry does not guarantee approval, funding, or a specific discount.",
    ],
    donorH: "Made possible by a generous donor",
    donor: [
      "This fund exists because of a generous donor who asked to remain anonymous, and we honor that request completely. After receiving care at Rewired Ketamine, the donor wanted to share what that care meant to them with people who do not have the financial means to afford it, and offered to make a scholarship fund possible, awarded at the clinic's discretion.",
      "The donor's experience is personal and is not a promise of any result. Every person's response to ketamine therapy is different, and outcomes are not guaranteed.",
    ],
    howH: "How the scholarship fund works",
    steps: [
      {
        t: "Send an inquiry",
        d: "Complete the scholarship inquiry form on this page. Share only general information about your financial situation. Please do not include medical records or detailed health information.",
      },
      {
        t: "Private review",
        d: "Our team reviews each inquiry privately and may contact you by phone or email if we need more information. If anything else is needed, we will explain a private way to share it.",
      },
      {
        t: "Separate medical evaluation",
        d: "Financial assistance and clinical care are decided separately. A licensed medical provider evaluates whether in-clinic ketamine therapy is appropriate for you. A scholarship decision does not decide clinical eligibility.",
      },
      {
        t: "Decision and next steps",
        d: "If assistance is awarded, we tell you the sliding-scale amount and what you would pay before any treatment is scheduled. If assistance is not available, we can still talk with you about standard pricing, packages, and HSA/FSA options.",
      },
    ],
    eligH: "Who may be considered",
    eligIntro: "Every inquiry is reviewed individually. In general, the fund is intended for people who:",
    eligYes: [
      "Are self-pay (paying out of pocket) and are not using insurance, Medicare, Medicaid, or TRICARE for the treatment",
      "Are seeking in-clinic IV or IM ketamine therapy at Rewired Ketamine, 2820 NE 214th St #1002, Aventura, FL 33180",
      "Have a financial hardship that makes the full cost of care difficult to afford",
      "Live in or can travel to Miami, Aventura, or elsewhere in South Florida for in-clinic sessions",
    ],
    eligNoH: "What the fund does not cover",
    eligNo: [
      "At-home or in-home ketamine programs, including subcutaneous (SubQ) ketamine",
      "Spravato (esketamine) or any care billed to insurance",
      "Copays, coinsurance, deductibles, or other patient costs owed under insurance, Medicare, Medicaid, TRICARE, or any other third-party payer",
    ],
    eligNote:
      "If our team needs any documentation, such as proof of income, we will discuss it with you privately. Please do not upload documents through this website.",
    formH: "Scholarship inquiry form",
    formIntro:
      "Tell us how to reach you and, in general terms, why financial assistance would help. There is no cost to send an inquiry, and sending one does not commit you to treatment.",
    privacyTitle: "Please protect your privacy",
    privacy:
      "Do not include medical records, diagnoses, medication lists, Social Security numbers, insurance ID numbers, or other detailed protected health information in this form. Inquiries are sent through Formspree, the same service our consultation form uses. If we need more information, our team will tell you a private way to share it.",
    fName: "Full Name *",
    fEmail: "Email *",
    fPhone: "Phone *",
    fLang: "Preferred Language",
    fLangDefault: "English",
    fLangOptions: [
      { value: "English", label: "English" },
      { value: "Spanish", label: "Spanish" },
    ],
    fTreatment: "Treatment you are asking about",
    fTreatmentOptions: [
      { value: "In-clinic IV ketamine", label: "In-clinic IV ketamine" },
      { value: "In-clinic IM ketamine", label: "In-clinic IM ketamine" },
      { value: "Not sure yet", label: "Not sure yet" },
    ],
    fSelect: "Select an option",
    fNote: "Brief note about your financial situation (optional)",
    fNoteHelp:
      "A sentence or two is enough, for example a recent job loss or a fixed income. Please leave out medical details.",
    fAck:
      "I have read the Program Terms and Disclosures on this page. I understand that assistance is selective, sliding-scale, and awarded solely at Rewired Ketamine's discretion, that submitting this form does not guarantee approval or funding, and that I should not include medical records, Social Security numbers, or detailed health information. I agree that Rewired Ketamine may contact me by phone or email about this inquiry. *",
    fSubmit: "Send Scholarship Inquiry",
    fRespond: "We'll respond within 1 business day.",
    fAlt: "Prefer to talk? Call or text",
    faqH: "Scholarship fund FAQ",
    faq: [
      {
        q: "Is there affordable or sliding-scale ketamine therapy in Miami, Aventura, or South Florida?",
        a: "Rewired Ketamine in Aventura offers a selective, sliding-scale Scholarship Fund that may help self-pay patients who cannot afford the full cost of in-clinic IV or IM ketamine therapy. Assistance depends on financial need and available funds, and it is not guaranteed.",
      },
      {
        q: "Who can apply for ketamine therapy financial assistance?",
        a: "Self-pay patients who are seeking in-clinic IV or IM ketamine therapy at our Aventura clinic and who have a financial hardship may send an inquiry. The fund is not available for at-home ketamine, Spravato, or care billed to insurance, Medicare, Medicaid, or TRICARE.",
      },
      {
        q: "How do I apply for the scholarship fund?",
        a: "Complete the scholarship inquiry form on this page with your name, email, phone, preferred language, and an optional brief note about your financial situation. You can also call or text (305) 676-6070. Please do not send medical records or Social Security numbers through the form.",
      },
      {
        q: "Does applying guarantee a scholarship or a discount?",
        a: "No. Assistance is awarded solely at Rewired Ketamine's discretion, based on financial need and available funding. There is no guarantee of approval, of funding, or of any specific amount.",
      },
      {
        q: "Does scholarship approval mean I am approved for ketamine therapy?",
        a: "No. A licensed medical provider decides separately whether ketamine therapy is clinically appropriate for you. Ketamine therapy may help some people, but it does not work for everyone, and outcomes are not guaranteed.",
      },
      {
        q: "Can I combine the scholarship with insurance?",
        a: "No. The fund is for self-pay patients only. It cannot be applied to or combined with copays, coinsurance, or deductibles owed under insurance, Medicare, Medicaid, TRICARE, or any other third-party payer.",
      },
      {
        q: "Is the Scholarship Fund a charity?",
        a: "No. It is a private hardship and assistance fund run by Rewired Ketamine and supported by an anonymous donor. It is not a 501(c)(3) tax-exempt charity, and it does not issue tax-deductible donation receipts.",
      },
      {
        q: "Can I apply in Spanish?",
        a: "Yes. You can use the Spanish version of this page at /es/beca, choose Spanish as your preferred language on the form, or call (305) 676-6070. Hablamos Español.",
      },
    ],
    termsH: "Program Terms and Disclosures",
    termsIntro:
      "Please read these terms before sending an inquiry. By submitting the scholarship inquiry form, you acknowledge them.",
    terms: [
      {
        t: "Discretionary, sliding-scale assistance; no guarantee.",
        d: "The Scholarship Fund provides selective, sliding-scale financial assistance awarded solely at the discretion of Rewired Ketamine, based on demonstrated financial need and available funding. Submitting an inquiry does not guarantee approval, funding, continued funding, or any specific discount or amount of assistance.",
      },
      {
        t: "Separate medical evaluation; no guarantee of results.",
        d: "Clinical candidacy for ketamine therapy is determined separately by a licensed medical provider after an appropriate evaluation. Scholarship approval does not guarantee clinical eligibility for treatment, and clinical eligibility does not guarantee scholarship assistance. Ketamine therapy may help some patients, but individual responses vary, treatment outcomes are not guaranteed, and nothing on this page is a promise of a cure or a specific result.",
      },
      {
        t: "Self-pay patients and in-clinic IV or IM ketamine only.",
        d: "The fund is available only to self-pay patients for in-clinic IV or IM ketamine therapy at Rewired Ketamine in Aventura, Florida. It does not apply to at-home ketamine programs, Spravato, or other insurance-billed care, and it cannot be applied to or combined with copays, coinsurance, deductibles, or other cost-sharing owed under insurance, Medicare, Medicaid, TRICARE, or any other third-party payer.",
      },
      {
        t: "Not a charity.",
        d: "The Scholarship Fund is a private clinic hardship and assistance fund supported by an anonymous donor. Rewired Ketamine is not a 501(c)(3) tax-exempt charitable organization for purposes of this program, and the fund does not provide tax-deductible receipts or confer any charitable tax status.",
      },
      {
        t: "Right to change or end the program.",
        d: "Rewired Ketamine reserves the right to modify, suspend, pause, or discontinue the Scholarship Fund, its eligibility criteria, its application process, or its funding levels at any time, with or without notice.",
      },
      {
        t: "Privacy and information submitted.",
        d: "Please do not submit medical records, Social Security numbers, insurance identification numbers, or detailed protected health information through the web inquiry form. Information submitted is used only to respond to and review your inquiry. For more information, see our",
      },
      {
        t: "General information.",
        d: "The information on this page is for general information only and is not medical, legal, or tax advice. It does not create a provider-patient relationship.",
      },
    ],
    privacyLink: "Privacy Policy",
    relatedH: "Related cost information",
    related: [
      { href: "/services/ketamine-therapy-cost", label: "Ketamine therapy cost and pricing" },
      { href: "/tools/ketamine-cost-calculator", label: "Ketamine cost calculator" },
      { href: "/services/hsa-fsa-ketamine", label: "Using HSA or FSA funds" },
      { href: "/services/ketamine-infusion", label: "IV ketamine infusions at our Aventura clinic" },
    ],
    napLine:
      "Rewired Ketamine · 2820 NE 214th St #1002, Aventura, FL 33180 · (305) 676-6070 · Monday–Friday, 9:00 AM–5:00 PM",
  },
  es: {
    eyebrow: "AVENTURA • MIAMI • SUR DE FLORIDA",
    h1: "Fondo de Becas para Terapia de Ketamina",
    hero:
      "Apoyo económico selectivo, con escala según sus posibilidades, para pacientes que pagan por su cuenta y buscan terapia de ketamina IV o IM en nuestra clínica de Aventura. Este fondo es posible gracias a un generoso donante anónimo.",
    ctaApply: "Enviar mi solicitud",
    ctaTerms: "Leer los términos del programa",
    answerH: "¿Qué es el Fondo de Becas de Rewired Ketamine?",
    answer: [
      "El Fondo de Becas de Rewired Ketamine es un programa privado de apoyo económico que puede ayudar a pacientes de Miami, Aventura y todo el sur de Florida que pagan por su cuenta y no pueden cubrir el costo completo de la terapia de ketamina IV o IM en la clínica. El apoyo es selectivo y se ajusta según la situación económica de cada persona: el monto, si se otorga, depende de la situación de cada solicitante y de los fondos disponibles en ese momento.",
      "El fondo aplica únicamente a la terapia de ketamina que se realiza en persona en nuestra clínica de Aventura. No aplica a programas de ketamina en casa ni a tratamientos que se facturan al seguro, como Spravato. Enviar una solicitud no garantiza la aprobación, el apoyo económico ni un descuento específico.",
    ],
    donorH: "Gracias a un generoso donante",
    donor: [
      "Este fondo existe gracias a un generoso donante que pidió permanecer en el anonimato, y respetamos esa petición por completo. Después de recibir atención en Rewired Ketamine, el donante quiso compartir lo que esa atención significó con personas que no cuentan con los recursos para pagarla, y ofreció hacer posible un fondo de becas que la clínica otorga a su discreción.",
      "La experiencia del donante es personal y no es una promesa de resultados. La respuesta a la terapia de ketamina es distinta en cada persona, y los resultados no están garantizados.",
    ],
    howH: "Cómo funciona el fondo de becas",
    steps: [
      {
        t: "Envíe su solicitud",
        d: "Llene el formulario de solicitud de beca en esta página. Comparta solo información general sobre su situación económica. Por favor, no incluya expedientes médicos ni detalles de su salud.",
      },
      {
        t: "Revisión confidencial",
        d: "Nuestro equipo revisa cada solicitud de manera confidencial y puede comunicarse con usted por teléfono o correo electrónico si necesita más información. Si hace falta algo más, le explicaremos una forma privada de compartirlo.",
      },
      {
        t: "Evaluación médica por separado",
        d: "El apoyo económico y la atención médica se deciden por separado. Un profesional de la salud con licencia evalúa si la terapia de ketamina en la clínica es adecuada para usted. La decisión sobre la beca no determina si usted es candidato para el tratamiento.",
      },
      {
        t: "Decisión y siguientes pasos",
        d: "Si se otorga el apoyo, le informamos el monto según la escala y lo que usted pagaría antes de programar cualquier tratamiento. Si no hay apoyo disponible, con gusto le explicamos nuestros precios, paquetes y opciones de HSA/FSA.",
      },
    ],
    eligH: "Quién puede ser considerado",
    eligIntro: "Cada solicitud se revisa de manera individual. En general, el fondo está pensado para personas que:",
    eligYes: [
      "Pagan por su cuenta y no usan seguro médico, Medicare, Medicaid ni TRICARE para el tratamiento",
      "Buscan terapia de ketamina IV o IM en Rewired Ketamine, 2820 NE 214th St #1002, Aventura, FL 33180",
      "Tienen una dificultad económica que les impide cubrir con facilidad el costo completo de la atención",
      "Viven en Miami, Aventura u otra parte del sur de Florida, o pueden trasladarse a la clínica para sus sesiones",
    ],
    eligNoH: "Lo que el fondo no cubre",
    eligNo: [
      "Programas de ketamina en casa, incluida la ketamina subcutánea (SubQ)",
      "Spravato (esketamina) o cualquier atención que se facture al seguro",
      "Copagos, coseguros, deducibles u otros costos que el paciente deba pagar bajo un seguro, Medicare, Medicaid, TRICARE o cualquier otro pagador",
    ],
    eligNote:
      "Si nuestro equipo necesita algún documento, como un comprobante de ingresos, lo hablaremos con usted en privado. Por favor, no suba documentos a través de este sitio.",
    formH: "Formulario de solicitud de beca",
    formIntro:
      "Díganos cómo comunicarnos con usted y, en términos generales, por qué el apoyo económico le ayudaría. Enviar una solicitud no tiene costo y no lo compromete a recibir tratamiento.",
    privacyTitle: "Proteja su privacidad",
    privacy:
      "No incluya expedientes médicos, diagnósticos, listas de medicamentos, números de Seguro Social, números de identificación del seguro ni otra información médica protegida y detallada en este formulario. Las solicitudes se envían a través de Formspree, el mismo servicio que usa nuestro formulario de consulta. Si necesitamos más información, nuestro equipo le indicará una forma privada de compartirla.",
    fName: "Nombre completo *",
    fEmail: "Correo electrónico *",
    fPhone: "Teléfono *",
    fLang: "Idioma de preferencia",
    fLangDefault: "Spanish",
    fLangOptions: [
      { value: "Spanish", label: "Español" },
      { value: "English", label: "Inglés" },
    ],
    fTreatment: "Tratamiento sobre el que pregunta",
    fTreatmentOptions: [
      { value: "In-clinic IV ketamine", label: "Ketamina IV en la clínica" },
      { value: "In-clinic IM ketamine", label: "Ketamina IM en la clínica" },
      { value: "Not sure yet", label: "Todavía no lo sé" },
    ],
    fSelect: "Seleccione una opción",
    fNote: "Breve nota sobre su situación económica (opcional)",
    fNoteHelp:
      "Con una o dos oraciones es suficiente, por ejemplo, si perdió su trabajo recientemente o vive de un ingreso fijo. Por favor, omita detalles médicos.",
    fAck:
      "He leído los Términos y Avisos del Programa en esta página. Entiendo que el apoyo es selectivo, se ajusta según la situación económica y se otorga únicamente a discreción de Rewired Ketamine; que enviar este formulario no garantiza la aprobación ni el apoyo económico; y que no debo incluir expedientes médicos, números de Seguro Social ni información médica detallada. Acepto que Rewired Ketamine se comunique conmigo por teléfono o correo electrónico sobre esta solicitud. *",
    fSubmit: "Enviar solicitud de beca",
    fRespond: "Le responderemos dentro de 1 día hábil.",
    fAlt: "¿Prefiere hablar con nosotros? Llame o envíe un mensaje de texto al",
    faqH: "Preguntas frecuentes sobre el fondo de becas",
    faq: [
      {
        q: "¿Hay terapia de ketamina accesible o con apoyo según ingresos en Miami, Aventura o el sur de Florida?",
        a: "Rewired Ketamine, en Aventura, ofrece un Fondo de Becas selectivo, con escala según la situación económica, que puede ayudar a pacientes que pagan por su cuenta y no pueden cubrir el costo completo de la terapia de ketamina IV o IM en la clínica. El apoyo depende de la necesidad económica y de los fondos disponibles, y no está garantizado.",
      },
      {
        q: "¿Quién puede solicitar apoyo económico para la terapia de ketamina?",
        a: "Pueden enviar una solicitud los pacientes que pagan por su cuenta, buscan terapia de ketamina IV o IM en nuestra clínica de Aventura y tienen una dificultad económica. El fondo no está disponible para ketamina en casa, Spravato ni atención facturada a un seguro, Medicare, Medicaid o TRICARE.",
      },
      {
        q: "¿Cómo solicito la beca?",
        a: "Llene el formulario de solicitud de beca en esta página con su nombre, correo electrónico, teléfono, idioma de preferencia y, si lo desea, una breve nota sobre su situación económica. También puede llamar o enviar un mensaje de texto al (305) 676-6070. Por favor, no envíe expedientes médicos ni números de Seguro Social por el formulario.",
      },
      {
        q: "¿Solicitar la beca garantiza el apoyo o un descuento?",
        a: "No. El apoyo se otorga únicamente a discreción de Rewired Ketamine, según la necesidad económica y los fondos disponibles. No hay garantía de aprobación, de apoyo económico ni de un monto específico.",
      },
      {
        q: "¿Si me aprueban la beca, quiere decir que ya soy candidato para la terapia de ketamina?",
        a: "No. Un profesional de la salud con licencia decide por separado si la terapia de ketamina es adecuada para usted desde el punto de vista médico. La terapia de ketamina puede ayudar a algunas personas, pero no funciona para todos, y los resultados no están garantizados.",
      },
      {
        q: "¿Puedo combinar la beca con mi seguro?",
        a: "No. El fondo es solo para pacientes que pagan por su cuenta. No puede aplicarse ni combinarse con copagos, coseguros o deducibles de un seguro, Medicare, Medicaid, TRICARE o cualquier otro pagador.",
      },
      {
        q: "¿El Fondo de Becas es una organización benéfica?",
        a: "No. Es un fondo privado de apoyo para dificultades económicas, administrado por Rewired Ketamine y respaldado por un donante anónimo. No es una organización benéfica exenta de impuestos bajo la sección 501(c)(3), y no emite recibos deducibles de impuestos.",
      },
      {
        q: "¿Me pueden atender en español?",
        a: "Sí. En Rewired Ketamine hablamos español. Puede elegir español como idioma de preferencia en el formulario o llamarnos al (305) 676-6070.",
      },
    ],
    termsH: "Términos y Avisos del Programa",
    termsIntro:
      "Por favor, lea estos términos antes de enviar una solicitud. Al enviar el formulario de solicitud de beca, usted reconoce haberlos leído.",
    terms: [
      {
        t: "Apoyo discrecional, según la situación económica; sin garantía.",
        d: "El Fondo de Becas ofrece apoyo económico selectivo, con escala según la situación económica, que se otorga únicamente a discreción de Rewired Ketamine, con base en la necesidad económica demostrada y los fondos disponibles. Enviar una solicitud no garantiza la aprobación, el apoyo económico, la continuidad de los fondos ni ningún descuento o monto específico.",
      },
      {
        t: "Evaluación médica por separado; sin garantía de resultados.",
        d: "Un profesional de la salud con licencia determina por separado si usted es candidato para la terapia de ketamina, después de una evaluación adecuada. La aprobación de la beca no garantiza que usted sea candidato para el tratamiento, y ser candidato no garantiza el apoyo de la beca. La terapia de ketamina puede ayudar a algunos pacientes, pero la respuesta varía en cada persona, los resultados del tratamiento no están garantizados, y nada en esta página es una promesa de cura ni de un resultado específico.",
      },
      {
        t: "Solo pacientes que pagan por su cuenta y solo ketamina IV o IM en la clínica.",
        d: "El fondo está disponible únicamente para pacientes que pagan por su cuenta y solo para terapia de ketamina IV o IM en la clínica de Rewired Ketamine en Aventura, Florida. No aplica a programas de ketamina en casa, a Spravato ni a otra atención facturada al seguro, y no puede aplicarse ni combinarse con copagos, coseguros, deducibles u otros costos compartidos de un seguro, Medicare, Medicaid, TRICARE o cualquier otro pagador.",
      },
      {
        t: "No es una organización benéfica.",
        d: "El Fondo de Becas es un fondo privado de la clínica para apoyar a pacientes con dificultades económicas, respaldado por un donante anónimo. Para fines de este programa, Rewired Ketamine no es una organización benéfica exenta de impuestos bajo la sección 501(c)(3); el fondo no emite recibos deducibles de impuestos ni otorga ningún estatus fiscal de beneficencia.",
      },
      {
        t: "Derecho a modificar o terminar el programa.",
        d: "Rewired Ketamine se reserva el derecho de modificar, suspender, pausar o descontinuar el Fondo de Becas, sus criterios de elegibilidad, su proceso de solicitud o sus niveles de financiamiento en cualquier momento, con o sin previo aviso.",
      },
      {
        t: "Privacidad e información enviada.",
        d: "Por favor, no envíe expedientes médicos, números de Seguro Social, números de identificación del seguro ni información médica protegida y detallada a través del formulario en línea. La información que envíe se usa solo para responder y revisar su solicitud. Para más información, consulte nuestro",
      },
      {
        t: "Información general.",
        d: "La información de esta página es solo de carácter general y no constituye asesoría médica, legal ni fiscal. No crea una relación médico-paciente.",
      },
    ],
    privacyLink: "Aviso de privacidad",
    relatedH: "Información relacionada sobre costos",
    related: [
      { href: "/es/services/ketamine-therapy-cost", label: "Costo y precios de la terapia de ketamina" },
      { href: "/es/tools/ketamine-cost-calculator", label: "Calculadora de costos de ketamina" },
      { href: "/es/services/hsa-fsa-ketamine", label: "Cómo usar su HSA o FSA" },
      { href: "/es/services/ketamine-infusion", label: "Infusiones de ketamina IV en nuestra clínica de Aventura" },
    ],
    napLine:
      "Rewired Ketamine · 2820 NE 214th St #1002, Aventura, FL 33180 · (305) 676-6070 · Lunes a viernes, 9:00 AM–5:00 PM",
  },
};

export function scholarshipJsonLd(lang: Lang, name: string, description: string) {
  const es = lang === "es";
  const url = `${SITE}${SCHOLARSHIP_PATHS[lang]}`;
  const c = COPY[lang];
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["MedicalClinic", "LocalBusiness"],
        "@id": `${SITE}/#clinic`,
        name: "Rewired Ketamine",
        url: SITE,
        telephone: "+1-305-676-6070",
        email: "info@rewiredketamine.com",
        image: `${SITE}/logo.png`,
        address: {
          "@type": "PostalAddress",
          streetAddress: "2820 NE 214th St #1002",
          addressLocality: "Aventura",
          addressRegion: "FL",
          postalCode: "33180",
          addressCountry: "US",
        },
        geo: { "@type": "GeoCoordinates", latitude: 25.9730993, longitude: -80.1449845 },
        openingHoursSpecification: {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
          opens: "09:00",
          closes: "17:00",
        },
        areaServed: ["Aventura", "Miami", "South Florida"],
      },
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name,
        description,
        inLanguage: es ? "es-US" : "en-US",
        about: CLINIC_REF,
        isPartOf: { "@type": "WebSite", "@id": `${SITE}/#website`, url: SITE, name: "Rewired Ketamine" },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: es ? "Inicio" : "Home", item: es ? `${SITE}/es` : SITE },
          { "@type": "ListItem", position: 2, name: es ? "Fondo de Becas" : "Scholarship Fund", item: url },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: c.faq.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };
}

export default function ScholarshipPage({ lang, jsonLd }: { lang: Lang; jsonLd: Record<string, unknown> }) {
  const es = lang === "es";
  const c = COPY[lang];
  const privacyHref = es ? "/es/privacy" : "/privacy";
  const id = (s: string) => `scholarship-${s}`;

  return (
    <>
      <JsonLd data={jsonLd} />
      {es ? <SiteHeaderEs englishHref={SCHOLARSHIP_PATHS.en} /> : <SiteHeader spanishHref={SCHOLARSHIP_PATHS.es} />}
      <main id="main-content" className="min-h-screen bg-[#F8F5F0] text-[#1a1a1a]">
        {/* HERO */}
        <section className="bg-[#0B1D36] text-white py-20 px-6 text-center">
          <p className="text-[#C9A66B] font-semibold tracking-wide mb-3">{c.eyebrow}</p>
          <h1 className="text-3xl md:text-5xl font-bold mb-6 max-w-4xl mx-auto">{c.h1}</h1>
          <p className="text-lg md:text-xl text-white/80 max-w-3xl mx-auto mb-8">{c.hero}</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href="#scholarship-form"
              className="inline-block bg-[#C9A66B] text-[#0B1D36] font-bold px-8 py-3 rounded hover:bg-white transition"
            >
              {c.ctaApply}
            </a>
            <a
              href="#program-terms"
              className="inline-block border border-white/70 text-white font-semibold px-8 py-3 rounded hover:border-[#C9A66B] hover:text-[#C9A66B] transition"
            >
              {c.ctaTerms}
            </a>
          </div>
          {!es && (
            <p className="text-[#C9A66B] font-bold text-lg mt-6">
              <Link href="/es/beca" className="hover:underline" hrefLang="es" lang="es">
                ¡Hablamos Español!
              </Link>
            </p>
          )}
        </section>

        <div className="bg-white">
          {/* ANSWER-FIRST OVERVIEW */}
          <section className="py-16 px-6">
            <div className="max-w-3xl mx-auto">
              <h2 className={H2}>{c.answerH}</h2>
              {c.answer.map((t) => (
                <p key={t} className={P}>
                  {t}
                </p>
              ))}
            </div>
          </section>

          {/* DONOR */}
          <section className="py-16 px-6 bg-[#F8F5F0]">
            <div className="max-w-3xl mx-auto">
              <h2 className={H2}>{c.donorH}</h2>
              {c.donor.map((t) => (
                <p key={t} className={P}>
                  {t}
                </p>
              ))}
            </div>
          </section>

          {/* HOW IT WORKS */}
          <section className="py-16 px-6">
            <div className="max-w-3xl mx-auto">
              <h2 className={H2}>{c.howH}</h2>
              <ol className="space-y-6 mt-6">
                {c.steps.map((s, i) => (
                  <li key={s.t} className="flex gap-4">
                    <span
                      aria-hidden="true"
                      className="flex-shrink-0 h-10 w-10 rounded-full bg-[#0B1D36] text-[#C9A66B] font-bold flex items-center justify-center"
                    >
                      {i + 1}
                    </span>
                    <div>
                      <h3 className="text-xl font-semibold text-[#0B1D36] mb-1">{s.t}</h3>
                      <p className="text-[#444] text-lg leading-relaxed">{s.d}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          {/* ELIGIBILITY */}
          <section className="py-16 px-6 bg-[#F8F5F0]">
            <div className="max-w-3xl mx-auto">
              <h2 className={H2}>{c.eligH}</h2>
              <p className={P}>{c.eligIntro}</p>
              <ul className={UL}>
                {c.eligYes.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              <h3 className="text-xl font-semibold text-[#0B1D36] mt-8 mb-3">{c.eligNoH}</h3>
              <ul className={UL}>
                {c.eligNo.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              <p className="text-[#555] leading-relaxed">{c.eligNote}</p>
            </div>
          </section>

          {/* FORM */}
          <section id="scholarship-form" className="py-20 px-6 bg-[#0B1D36] text-white scroll-mt-8">
            <div className="max-w-3xl mx-auto">
              <div className="text-center mb-10">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">{c.formH}</h2>
                <p className="text-lg text-white/80">{c.formIntro}</p>
              </div>

              <form
                action={FORMSPREE_ENDPOINT}
                method="POST"
                className="bg-white rounded-2xl p-8 md:p-10 text-[#1a1a1a] shadow-xl"
                aria-describedby={id("privacy")}
              >
                <input type="hidden" name="_next" value={FORMSPREE_NEXT} />
                <input
                  type="hidden"
                  name="_subject"
                  value={es ? "Scholarship Fund Inquiry (Spanish page)" : "Scholarship Fund Inquiry"}
                />
                <input type="hidden" name="inquiry_type" value="Scholarship Fund Inquiry" />
                <input type="hidden" name="form_page" value={SCHOLARSHIP_PATHS[lang]} />

                <div
                  id={id("privacy")}
                  className="mb-6 rounded-lg border border-[#C9A66B] bg-[#F8F5F0] p-4 text-sm text-[#333] leading-relaxed"
                >
                  <strong className="text-[#0B1D36]">{c.privacyTitle}.</strong> {c.privacy}
                </div>

                <div className="grid md:grid-cols-2 gap-5 mb-5">
                  <div>
                    <label htmlFor={id("name")} className={LABEL}>
                      {c.fName}
                    </label>
                    <input type="text" id={id("name")} name="name" autoComplete="name" required className={INPUT} />
                  </div>
                  <div>
                    <label htmlFor={id("phone")} className={LABEL}>
                      {c.fPhone}
                    </label>
                    <input
                      type="tel"
                      id={id("phone")}
                      name="phone"
                      autoComplete="tel"
                      required
                      className={INPUT}
                      placeholder="(305) 000-0000"
                    />
                  </div>
                </div>

                <div className="mb-5">
                  <label htmlFor={id("email")} className={LABEL}>
                    {c.fEmail}
                  </label>
                  <input type="email" id={id("email")} name="email" autoComplete="email" required className={INPUT} />
                </div>

                <div className="grid md:grid-cols-2 gap-5 mb-5">
                  <div>
                    <label htmlFor={id("language")} className={LABEL}>
                      {c.fLang}
                    </label>
                    <select
                      id={id("language")}
                      name="preferred_language"
                      defaultValue={c.fLangDefault}
                      className={INPUT}
                    >
                      {c.fLangOptions.map((o) => (
                        <option key={o.value} value={o.value}>
                          {o.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor={id("treatment")} className={LABEL}>
                      {c.fTreatment}
                    </label>
                    <select id={id("treatment")} name="treatment_interest" defaultValue="" className={INPUT}>
                      <option value="">{c.fSelect}</option>
                      {c.fTreatmentOptions.map((o) => (
                        <option key={o.value} value={o.value}>
                          {o.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="mb-6">
                  <label htmlFor={id("note")} className={LABEL}>
                    {c.fNote}
                  </label>
                  <textarea
                    id={id("note")}
                    name="financial_situation_note"
                    rows={4}
                    maxLength={600}
                    aria-describedby={id("note-help")}
                    className={INPUT}
                  />
                  <p id={id("note-help")} className="text-sm text-gray-600 mt-1.5">
                    {c.fNoteHelp}
                  </p>
                </div>

                <div className="mb-6">
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      name="scholarship_terms_acknowledged"
                      value="Yes"
                      required
                      className="mt-1 h-4 w-4 rounded border-gray-300 text-[#C9A66B] focus:ring-[#C9A66B]"
                    />
                    <span className="text-sm text-[#444] leading-relaxed">{c.fAck}</span>
                  </label>
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#C9A66B] text-[#0B1D36] font-bold py-4 rounded-full text-lg hover:bg-[#0B1D36] hover:text-white transition"
                >
                  {c.fSubmit}
                </button>
                <p className="text-center text-sm text-gray-500 mt-4">{c.fRespond}</p>
              </form>

              <p className="text-center mt-8 text-white/90">
                {c.fAlt}{" "}
                <a href="tel:+13056766070" data-contact="phone" className="font-semibold hover:text-[#C9A66B] transition">
                  (305) 676-6070
                </a>
              </p>
              <p className="text-center mt-3 text-sm text-white/70">{c.napLine}</p>
            </div>
          </section>

          {/* FAQ */}
          <section className="py-16 px-6">
            <div className="max-w-3xl mx-auto">
              <h2 className={H2}>{c.faqH}</h2>
              <div className="space-y-8 mt-6">
                {c.faq.map((f) => (
                  <div key={f.q}>
                    <h3 className="text-xl font-semibold text-[#0B1D36] mb-2">{f.q}</h3>
                    <p className="text-[#555] text-lg leading-relaxed">
                      {f.a.includes("/es/beca") ? (
                        <>
                          {f.a.split("/es/beca")[0]}
                          <Link href="/es/beca" className={A} hrefLang="es" lang="es">
                            rewiredketamine.com/es/beca
                          </Link>
                          {f.a.split("/es/beca")[1]}
                        </>
                      ) : (
                        f.a
                      )}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* RELATED */}
          <section className="py-12 px-6 bg-[#F8F5F0]">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-xl font-semibold text-[#0B1D36] mb-4">{c.relatedH}</h2>
              <ul className="space-y-2">
                {c.related.map((r) => (
                  <li key={r.href}>
                    <Link href={r.href} className="text-[#C9A66B] font-semibold hover:underline">
                      {r.label} →
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* PROGRAM TERMS */}
          <section id="program-terms" className="py-16 px-6 border-t border-gray-200 scroll-mt-8">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-xl md:text-2xl font-bold text-[#0B1D36] mb-3">{c.termsH}</h2>
              <p className="text-sm text-[#444] leading-relaxed mb-4">{c.termsIntro}</p>
              <ol className="list-decimal pl-5 space-y-3 text-sm text-[#444] leading-relaxed">
                {c.terms.map((t) => {
                  const isPrivacy = t.t.startsWith("Privacy") || t.t.startsWith("Privacidad");
                  return (
                    <li key={t.t}>
                      <strong className="text-[#0B1D36]">{t.t}</strong> {t.d}
                      {isPrivacy ? (
                        <>
                          {" "}
                          <Link href={privacyHref} className="underline hover:text-[#C9A66B]">
                            {c.privacyLink}
                          </Link>
                          .
                        </>
                      ) : null}
                    </li>
                  );
                })}
              </ol>
            </div>
          </section>
        </div>

        {es ? <SiteFooterEs /> : <SiteFooter />}
      </main>
    </>
  );
}
