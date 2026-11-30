import BlogPostEs from "@/components/es/BlogPostEs";
import { H2, P, A, UL } from "@/components/es/BlogProse";
import type { Source } from "@/data/medical-review";

const SOURCES: Source[] = [
  { label: "Línea 988 de Prevención del Suicidio y Crisis (ayuda en español: marque 2).", href: "https://988lifeline.org/es/home/", site: "988lifeline.org" },
  { label: "Depresión (folleto en español).", href: "https://www.nimh.nih.gov/health/publications/espanol/depresion-sp", site: "NIMH" },
];

export default function Page() {
  return (
    <BlogPostEs
      slug="holiday-travel-and-depression"
      subtitle="Los aeropuertos, las cenas largas y el cambio de horario pueden mover un ánimo que apenas se sostenía. Cómo planear alrededor de eso."
      sources={SOURCES}
      related={[
        { href: "/es/treatments/depression", label: "Ketamina para la depresión" },
        { href: "/es/content/blog/ketamina-para-la-depresion-en-miami", label: "Guía de ketamina para la depresión" },
        { href: "/es/location", label: "Nuestra ubicación en Aventura" },
        { href: "/es/tools/phq-9-depression-test", label: "Prueba de depresión PHQ-9" },
      ]}
    >
      <P>
        En diciembre se juntan los viajes en pocos días: un vuelo, un cambio de horario, visitas en casa o un
        trayecto largo para ver a la familia. Si usted vive con{" "}
        <A href="/es/treatments/depression">depresión</A>, ese desorden no es solo incómodo. Se acorta el sueño,
        las comidas se vuelven irregulares, las medicinas se toman tarde y, de pronto, regresan dinámicas
        familiares que ya le costaban trabajo.
      </P>
      <P>
        Esto no significa que tenga que cancelar cada viaje. Significa tratar el viaje como parte de su cuidado,
        no como una pausa.
      </P>

      <H2>Lo que suele desarmarse primero</H2>
      <UL>
        <li>
          <strong>El sueño.</strong> Los vuelos temprano, las cenas tarde y una cama que no es la suya fragmentan
          el descanso, y al día siguiente el ánimo suele bajar.
        </li>
        <li>
          <strong>La rutina.</strong> Los anclajes de todos los días —una caminata, la cita con su terapeuta, la
          hora de dormirse— se sueltan en cuanto se llena el calendario.
        </li>
        <li>
          <strong>Los medicamentos y el alcohol.</strong> Los cambios de horario y los días apretados facilitan
          que se le pase una dosis. El alcohol en las reuniones también puede interferir con el sueño y con
          algunos medicamentos.
        </li>
        <li>
          <strong>El estrés familiar.</strong> El duelo, un conflicto o la presión de “estar bien” en estas fechas
          se suman a síntomas que usted ya estaba manejando.
        </li>
      </UL>

      <H2>Si ya tiene un plan de cuidado</H2>
      <P>
        Platique con su psiquiatra o terapeuta antes de salir, aunque sea un momento. Pregunte qué hacer si se le
        desarma el sueño, si se le pasa una dosis o si el ánimo baja mientras está fuera. Lleve medicamento para
        todo el viaje, un poco de más, y guárdelo en el equipaje de mano.
      </P>
      <P>
        Si ya recibe ketamina o Spravato, pregunte en la clínica cómo acomodar las sesiones alrededor del viaje.
        Una sesión no es una forma de “reiniciar” unas fiestas difíciles. Sigue haciendo falta un plan médico,
        quien lo lleve a casa y tiempo para recuperarse. No programe una visita el mismo día que vuela si no va
        a tener conductor ni un lugar tranquilo para descansar.
      </P>

      <H2>Si está pensando en empezar este invierno</H2>
      <P>
        La ketamina y el Spravato no son un arreglo rápido de fin de año. Pueden ayudar a algunas personas con
        depresión resistente al tratamiento, después de una evaluación médica, y no son para todos. Empezar en
        diciembre puede tener sentido si sus síntomas ya le pesan — pero el primer paso es una consulta, no una
        sesión de último momento antes del avión.
      </P>
      <P>
        Nuestra <A href="/es">clínica en Aventura</A> atiende a personas de Miami y del resto del condado
        Miami-Dade. En la <A href="/es/location">página de ubicación</A> están el estacionamiento y cómo llegar,
        y después de cada visita alguien tiene que llevarle a casa.
      </P>

      <H2>Cuidados chicos que sí viajan con usted</H2>
      <UL>
        <li>Cuide su horario de sueño con el mismo recelo con el que cuida la hora de abordar.</li>
        <li>
          Conserve uno o dos hábitos de siempre, aunque sea en versión corta: una caminata breve, una comida a
          su hora, una llamada con quien lo conoce bien y sabe cómo suele estar usted.
        </li>
        <li>
          Decida de antemano cómo va a salir de una reunión si lo necesita, para no improvisar la salida en el
          momento.
        </li>
        <li>Limite el alcohol si de costumbre le empeora el sueño o el ánimo.</li>
      </UL>

      <div className="bg-white border-2 border-[#7A1F1F]/40 rounded-2xl p-6 my-10">
        <h2 className="font-bold mb-3 text-lg text-[#7A1F1F]">Si está pasando por una crisis, busque ayuda hoy</h2>
        <ul className="space-y-2 text-[#333]">
          <li>
            <strong>
              Llame al <a href="tel:988" className="underline">988</a> y marque 2
            </strong>
            , o envíe AYUDA al <a href="sms:988" className="underline">988</a>, para hablar en español con la
            Línea 988 de Prevención del Suicidio y Crisis, las 24 horas.
          </li>
          <li>
            <strong>
              Si está en peligro inmediato, llame al <a href="tel:911" className="underline">911</a>
            </strong>{" "}
            o vaya a la sala de emergencias más cercana.
          </li>
        </ul>
      </div>

    </BlogPostEs>
  );
}
