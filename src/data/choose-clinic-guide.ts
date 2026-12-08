// "How to choose a ketamine clinic in South Florida" — neutral checklist, English + Spanish.
// Does not name any other clinic. "may help" wording only; no outcomes, testimonials or rankings.

export type GuideItem = { t: string; d: string; ask: string[] };
export type GuideSection = { id: string; heading: string; intro?: string; items: GuideItem[] };

export type GuideCopy = {
  title: string;
  description: string;
  eyebrow: string;
  h1: string;
  hero: string;
  intro: string[];
  checklistHeading: string;
  askLabel: string;
  sections: GuideSection[];
  redFlagsHeading: string;
  redFlags: string[];
  usHeading: string;
  us: string[];
  faqHeading: string;
  faq: { q: string; a: string }[];
  ctaHeading: string;
  ctaText: string;
  consult: string;
  disclaimer: string;
};

export const GUIDE_EN: GuideCopy = {
  title: "How to Choose a Ketamine Clinic in South Florida",
  description:
    "A neutral checklist for choosing a ketamine clinic in South Florida: licenses, medical screening, monitoring, pricing, Spanish-language care, aftercare, and insurance and Spravato questions.",
  eyebrow: "A neutral checklist • South Florida",
  h1: "How to Choose a Ketamine Clinic in South Florida",
  hero:
    "There are many ketamine clinics across Miami-Dade and Broward. This checklist helps you compare them calmly, with the questions worth asking before you book.",
  intro: [
    "Choosing where to go for ketamine therapy is a personal decision, and it helps to know what to look for. The points below are general and apply to any clinic, including ours. Use them to compare options and to prepare questions for a consultation.",
    "Ketamine for mental health conditions and chronic pain is used off-label, meaning the FDA has not approved it for those uses. Spravato (esketamine) is FDA-approved for treatment-resistant depression in adults and is given under observation in a certified setting. Either way, a licensed clinician should decide whether treatment may be appropriate for you.",
  ],
  checklistHeading: "The checklist",
  askLabel: "Questions to ask",
  sections: [
    {
      id: "licenses",
      heading: "1. Licensed clinicians and license types",
      items: [
        {
          t: "Know who will care for you, and what license they hold.",
          d: "In Florida, clinicians are licensed by the state. Ask for the name and license type of the clinicians who evaluate you and who are present during treatment, for example a physician (MD or DO), a podiatric physician (DPM), or an advanced practice registered nurse such as a psychiatric mental health nurse practitioner (PMHNP-BC, APRN). You can look up a Florida license for free on the Florida Department of Health’s license verification website.",
          ask: [
            "Who will evaluate me before treatment, and what is their license type?",
            "Who is present during my session?",
          ],
        },
      ],
    },
    {
      id: "screening",
      heading: "2. Medical screening before treatment",
      items: [
        {
          t: "A careful screening should come before any session.",
          d: "Ketamine can raise blood pressure and is not appropriate for everyone. A clinic should review your medical and mental health history, current medicines, and blood pressure, and should be willing to tell you if it is not a good fit.",
          ask: [
            "What does your screening include?",
            "Will you coordinate with my current doctor or psychiatrist if I agree?",
          ],
        },
      ],
    },
    {
      id: "monitoring",
      heading: "3. Monitoring during infusions",
      items: [
        {
          t: "Ask how you are monitored during and after each session.",
          d: "During an IV ketamine session, a clinical team should stay nearby and keep an eye on how you are doing, including vital signs such as blood pressure. Ask how long you stay afterward and when it is safe to leave with your ride.",
          ask: [
            "Who monitors me during the infusion, and what do they check?",
            "How long do I stay after the infusion before I leave?",
          ],
        },
      ],
    },
    {
      id: "pricing",
      heading: "4. Transparent pricing",
      items: [
        {
          t: "You should be able to understand the cost before you start.",
          d: "Ask for the price per session and for a typical series, whether the consultation costs anything, and whether there are extra fees. Ask whether HSA or FSA funds can be used, and whether a superbill is available for you to submit to your insurer.",
          ask: [
            "What is the total cost of a typical series, and is anything extra?",
            "Is the first consultation free?",
          ],
        },
      ],
    },
    {
      id: "spanish",
      heading: "5. Spanish-language care",
      items: [
        {
          t: "If Spanish is the language you are most comfortable in, ask whether you can be cared for in Spanish.",
          d: "Talking about how you feel is easier in your own language. Ask whether a clinician or staff member can speak with you in Spanish from the first call through your visits, not only at check-in.",
          ask: ["Can I have my consultation and sessions in Spanish?"],
        },
      ],
    },
    {
      id: "aftercare",
      heading: "6. Aftercare and integration",
      items: [
        {
          t: "Ask what support you get after each session.",
          d: "Some clinics offer follow-up, integration-focused talk therapy, or coordination with your other providers. Ask what is included, what costs extra, and how to reach the clinic if you have questions between visits.",
          ask: [
            "What follow-up is included after my sessions?",
            "Do you offer integration or talk therapy, and is it included?",
          ],
        },
      ],
    },
    {
      id: "insurance",
      heading: "7. Insurance and Spravato questions",
      items: [
        {
          t: "Coverage depends on the treatment and on your plan.",
          d: "IV ketamine is usually self-pay. Spravato may be covered by some insurance plans, but coverage varies and is not guaranteed, and prior authorization may be required. Spravato is only available through a restricted program called the Spravato REMS, so a clinic offering it must be certified in that program.",
          ask: [
            "Do you offer Spravato, and are you certified in the Spravato REMS program?",
            "Is Spravato in-network with my insurance plan, and who handles prior authorization?",
            "What might I pay out of pocket, such as copays or a deductible?",
          ],
        },
      ],
    },
  ],
  redFlagsHeading: "Signs to pause and ask more questions",
  redFlags: [
    "Promises of a cure, guaranteed results, or a specific outcome.",
    "No medical screening before the first session.",
    "No clear answer about who monitors you during treatment.",
    "Prices that are unclear or change without explanation.",
    "Pressure to buy a large package before you have spoken with a clinician.",
  ],
  usHeading: "About our clinic",
  us: [
    "Rewired Ketamine is a locally owned clinic in Aventura, at 2820 NE 214th St, Suite 1002. Our clinical leadership includes Jacob Silverstone, DPM, Medical Director, and Kelsey Vivatson, PMHNP-BC, APRN, Clinical Director. We offer in-person IV ketamine, a free first consultation, and Spanish-speaking care. Dr. Silverstone is a native Mexican Spanish speaker.",
  ],
  faqHeading: "Common questions",
  faq: [
    {
      q: "Is ketamine therapy FDA-approved for depression?",
      a: "IV ketamine is used off-label for depression and other mental health conditions, meaning the FDA has not approved it for those uses. Spravato (esketamine) nasal spray is FDA-approved for treatment-resistant depression in adults.",
    },
    {
      q: "How can I check a clinician’s Florida license?",
      a: "The Florida Department of Health offers a free online license verification search. You can search by the clinician’s name to see their license type and status.",
    },
    {
      q: "Do I need a ride home after ketamine therapy?",
      a: "Yes. You should not drive after IV ketamine or Spravato. Plan for someone to drive you home, and avoid driving until the next day after a restful sleep, as your clinician advises.",
    },
  ],
  ctaHeading: "Have questions for us?",
  ctaText: "Book a free consultation*, or call or text us. We’ll listen first.",
  consult: "Free Consultation",
  disclaimer:
    "This guide is for general education and is not medical advice. Individual responses vary, and nothing here is a promise of results. A licensed clinician decides whether treatment is appropriate for you.",
};

