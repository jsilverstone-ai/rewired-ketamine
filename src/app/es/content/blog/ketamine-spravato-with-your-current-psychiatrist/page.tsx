import BlogPostEs from "@/components/es/BlogPostEs";
import { H2, P, A, UL, Callout, Faq, CrisisNote } from "@/components/es/BlogProse";
import type { Source } from "@/data/medical-review";

const SOURCES: Source[] = [
  { label: "Carta de aprobación de la FDA: Spravato como monoterapia para la depresión resistente al tratamiento (17 de enero de 2025).", href: "https://www.accessdata.fda.gov/drugsatfda_docs/appletter/2025/211243Orig1s016ltr.pdf", site: "FDA" },
  { label: "Aerosol nasal de esketamina (Spravato): información para pacientes.", href: "https://medlineplus.gov/spanish/druginfo/meds/a619017-es.html", site: "MedlinePlus en español" },
];

export default function Page() {
  return (
    <BlogPostEs
      slug="ketamine-spravato-with-your-current-psychiatrist"
      subtitle="Este tratamiento puede ir junto al profesional que ya lo cuida. No estamos aquí para quitarle a su médico."
      sources={SOURCES}
      related={[
        { href: "/es/content/blog/spravato-esketamina-en-espanol", label: "Spravato (esketamina) en español" },
        { href: "/es/services/talk-therapy", label: "Terapia de conversación" },
        { href: "/es/treatments/depression", label: "Ketamina para la depresión" },
        { href: "/es/services/ketamine-insurance", label: "Seguro y Spravato" },
      ]}
    >
      <P>
        Muchas personas que consideran <A href="/es/services/spravato">Spravato</A> o la ketamina IV ya tienen un
        psiquiatra, un terapeuta o ambos. Esa relación no tiene que terminarse para empezar aquí. En Rewired Ketamine,
        el cuidado está pensado para complementar al profesional que ya lo atiende, no para sustituirlo.
      </P>
      <P>
        No buscamos quedarnos con su seguimiento de todos los días. Si un médico lo refirió, ese médico sigue siendo
        su médico. Si nos encontró por su cuenta, puede conservar al equipo que ya confía en usted.
      </P>

      <H2>Cómo nos coordinamos, con su permiso</H2>
      <P>
        Con su autorización, nos coordinamos con su equipo actual y lo mantenemos al tanto de su plan y de su
        evolución. En la práctica, eso suele ser una solicitud de su expediente o un resumen breve, y una forma de
        que su psiquiatra o terapeuta nos localice si surge una duda de medicamentos o de seguridad.
      </P>
      <P>
        Nada se comparte si usted no está de acuerdo. Usted decide qué se envía y a quién. Si no tiene terapeuta y
        desea uno, también ofrecemos <A href="/es/services/talk-therapy">terapia de conversación</A> y podemos
        ayudarle a encontrar a alguien. Eso es una opción, no una condición para cambiar de profesional.
      </P>

      <H2>Qué conviene preguntarle a su psiquiatra o terapeuta</H2>
      <P>Una plática corta antes de empezar evita confusiones después. Estas preguntas suelen ayudar:</P>
      <UL>
        <li>¿Le parece bien que yo agregue ketamina o Spravato a mi plan actual?</li>
        <li>¿Hay medicamentos que yo tomo y que la clínica debería conocer?</li>
        <li>¿Debo cambiar o suspender algún medicamento antes de una sesión? (No suspenda nada por su cuenta.)</li>
        <li>¿Qué le gustaría saber después de las primeras visitas?</li>
        <li>Si mi ánimo o mi sueño cambian entre sesiones, ¿a quién llamo primero?</li>
      </UL>

      <H2>Medicamentos y seguro</H2>
      <P>
        Muchas personas siguen con su antidepresivo mientras reciben ketamina IV. En el caso de Spravato, la FDA
        permite usarlo solo o junto con un antidepresivo oral para la depresión resistente al tratamiento en
        adultos. Esa decisión se toma con su profesional de salud, revisando su historial.
      </P>
      <P>
        Si va a usar el seguro para Spravato, lo facturamos dentro de la red con UnitedHealthcare, Cigna y Aetna.
        Por lo general se necesita autorización previa, y su plan —no la clínica— define su copago, su
        coseguro y su deducible. La cobertura no está garantizada. Algunos seguros piden que quien receta sea
        psiquiatra o consulte con uno. Los detalles están en nuestra{" "}
        <A href="/es/services/ketamine-insurance">página de seguro</A>.
      </P>

      <Callout>
        Su psiquiatra o terapeuta conoce su historia de más largo plazo. Nosotros nos concentramos en si la
        ketamina o el Spravato son apropiados, en las sesiones mismas y en mantener la comunicación. Si hay que
        cambiar un medicamento de todos los días, esa conversación le corresponde a quien se lo receta, con
        nuestra opinión cuando usted la quiera.
      </Callout>

      <P>
        Si viene de Miami o de otra parte del condado Miami-Dade, nuestra{" "}
        <A href="/es/location">clínica en Aventura</A> es el consultorio, y la{" "}
        <A href="/es">página de inicio</A> explica cómo dar el primer paso. También puede leer sobre la{" "}
        <A href="/es/treatments/depression">ketamina para la depresión</A>.
      </P>

      <H2>Preguntas frecuentes</H2>
      <Faq
        items={[
          {
            q: "¿Tengo que dejar a mi psiquiatra para empezar?",
            a: "No. El cuidado aquí está pensado para ir junto al profesional que ya lo atiende, no para reemplazarlo.",
          },
          {
            q: "¿Ustedes se comunican con mi médico?",
            a: "Sí, si usted nos da permiso. Nada se comparte sin su autorización.",
          },
          {
            q: "¿Me van a cambiar los antidepresivos el primer día?",
            a: "No de manera automática, y nunca debe suspenderlos por su cuenta. Cualquier cambio se platica con quien se los receta.",
          },
        ]}
      />

      <CrisisNote />
    </BlogPostEs>
  );
}
