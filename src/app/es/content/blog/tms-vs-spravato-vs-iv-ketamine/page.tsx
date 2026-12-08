import BlogPostEs from "@/components/es/BlogPostEs";
import { H2, P, A, Callout, Faq, CrisisNote, Ref } from "@/components/es/BlogProse";
import type { Source } from "@/data/medical-review";

const SOURCES: Source[] = [
  { label: "Terapias de estimulación cerebral (incluye la estimulación magnética transcraneal).", href: "https://www.nimh.nih.gov/health/topics/brain-stimulation-therapies/brain-stimulation-therapies", site: "NIMH" },
  { label: "Carta de aprobación de la FDA: Spravato como monoterapia para la depresión resistente al tratamiento (17 de enero de 2025).", href: "https://www.accessdata.fda.gov/drugsatfda_docs/appletter/2025/211243Orig1s016ltr.pdf", site: "FDA" },
  { label: "Aerosol nasal de esketamina (Spravato): información para pacientes.", href: "https://medlineplus.gov/spanish/druginfo/meds/a619017-es.html", site: "MedlinePlus en español" },
];

export default function Page() {
  return (
    <BlogPostEs
      slug="tms-vs-spravato-vs-iv-ketamine"
      subtitle="Tres caminos distintos cuando los antidepresivos no han sido suficientes. Ofrecemos dos. No ofrecemos TMS, y lo decimos desde el principio."
      sources={SOURCES}
      related={[
        { href: "/es/services/spravato", label: "Spravato en nuestra clínica" },
        { href: "/es/services/iv-ketamine-vs-spravato", label: "Ketamina IV frente a Spravato" },
        { href: "/es/services/ketamine-insurance", label: "Seguro y cobertura" },
        { href: "/es/treatments/depression", label: "Ketamina para la depresión" },
      ]}
    >
      <P>
        Si lleva tiempo con <A href="/es/treatments/depression">depresión</A> y los medicamentos o la terapia no
        le han alcanzado, es posible que esté viendo tres nombres al mismo tiempo: TMS, Spravato y ketamina IV.
        No son intercambiables. Actúan de distinta manera, le piden cosas distintas a su semana y el seguro los
        cubre de forma distinta.
      </P>
      <P>
        Rewired Ketamine, una clínica de propiedad local en Aventura, ofrece{" "}
        <A href="/es/services/spravato">Spravato (esketamina)</A> y ketamina IV en la clínica. No ofrecemos TMS.
        Vale la pena decirlo de entrada, para que esta comparación no se lea como un anuncio de lo que nos
        conviene vender.
      </P>

      <H2>Las tres opciones, en palabras sencillas</H2>
      <P>
        <strong>El TMS</strong> (estimulación magnética transcraneal) usa pulsos magnéticos en el cuero cabelludo
        para estimular zonas del cerebro relacionadas con el ánimo. No lleva ketamina. Las sesiones suelen ser
        breves y repetirse muchas veces a lo largo de varias semanas, y en la mayoría de los casos usted puede
        manejar de regreso. Hay dispositivos autorizados o aprobados por la FDA para ciertas indicaciones de
        depresión<Ref n={1} />. Nosotros no lo ofrecemos. Si ese es el camino que más le conviene, lo orientaríamos
        a una clínica que sí lo da.
      </P>
      <P>
        <strong>Spravato</strong> es esketamina, un espray nasal aprobado por la FDA para la depresión resistente
        al tratamiento en adultos, solo o junto con un antidepresivo oral<Ref n={2} />. Se administra en una
        clínica certificada y lo observan al menos dos horas. No puede manejar de regreso. Lo facturamos dentro
        de la red con UnitedHealthcare, Cigna y Aetna. Por lo general se necesita autorización previa, y su plan
        define el copago, el coseguro y el deducible. La cobertura no está garantizada.
      </P>
      <P>
        <strong>La ketamina IV</strong> se da en infusión, en la clínica. No está aprobada por la FDA para la
        depresión, así que este uso es fuera de etiqueta. Puede ayudar a algunas personas con depresión
        resistente al tratamiento, y no a todas. En nuestra clínica se paga de contado. Después de cada visita
        alguien tiene que llevarle a casa. Si quiere comparar solo estas dos opciones, vea nuestra página de{" "}
        <A href="/es/services/iv-ketamine-vs-spravato">ketamina IV frente a Spravato</A>.
      </P>

      <H2>Lado a lado</H2>
      <div className="overflow-x-auto mb-6" tabIndex={0} role="region" aria-label="TMS, Spravato y ketamina IV, lado a lado">
        <table className="w-full text-left border border-[#eee] text-sm md:text-base">
          <thead className="bg-[#F8F5F0] text-[#0B1D36]">
            <tr>
              <th className="p-2 md:p-3"><span className="sr-only">Tema</span></th>
              <th className="p-2 md:p-3">TMS</th>
              <th className="p-2 md:p-3">Spravato</th>
              <th className="p-2 md:p-3">Ketamina IV</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-t border-[#eee]">
              <td className="p-2 md:p-3 font-semibold">Qué es</td>
              <td className="p-2 md:p-3">Estimulación magnética del cerebro, sin medicamento</td>
              <td className="p-2 md:p-3">Espray nasal de esketamina, en clínica</td>
              <td className="p-2 md:p-3">Infusión de ketamina, en clínica</td>
            </tr>
            <tr className="border-t border-[#eee]">
              <td className="p-2 md:p-3 font-semibold">La FDA y la depresión</td>
              <td className="p-2 md:p-3">Dispositivos autorizados o aprobados para ciertas indicaciones</td>
              <td className="p-2 md:p-3">Aprobado para depresión resistente al tratamiento en adultos</td>
              <td className="p-2 md:p-3">Uso fuera de etiqueta para la depresión</td>
            </tr>
            <tr className="border-t border-[#eee]">
              <td className="p-2 md:p-3 font-semibold">Cómo es la visita</td>
              <td className="p-2 md:p-3">Sesiones breves, a menudo cinco días a la semana al inicio</td>
              <td className="p-2 md:p-3">La dosis y al menos dos horas de observación</td>
              <td className="p-2 md:p-3">Una infusión, con monitoreo antes de que se retire</td>
            </tr>
            <tr className="border-t border-[#eee]">
              <td className="p-2 md:p-3 font-semibold">¿Puede manejar usted?</td>
              <td className="p-2 md:p-3">Por lo general, sí</td>
              <td className="p-2 md:p-3">No</td>
              <td className="p-2 md:p-3">No</td>
            </tr>
            <tr className="border-t border-[#eee]">
              <td className="p-2 md:p-3 font-semibold">El seguro, en general</td>
              <td className="p-2 md:p-3">A menudo se cubre si se cumplen los criterios; depende del plan</td>
              <td className="p-2 md:p-3">A menudo se cubre con autorización previa; facturamos UHC, Cigna y Aetna dentro de la red</td>
              <td className="p-2 md:p-3">Por lo general no se cubre; en nuestra clínica se paga de contado, con una factura detallada (superbill)</td>
            </tr>
            <tr className="border-t border-[#eee]">
              <td className="p-2 md:p-3 font-semibold">¿Lo ofrecemos en Rewired?</td>
              <td className="p-2 md:p-3">No</td>
              <td className="p-2 md:p-3">Sí</td>
              <td className="p-2 md:p-3">Sí</td>
            </tr>
          </tbody>
        </table>
      </div>
      <P>
        Los efectos de corto plazo más comunes de Spravato y de la ketamina pueden incluir disociación, mareo,
        náusea, somnolencia y un aumento temporal de la presión. El TMS puede causar molestia en el cuero
        cabelludo o dolor de cabeza y, en raras ocasiones, una convulsión. Ninguno de estos tratamientos es una
        cura, y ninguno ayuda a todas las personas<Ref n={[1, 3]} />.
      </P>

      <H2>Cómo pensar la decisión</H2>
      <P>
        La mejor opción depende de su diagnóstico, de lo que ya haya probado, de si puede acudir varias veces
        por semana, de si tiene quien lo lleve y de lo que su seguro vaya a pagar de verdad. Un profesional que
        conozca su historial debería ayudarle a sopesarlo, incluida una clínica de TMS si ese es el camino que
        encaja.
      </P>
      <P>
        Si está considerando Spravato, empiece por nuestra <A href="/es/services/spravato">página de Spravato</A>{" "}
        y la <A href="/es/services/ketamine-insurance">guía de seguro</A>, donde explicamos la autorización
        previa y lo que su plan todavía puede dejarle a usted. Si solo está comparando los dos tratamientos que
        nosotros damos, la página de{" "}
        <A href="/es/services/iv-ketamine-vs-spravato">ketamina IV frente a Spravato</A> entra en más detalle.
      </P>

      <Callout>
        Nuestra <A href="/es/location">oficina en Aventura</A> atiende a personas de Miami y del resto del
        condado Miami-Dade. La <A href="/es">página de inicio</A> es el mejor lugar para ver cómo empezar.
      </Callout>

      <H2>Preguntas frecuentes</H2>
      <Faq
        items={[
          {
            q: "¿Ustedes ofrecen TMS?",
            a: "No. Ofrecemos Spravato y ketamina IV. Si el TMS es la mejor opción para usted, lo decimos con claridad y lo orientamos a quien sí lo ofrece.",
          },
          {
            q: "¿Cuál es mejor?",
            a: "No hay una respuesta única. Depende de su historial, de su logística y de su seguro. Ninguno cura la depresión, y cualquiera puede no ser el adecuado para usted.",
          },
          {
            q: "¿El seguro cubre la ketamina IV?",
            a: "Por lo general, no. En nuestra clínica se paga de contado. Spravato sí suele ir por el seguro, con autorización previa, cuando el plan lo cubre.",
          },
        ]}
      />

      <CrisisNote />
    </BlogPostEs>
  );
}