export const GUIDE_ES: GuideCopy = {
  title: "Cómo elegir una clínica de ketamina en el sur de Florida",
  description:
    "Una lista neutral para elegir una clínica de ketamina en el sur de Florida: licencias, evaluación médica, monitoreo, precios, atención en español, seguimiento e integración, y preguntas sobre seguros y Spravato.",
  eyebrow: "Una lista neutral • Sur de Florida",
  h1: "Cómo elegir una clínica de ketamina en el sur de Florida",
  hero:
    "Hay muchas clínicas de ketamina en Miami-Dade y Broward. Esta lista le ayuda a compararlas con calma, con las preguntas que vale la pena hacer antes de reservar.",
  intro: [
    "Elegir dónde recibir terapia con ketamina es una decisión personal, y ayuda saber qué buscar. Los puntos siguientes son generales y aplican a cualquier clínica, incluida la nuestra. Úselos para comparar opciones y preparar preguntas para una consulta.",
    "La ketamina para condiciones de salud mental y dolor crónico se usa fuera de indicación, es decir, la FDA no la ha aprobado para esos usos. Spravato (esketamina) está aprobado por la FDA para la depresión resistente al tratamiento en adultos y se administra bajo observación en un lugar certificado. En cualquier caso, un clínico con licencia debe decidir si el tratamiento puede ser apropiado para usted.",
  ],
  checklistHeading: "La lista de verificación",
  askLabel: "Preguntas para hacer",
  sections: [
    {
      id: "licenses",
      heading: "1. Clínicos con licencia y tipo de licencia",
      items: [
        {
          t: "Sepa quién le va a atender y qué licencia tiene.",
          d: "En Florida, los clínicos tienen licencia del estado. Pregunte el nombre y el tipo de licencia de los clínicos que le evalúan y que están presentes durante el tratamiento, por ejemplo un médico (MD o DO), un médico podiatra (DPM) o una enfermera de práctica avanzada, como una enfermera practicante de salud mental psiquiátrica (PMHNP-BC, APRN). Puede verificar una licencia de Florida gratis en el sitio de verificación de licencias del Departamento de Salud de Florida.",
          ask: [
            "¿Quién me va a evaluar antes del tratamiento y qué tipo de licencia tiene?",
            "¿Quién está presente durante mi sesión?",
          ],
        },
      ],
    },
    {
      id: "screening",
      heading: "2. Evaluación médica antes del tratamiento",
      items: [
        {
          t: "Antes de cualquier sesión debe haber una evaluación cuidadosa.",
          d: "La ketamina puede subir la presión arterial y no es apropiada para todos. Una clínica debe revisar su historial médico y de salud mental, los medicamentos que toma y su presión arterial, y debe estar dispuesta a decirle si no es una buena opción para usted.",
          ask: [
            "¿Qué incluye su evaluación?",
            "¿Se coordinan con mi médico o psiquiatra actual si yo estoy de acuerdo?",
          ],
        },
      ],
    },
    {
      id: "monitoring",
      heading: "3. Monitoreo durante las infusiones",
      items: [
        {
          t: "Pregunte cómo le monitorean durante y después de cada sesión.",
          d: "Durante una sesión de ketamina IV, un equipo clínico debe permanecer cerca y estar pendiente de cómo se siente, incluidos los signos vitales como la presión arterial. Pregunte cuánto tiempo se queda después y cuándo es seguro irse con quien le lleve a casa.",
          ask: [
            "¿Quién me monitorea durante la infusión y qué revisa?",
            "¿Cuánto tiempo me quedo después de la infusión antes de irme?",
          ],
        },
      ],
    },
    {
      id: "pricing",
      heading: "4. Precios transparentes",
      items: [
        {
          t: "Usted debe poder entender el costo antes de empezar.",
          d: "Pregunte el precio por sesión y por una serie típica, si la consulta tiene costo y si hay cargos adicionales. Pregunte si puede usar fondos de HSA o FSA, y si le dan un superbill (recibo detallado) para enviarlo a su seguro.",
          ask: [
            "¿Cuál es el costo total de una serie típica? ¿Hay algo adicional?",
            "¿La primera consulta es gratuita?",
          ],
        },
      ],
    },
    {
      id: "spanish",
      heading: "5. Atención en español",
      items: [
        {
          t: "Si el español es el idioma en el que se siente más cómodo, pregunte si le pueden atender en español.",
          d: "Hablar de cómo se siente es más fácil en su propio idioma. Pregunte si un clínico o alguien del equipo puede hablar con usted en español desde la primera llamada hasta sus visitas, no solo al registrarse.",
          ask: ["¿Puedo tener mi consulta y mis sesiones en español?"],
        },
      ],
    },
    {
      id: "aftercare",
      heading: "6. Seguimiento e integración",
      items: [
        {
          t: "Pregunte qué apoyo recibe después de cada sesión.",
          d: "Algunas clínicas ofrecen seguimiento, terapia de conversación enfocada en la integración o coordinación con sus otros proveedores. Pregunte qué está incluido, qué tiene costo extra y cómo comunicarse con la clínica si tiene dudas entre visitas.",
          ask: [
            "¿Qué seguimiento está incluido después de mis sesiones?",
            "¿Ofrecen integración o terapia de conversación? ¿Está incluida?",
          ],
        },
      ],
    },
    {
      id: "insurance",
      heading: "7. Preguntas sobre seguros y Spravato",
      items: [
        {
          t: "La cobertura depende del tratamiento y de su plan.",
          d: "La ketamina IV normalmente se paga de forma particular. Spravato puede estar cubierto por algunos planes de seguro, pero la cobertura varía y no está garantizada, y puede requerir autorización previa. Spravato solo está disponible a través de un programa restringido llamado Spravato REMS, así que una clínica que lo ofrece debe estar certificada en ese programa.",
          ask: [
            "¿Ofrecen Spravato y están certificados en el programa Spravato REMS?",
            "¿Spravato está dentro de la red de mi plan de seguro, y quién se encarga de la autorización previa?",
            "¿Cuánto podría pagar de mi bolsillo, como copagos o deducible?",
          ],
        },
      ],
    },
  ],
  redFlagsHeading: "Señales para hacer una pausa y preguntar más",
  redFlags: [
    "Promesas de cura, resultados garantizados o un resultado específico.",
    "Que no haya evaluación médica antes de la primera sesión.",
    "Que no haya una respuesta clara sobre quién le monitorea durante el tratamiento.",
    "Precios que no están claros o que cambian sin explicación.",
    "Presión para comprar un paquete grande antes de haber hablado con un clínico.",
  ],
  usHeading: "Sobre nuestra clínica",
  us: [
    "Rewired Ketamine es una clínica de propiedad local en Aventura, en 2820 NE 214th St, Suite 1002. Nuestro liderazgo clínico incluye a Jacob Silverstone, DPM, Director Médico, y a Kelsey Vivatson, PMHNP-BC, APRN, Directora Clínica. Ofrecemos ketamina IV presencial, una primera consulta gratuita* y atención en español. El Dr. Silverstone habla español mexicano como lengua materna.",
  ],
  faqHeading: "Preguntas comunes",
  faq: [
    {
      q: "¿La terapia con ketamina está aprobada por la FDA para la depresión?",
      a: "La ketamina IV se usa fuera de indicación para la depresión y otras condiciones de salud mental, es decir, la FDA no la ha aprobado para esos usos. El aerosol nasal Spravato (esketamina) está aprobado por la FDA para la depresión resistente al tratamiento en adultos.",
    },
    {
      q: "¿Cómo puedo verificar la licencia de Florida de un clínico?",
      a: "El Departamento de Salud de Florida ofrece una búsqueda gratuita en línea para verificar licencias. Puede buscar por el nombre del clínico para ver su tipo de licencia y su estado.",
    },
    {
      q: "¿Necesito que alguien me lleve a casa después de la terapia con ketamina?",
      a: "Sí. No debe manejar después de la ketamina IV ni de Spravato. Organice que alguien le lleve a casa y evite manejar hasta el día siguiente, después de haber descansado bien, según le indique su clínico.",
    },
  ],
  ctaHeading: "¿Tiene preguntas para nosotros?",
  ctaText: "Reserve una consulta gratuita*, o llámenos o envíenos un mensaje de texto. Primero le escuchamos.",
  consult: "Consulta Gratuita",
  disclaimer:
    "Esta guía es solo para fines educativos y no es un consejo médico. Las respuestas individuales varían, y nada de lo aquí escrito es una promesa de resultados. Un clínico con licencia decide si el tratamiento es apropiado para usted.",
};
