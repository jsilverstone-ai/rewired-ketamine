// Local area landing pages (English + Spanish twin under /es with the same slug).
// Each city has its own directions, landmarks and FAQ so the pages are not copies of each other.
// Distances are approximate driving distances from the city to our Aventura office
// (2820 NE 214th St #1002). Drive times are deliberately not quoted: the Broward page
// set that precedent, because traffic changes by hour and by starting point.
// Compliance: "may help" wording only, no outcomes, no testimonials, no rankings.

export type AreaPageKey = "north-miami-beach" | "sunny-isles-beach" | "hallandale-beach" | "hollywood";

export const AREA_SLUGS: Record<AreaPageKey, string> = {
  "north-miami-beach": "ketamine-therapy-north-miami-beach",
  "sunny-isles-beach": "ketamine-therapy-sunny-isles-beach",
  "hallandale-beach": "ketamine-therapy-hallandale-beach",
  hollywood: "ketamine-therapy-hollywood",
};

export const GUIDE_SLUG = "how-to-choose-a-ketamine-clinic-in-south-florida";

export type Faq = { q: string; a: string };

type Route = { label: string; text: string };

export type AreaCopy = {
  title: string;
  description: string;
  eyebrow: string;
  h1: string;
  hero: string;
  localHeading: string;
  local: string[];
  directionsHeading: string;
  directionsIntro: string;
  routes: Route[];
  landmarks: string;
  arriveHeading: string;
  arrive: string[];
  faqHeading: string;
  faq: Faq[];
  nearbyHeading: string;
  ctaHeading: string;
  ctaText: string;
  breadcrumb: string;
};

export type AreaPage = {
  key: AreaPageKey;
  slug: string;
  cityEn: string;
  cityEs: string;
  en: AreaCopy;
  es: AreaCopy;
};

const northMiamiBeach: AreaPage = {
  key: "north-miami-beach",
  slug: AREA_SLUGS["north-miami-beach"],
  cityEn: "North Miami Beach",
  cityEs: "North Miami Beach",
  en: {
    title: "Ketamine Therapy Near North Miami Beach | Aventura Clinic",
    description:
      "Ketamine therapy near North Miami Beach, about 3–4 miles north at our Aventura clinic. IV ketamine, a free consultation, and Spanish-speaking care. Plan your ride home.",
    eyebrow: "Aventura • About 3–4 miles north of North Miami Beach",
    h1: "Ketamine Therapy Near North Miami Beach, at Our Clinic in Aventura",
    hero:
      "Our clinic is in Aventura, a short drive north of North Miami Beach on Biscayne Boulevard. We offer in-person IV ketamine, a free first consultation, and Spanish-speaking care.",
    localHeading: "A nearby clinic for people searching from North Miami Beach",
    local: [
      "If you live in North Miami Beach and searched for a ketamine clinic near you, our office is just a few miles north, in the northeast corner of Miami-Dade County. You do not have to cross into another county or drive into downtown Miami to come in for a visit.",
      "Many people who reach out have already tried more than one medication and want to understand what else exists. Wanting to ask about another option is a fair reason to have a conversation. It is not a promise that ketamine therapy will help you. A clinician reviews your history, medicines, and health before deciding whether it may be appropriate.",
    ],
    directionsHeading: "Getting to us from North Miami Beach",
    directionsIntro:
      "Our office is about 3–4 miles north of North Miami Beach by car. These are the routes people most often use:",
    routes: [
      {
        label: "Biscayne Boulevard (US-1)",
        text: "Head north on Biscayne Boulevard through the Ojus area, then turn east toward NE 214th Street.",
      },
      {
        label: "I-95",
        text: "Take I-95 north and exit toward Miami Gardens Drive (NE 183rd Street) or Ives Dairy Road, then head east toward Biscayne Boulevard and NE 214th Street.",
      },
    ],
    landmarks:
      "Our building is the Serena Hotel Offices on NE 214th Street, close to Aventura Mall and Biscayne Boulevard. Nearby construction can make the approach confusing the first time, so look for the Serena Hotel Offices, not “Aventura Medical Center.”",
    arriveHeading: "Parking and arrival",
    arrive: [
      "We share the parking garage with the Serena Hotel.",
      "Park on the 4th or 5th floor of the garage.",
      "Take the Offices elevator (not the Hotel one) to the 10th floor.",
      "Turn right as you exit. Our suite is just down the hallway on the right.",
      "Please arrive about 15 minutes early, and arrange for someone to drive you home after your session.",
    ],
    faqHeading: "Questions from North Miami Beach",
    faq: [
      {
        q: "How far is your clinic from North Miami Beach?",
        a: "Our office at 2820 NE 214th St, Suite 1002, in Aventura is about 3–4 miles north of North Miami Beach by car. Drive time depends on where you start and on traffic, so we don’t quote a number. After every session you will need someone else to drive you home.",
      },
      {
        q: "What is the easiest route from North Miami Beach?",
        a: "Most people head north on Biscayne Boulevard (US-1). Another option is I-95 north, exiting toward Miami Gardens Drive (NE 183rd Street) or Ives Dairy Road and heading east. Look for the Serena Hotel Offices on NE 214th Street.",
      },
      {
        q: "Is the first consultation free?",
        a: "Yes. The first consultation is free, and it is a good time to ask about cost, what a visit involves, and whether ketamine therapy may be appropriate for you before you decide anything.",
      },
      {
        q: "Can I be seen in Spanish?",
        a: "Yes. Our Medical Director, Dr. Jacob Silverstone, is a native Mexican Spanish speaker, and our team offers Spanish-speaking care from your first call through your visits.",
      },
      {
        q: "Do I need a ride home?",
        a: "Yes. You should not drive after an IV ketamine session. Please arrange for someone to take you home, and avoid driving until the next day after a restful sleep, as your clinician advises.",
      },
    ],
    nearbyHeading: "Other areas we serve",
    ctaHeading: "Ready to ask your questions?",
    ctaText:
      "Book a free consultation*, or call or text us. We’ll listen first, whether you’re coming from North Miami Beach or somewhere nearby.",
    breadcrumb: "Ketamine Therapy Near North Miami Beach",
  },
  es: {
    title: "Terapia de ketamina cerca de North Miami Beach | Aventura",
    description:
      "Terapia de ketamina cerca de North Miami Beach, a unas 3–4 millas al norte, en nuestra clínica de Aventura. Ketamina IV, consulta gratuita y atención en español.",
    eyebrow: "Aventura • A unas 3–4 millas al norte de North Miami Beach",
    h1: "Terapia de ketamina cerca de North Miami Beach, en nuestra clínica de Aventura",
    hero:
      "Nuestra clínica está en Aventura, a poca distancia al norte de North Miami Beach por Biscayne Boulevard. Ofrecemos ketamina IV presencial, una primera consulta gratuita* y atención en español.",
    localHeading: "Una clínica cercana para quienes buscan desde North Miami Beach",
    local: [
      "Si usted vive en North Miami Beach y buscó una clínica de ketamina cerca, nuestro consultorio está a unas cuantas millas al norte, en el extremo noreste del condado Miami-Dade. No tiene que cruzar a otro condado ni manejar hasta el centro de Miami para venir a su cita.",
      "Muchas de las personas que nos contactan ya probaron más de un medicamento y quieren saber qué otras opciones existen. Querer preguntar por otra alternativa es una razón válida para platicar. Eso no significa que la terapia con ketamina le vaya a ayudar. Un clínico revisa su historial, sus medicamentos y su salud antes de decidir si puede ser apropiada para usted.",
    ],
    directionsHeading: "Cómo llegar desde North Miami Beach",
    directionsIntro:
      "Nuestro consultorio está a unas 3–4 millas al norte de North Miami Beach en auto. Estas son las rutas que más se usan:",
    routes: [
      {
        label: "Biscayne Boulevard (US-1)",
        text: "Vaya hacia el norte por Biscayne Boulevard, pasando por la zona de Ojus, y luego dé vuelta al este hacia NE 214th Street.",
      },
      {
        label: "I-95",
        text: "Tome la I-95 hacia el norte y salga hacia Miami Gardens Drive (NE 183rd Street) o Ives Dairy Road; después siga al este hacia Biscayne Boulevard y NE 214th Street.",
      },
    ],
    landmarks:
      "Nuestro edificio son las Oficinas del Serena Hotel, en NE 214th Street, cerca de Aventura Mall y de Biscayne Boulevard. Por la construcción cercana, la primera vez puede ser un poco confuso llegar, así que busque las Oficinas del Serena Hotel, no el “Aventura Medical Center”.",
    arriveHeading: "Estacionamiento y llegada",
    arrive: [
      "Compartimos el garaje de estacionamiento con el Serena Hotel.",
      "Estaciónese en el 4.º o 5.º piso del garaje.",
      "Tome el elevador de Oficinas (no el del Hotel) hasta el piso 10.",
      "Al salir del elevador, dé vuelta a la derecha. Nuestro consultorio está un poco más adelante, del lado derecho.",
      "Le pedimos llegar unos 15 minutos antes y organizar que alguien le lleve a casa después de su sesión.",
    ],
    faqHeading: "Preguntas desde North Miami Beach",
    faq: [
      {
        q: "¿Qué tan lejos está su clínica de North Miami Beach?",
        a: "Nuestro consultorio, en 2820 NE 214th St, Suite 1002, Aventura, está a unas 3–4 millas al norte de North Miami Beach en auto. El tiempo de traslado depende de dónde salga y del tráfico, por eso no damos un número. Después de cada sesión alguien más tiene que llevarle a casa.",
      },
      {
        q: "¿Cuál es la ruta más fácil desde North Miami Beach?",
        a: "La mayoría de las personas van hacia el norte por Biscayne Boulevard (US-1). Otra opción es la I-95 hacia el norte, saliendo hacia Miami Gardens Drive (NE 183rd Street) o Ives Dairy Road y siguiendo al este. Busque las Oficinas del Serena Hotel en NE 214th Street.",
      },
      {
        q: "¿La primera consulta es gratuita?",
        a: "Sí. La primera consulta es gratuita, y es un buen momento para preguntar sobre el costo, en qué consiste una visita y si la terapia con ketamina puede ser apropiada para usted antes de decidir cualquier cosa.",
      },
      {
        q: "¿Me pueden atender en español?",
        a: "Sí. Nuestro Director Médico, el Dr. Jacob Silverstone, habla español mexicano como lengua materna, y nuestro equipo ofrece atención en español desde su primera llamada hasta sus visitas.",
      },
      {
        q: "¿Necesito que alguien me lleve a casa?",
        a: "Sí. No debe manejar después de una sesión de ketamina IV. Organice que alguien le lleve a casa y evite manejar hasta el día siguiente, después de haber descansado bien, según le indique su clínico.",
      },
    ],
    nearbyHeading: "Otras zonas que atendemos",
    ctaHeading: "¿Listo para hacer sus preguntas?",
    ctaText:
      "Reserve una consulta gratuita*, o llámenos o envíenos un mensaje de texto. Primero le escuchamos, ya sea que venga de North Miami Beach o de algún lugar cercano.",
    breadcrumb: "Terapia de ketamina cerca de North Miami Beach",
  },
};

const sunnyIslesBeach: AreaPage = {
  key: "sunny-isles-beach",
  slug: AREA_SLUGS["sunny-isles-beach"],
  cityEn: "Sunny Isles Beach",
  cityEs: "Sunny Isles Beach",
  en: {
    title: "Ketamine Therapy Near Sunny Isles Beach | Aventura Clinic",
    description:
      "Ketamine therapy near Sunny Isles Beach, about 4 miles away at our Aventura clinic. IV ketamine, a free consultation, and Spanish-speaking care from a native speaker.",
    eyebrow: "Aventura • About 4 miles from Sunny Isles Beach",
    h1: "Ketamine Therapy Near Sunny Isles Beach, at Our Clinic in Aventura",
    hero:
      "Our clinic is in Aventura, a short drive from Sunny Isles Beach across the William Lehman Causeway. We offer in-person IV ketamine, a free first consultation, and Spanish-speaking care.",
    localHeading: "Coming from the Sunny Isles Beach coastline",
    local: [
      "Sunny Isles Beach sits on the barrier island just south of Aventura, across the Intracoastal Waterway. If you searched for ketamine therapy near Sunny Isles, our office is on the mainland side, in the Serena Hotel Offices on NE 214th Street in Aventura.",
      "Many people from Sunny Isles want to talk through their options in person, with a clinician who takes time to listen. That is how we start: a free conversation about what you have tried, what you are hoping for, and whether ketamine therapy may be a fit. We cannot promise a particular result.",
    ],
    directionsHeading: "Getting to us from Sunny Isles Beach",
    directionsIntro:
      "Our office is about 4 miles from Sunny Isles Beach by car. From the island, the usual route is:",
    routes: [
      {
        label: "Collins Avenue to the William Lehman Causeway (SR 856)",
        text: "Head north on Collins Avenue toward the causeway, then cross west over the Intracoastal to Biscayne Boulevard.",
      },
      {
        label: "Biscayne Boulevard north",
        text: "From Biscayne Boulevard, continue north to NE 214th Street and turn east toward the Serena Hotel Offices.",
      },
    ],
    landmarks:
      "Once you are on the mainland, Aventura Mall is a useful landmark; our building is close by, on NE 214th Street. Look for the Serena Hotel Offices, not “Aventura Medical Center,” because nearby construction can make the approach confusing.",
    arriveHeading: "Parking and arrival",
    arrive: [
      "We share the parking garage with the Serena Hotel.",
      "Park on the 4th or 5th floor of the garage.",
      "Take the Offices elevator (not the Hotel one) to the 10th floor.",
      "Turn right as you exit. Our suite is just down the hallway on the right.",
      "Please arrive about 15 minutes early, and arrange for someone to drive you home after your session.",
    ],
    faqHeading: "Questions from Sunny Isles Beach",
    faq: [
      {
        q: "How far is your clinic from Sunny Isles Beach?",
        a: "Our office at 2820 NE 214th St, Suite 1002, in Aventura is about 4 miles from Sunny Isles Beach by car. Drive time depends on where you start and on traffic, so we don’t quote a number. You will need someone else to drive you home after every session.",
      },
      {
        q: "How do I get from the island to your office?",
        a: "Most people take Collins Avenue north to the William Lehman Causeway (SR 856), cross west to Biscayne Boulevard, and continue north to NE 214th Street. Look for the Serena Hotel Offices.",
      },
      {
        q: "Is the first consultation free?",
        a: "Yes. The first consultation is free, and there is no pressure to decide anything. It is a chance to ask about cost, what a visit involves, and whether ketamine therapy may be appropriate for you.",
      },
      {
        q: "Do you offer care in Spanish?",
        a: "Yes. Our Medical Director, Dr. Jacob Silverstone, is a native Mexican Spanish speaker, and our team offers Spanish-speaking care from your first call through your visits.",
      },
      {
        q: "Can I drive myself home after a session?",
        a: "No. You should not drive after an IV ketamine session. Please arrange a ride home with someone you trust, and avoid driving until the next day after a restful sleep, as your clinician advises.",
      },
    ],
    nearbyHeading: "Other areas we serve",
    ctaHeading: "Ready to ask your questions?",
    ctaText:
      "Book a free consultation*, or call or text us. We’ll listen first, whether you’re coming from Sunny Isles Beach or somewhere nearby.",
    breadcrumb: "Ketamine Therapy Near Sunny Isles Beach",
  },
  es: {
    title: "Terapia de ketamina cerca de Sunny Isles Beach | Aventura",
    description:
      "Terapia de ketamina cerca de Sunny Isles Beach, a unas 4 millas, en nuestra clínica de Aventura. Ketamina IV, consulta gratuita y atención en español.",
    eyebrow: "Aventura • A unas 4 millas de Sunny Isles Beach",
    h1: "Terapia de ketamina cerca de Sunny Isles Beach, en nuestra clínica de Aventura",
    hero:
      "Nuestra clínica está en Aventura, a poca distancia de Sunny Isles Beach cruzando el William Lehman Causeway. Ofrecemos ketamina IV presencial, una primera consulta gratuita* y atención en español.",
    localHeading: "Si viene de la costa de Sunny Isles Beach",
    local: [
      "Sunny Isles Beach está en la isla barrera justo al sur de Aventura, al otro lado del Intracoastal Waterway. Si usted buscó terapia de ketamina cerca de Sunny Isles, nuestro consultorio está del lado de tierra firme, en las Oficinas del Serena Hotel, en NE 214th Street, en Aventura.",
      "Muchas personas de Sunny Isles nos dicen que quieren platicar sobre sus opciones en persona, con un clínico que se tome el tiempo de escuchar. Así empezamos: con una conversación gratuita sobre lo que ya ha probado, lo que espera y si la terapia con ketamina puede ser adecuada para usted. No podemos prometer un resultado en particular.",
    ],
    directionsHeading: "Cómo llegar desde Sunny Isles Beach",
    directionsIntro:
      "Nuestro consultorio está a unas 4 millas de Sunny Isles Beach en auto. Desde la isla, la ruta habitual es:",
    routes: [
      {
        label: "Collins Avenue hacia el William Lehman Causeway (SR 856)",
        text: "Vaya hacia el norte por Collins Avenue hasta el causeway y cruce al oeste sobre el Intracoastal hasta Biscayne Boulevard.",
      },
      {
        label: "Biscayne Boulevard hacia el norte",
        text: "Desde Biscayne Boulevard, siga al norte hasta NE 214th Street y dé vuelta al este hacia las Oficinas del Serena Hotel.",
      },
    ],
    landmarks:
      "Ya en tierra firme, Aventura Mall es un buen punto de referencia; nuestro edificio está cerca, en NE 214th Street. Busque las Oficinas del Serena Hotel, no el “Aventura Medical Center”, porque la construcción cercana puede hacer confuso el camino.",
    arriveHeading: "Estacionamiento y llegada",
    arrive: [
      "Compartimos el garaje de estacionamiento con el Serena Hotel.",
      "Estaciónese en el 4.º o 5.º piso del garaje.",
      "Tome el elevador de Oficinas (no el del Hotel) hasta el piso 10.",
      "Al salir del elevador, dé vuelta a la derecha. Nuestro consultorio está un poco más adelante, del lado derecho.",
      "Le pedimos llegar unos 15 minutos antes y organizar que alguien le lleve a casa después de su sesión.",
    ],
    faqHeading: "Preguntas desde Sunny Isles Beach",
    faq: [
      {
        q: "¿Qué tan lejos está su clínica de Sunny Isles Beach?",
        a: "Nuestro consultorio, en 2820 NE 214th St, Suite 1002, Aventura, está a unas 4 millas de Sunny Isles Beach en auto. El tiempo de traslado depende de dónde salga y del tráfico, por eso no damos un número. Después de cada sesión alguien más tiene que llevarle a casa.",
      },
      {
        q: "¿Cómo llego de la isla a su consultorio?",
        a: "La mayoría de las personas toman Collins Avenue hacia el norte hasta el William Lehman Causeway (SR 856), cruzan al oeste hasta Biscayne Boulevard y siguen al norte hasta NE 214th Street. Busque las Oficinas del Serena Hotel.",
      },
      {
        q: "¿La primera consulta es gratuita?",
        a: "Sí. La primera consulta es gratuita y no hay presión para decidir nada. Es una oportunidad para preguntar sobre el costo, en qué consiste una visita y si la terapia con ketamina puede ser apropiada para usted.",
      },
      {
        q: "¿Ofrecen atención en español?",
        a: "Sí. Nuestro Director Médico, el Dr. Jacob Silverstone, habla español mexicano como lengua materna, y nuestro equipo ofrece atención en español desde su primera llamada hasta sus visitas.",
      },
      {
        q: "¿Puedo manejar de regreso a casa después de una sesión?",
        a: "No. No debe manejar después de una sesión de ketamina IV. Organice que alguien de su confianza le lleve a casa y evite manejar hasta el día siguiente, después de haber descansado bien, según le indique su clínico.",
      },
    ],
    nearbyHeading: "Otras zonas que atendemos",
    ctaHeading: "¿Listo para hacer sus preguntas?",
    ctaText:
      "Reserve una consulta gratuita*, o llámenos o envíenos un mensaje de texto. Primero le escuchamos, ya sea que venga de Sunny Isles Beach o de algún lugar cercano.",
    breadcrumb: "Terapia de ketamina cerca de Sunny Isles Beach",
  },
};

const hallandaleBeach: AreaPage = {
  key: "hallandale-beach",
  slug: AREA_SLUGS["hallandale-beach"],
  cityEn: "Hallandale Beach",
  cityEs: "Hallandale Beach",
  en: {
    title: "Ketamine Therapy Near Hallandale Beach | Aventura Clinic",
    description:
      "Ketamine therapy near Hallandale Beach, just across the county line at our Aventura clinic, about 3 miles away. IV ketamine, a free consultation, and Spanish-speaking care.",
    eyebrow: "Aventura • Just across the county line from Hallandale Beach",
    h1: "Ketamine Therapy Near Hallandale Beach, at Our Clinic in Aventura",
    hero:
      "Our clinic is in Aventura, just south of the Broward County line, about 3 miles from Hallandale Beach. We offer in-person IV ketamine, a free first consultation, and Spanish-speaking care.",
    localHeading: "Just across the county line from Hallandale Beach",
    local: [
      "Hallandale Beach is our closest neighbor to the north. The Broward County line runs between Hallandale Beach and Aventura, so for many people in Hallandale, our office is one of the nearest places to ask about ketamine therapy in person.",
      "If you have been searching from Hallandale and feel like you have tried everything, you are not alone. Many people come to us after daily medicines have not given enough relief. That is a common reason to ask questions. It is not a promise that ketamine therapy will help you; a clinician decides whether it may be appropriate after reviewing your history and health.",
    ],
    directionsHeading: "Getting to us from Hallandale Beach",
    directionsIntro:
      "Our office is about 3 miles south of Hallandale Beach by car. These are the routes people most often use:",
    routes: [
      {
        label: "Federal Highway (US-1)",
        text: "Head south on US-1 across the county line into Aventura, then turn toward NE 214th Street.",
      },
      {
        label: "I-95",
        text: "Take I-95 south and exit toward Hallandale Beach Boulevard or Ives Dairy Road, then head east toward Biscayne Boulevard and NE 214th Street.",
      },
    ],
    landmarks:
      "Gulfstream Park is a well-known landmark on the Hallandale–Aventura side, and Aventura Mall is close to our building. Look for the Serena Hotel Offices on NE 214th Street, not “Aventura Medical Center.”",
    arriveHeading: "Parking and arrival",
    arrive: [
      "We share the parking garage with the Serena Hotel.",
      "Park on the 4th or 5th floor of the garage.",
      "Take the Offices elevator (not the Hotel one) to the 10th floor.",
      "Turn right as you exit. Our suite is just down the hallway on the right.",
      "Please arrive about 15 minutes early, and arrange for someone to drive you home after your session.",
    ],
    faqHeading: "Questions from Hallandale Beach",
    faq: [
      {
        q: "How close is your clinic to Hallandale Beach?",
        a: "Very close. Our office at 2820 NE 214th St, Suite 1002, in Aventura is about 3 miles south of Hallandale Beach, just across the Broward County line. Drive time depends on traffic, so we don’t quote a number. You will need someone else to drive you home after every session.",
      },
      {
        q: "Do I have to go far into Miami-Dade?",
        a: "No. Our office is in the northeast corner of Miami-Dade, right at the Broward line next to Hallandale Beach. Most people from Hallandale reach us on US-1 or I-95 heading south.",
      },
      {
        q: "Is the first consultation free?",
        a: "Yes. The first consultation is free, and it is a good time to ask about cost and what a visit involves before you decide anything.",
      },
      {
        q: "Can I be seen in Spanish?",
        a: "Yes. Our Medical Director, Dr. Jacob Silverstone, is a native Mexican Spanish speaker, and our team offers Spanish-speaking care from your first call through your visits.",
      },
      {
        q: "Do I need a ride home?",
        a: "Yes. You should not drive after an IV ketamine session. Please arrange for someone to take you home, and avoid driving until the next day after a restful sleep, as your clinician advises.",
      },
    ],
    nearbyHeading: "Other areas we serve",
    ctaHeading: "Ready to ask your questions?",
    ctaText:
      "Book a free consultation*, or call or text us. We’ll listen first, whether you’re coming from Hallandale Beach or somewhere nearby.",
    breadcrumb: "Ketamine Therapy Near Hallandale Beach",
  },
  es: {
    title: "Terapia de ketamina cerca de Hallandale Beach | Aventura",
    description:
      "Terapia de ketamina cerca de Hallandale Beach, cruzando la línea del condado, en nuestra clínica de Aventura, a unas 3 millas. Ketamina IV, consulta gratuita y atención en español.",
    eyebrow: "Aventura • Cruzando la línea del condado desde Hallandale Beach",
    h1: "Terapia de ketamina cerca de Hallandale Beach, en nuestra clínica de Aventura",
    hero:
      "Nuestra clínica está en Aventura, justo al sur de la línea con el condado Broward, a unas 3 millas de Hallandale Beach. Ofrecemos ketamina IV presencial, una primera consulta gratuita* y atención en español.",
    localHeading: "Cruzando la línea del condado desde Hallandale Beach",
    local: [
      "Hallandale Beach es nuestro vecino más cercano hacia el norte. La línea del condado Broward pasa entre Hallandale Beach y Aventura, así que para muchas personas de Hallandale nuestro consultorio es uno de los lugares más cercanos para preguntar en persona sobre la terapia con ketamina.",
      "Si ha estado buscando desde Hallandale y siente que ya probó de todo, no está solo. Muchas personas llegan con nosotros después de que los medicamentos diarios no les han dado suficiente alivio. Esa es una razón común para hacer preguntas. No es una promesa de que la terapia con ketamina le vaya a ayudar; un clínico decide si puede ser apropiada después de revisar su historial y su salud.",
    ],
    directionsHeading: "Cómo llegar desde Hallandale Beach",
    directionsIntro:
      "Nuestro consultorio está a unas 3 millas al sur de Hallandale Beach en auto. Estas son las rutas que más se usan:",
    routes: [
      {
        label: "Federal Highway (US-1)",
        text: "Vaya hacia el sur por la US-1, cruce la línea del condado hacia Aventura y luego dé vuelta hacia NE 214th Street.",
      },
      {
        label: "I-95",
        text: "Tome la I-95 hacia el sur y salga hacia Hallandale Beach Boulevard o Ives Dairy Road; después siga al este hacia Biscayne Boulevard y NE 214th Street.",
      },
    ],
    landmarks:
      "Gulfstream Park es un punto de referencia conocido entre Hallandale y Aventura, y Aventura Mall está cerca de nuestro edificio. Busque las Oficinas del Serena Hotel en NE 214th Street, no el “Aventura Medical Center”.",
    arriveHeading: "Estacionamiento y llegada",
    arrive: [
      "Compartimos el garaje de estacionamiento con el Serena Hotel.",
      "Estaciónese en el 4.º o 5.º piso del garaje.",
      "Tome el elevador de Oficinas (no el del Hotel) hasta el piso 10.",
      "Al salir del elevador, dé vuelta a la derecha. Nuestro consultorio está un poco más adelante, del lado derecho.",
      "Le pedimos llegar unos 15 minutos antes y organizar que alguien le lleve a casa después de su sesión.",
    ],
    faqHeading: "Preguntas desde Hallandale Beach",
    faq: [
      {
        q: "¿Qué tan cerca está su clínica de Hallandale Beach?",
        a: "Muy cerca. Nuestro consultorio, en 2820 NE 214th St, Suite 1002, Aventura, está a unas 3 millas al sur de Hallandale Beach, cruzando la línea del condado Broward. El tiempo de traslado depende del tráfico, por eso no damos un número. Después de cada sesión alguien más tiene que llevarle a casa.",
      },
      {
        q: "¿Tengo que ir muy adentro de Miami-Dade?",
        a: "No. Nuestro consultorio está en el extremo noreste de Miami-Dade, justo en la línea con Broward, junto a Hallandale Beach. La mayoría de las personas de Hallandale llegan por la US-1 o la I-95 hacia el sur.",
      },
      {
        q: "¿La primera consulta es gratuita?",
        a: "Sí. La primera consulta es gratuita, y es un buen momento para preguntar sobre el costo y en qué consiste una visita antes de decidir cualquier cosa.",
      },
      {
        q: "¿Me pueden atender en español?",
        a: "Sí. Nuestro Director Médico, el Dr. Jacob Silverstone, habla español mexicano como lengua materna, y nuestro equipo ofrece atención en español desde su primera llamada hasta sus visitas.",
      },
      {
        q: "¿Necesito que alguien me lleve a casa?",
        a: "Sí. No debe manejar después de una sesión de ketamina IV. Organice que alguien le lleve a casa y evite manejar hasta el día siguiente, después de haber descansado bien, según le indique su clínico.",
      },
    ],
    nearbyHeading: "Otras zonas que atendemos",
    ctaHeading: "¿Listo para hacer sus preguntas?",
    ctaText:
      "Reserve una consulta gratuita*, o llámenos o envíenos un mensaje de texto. Primero le escuchamos, ya sea que venga de Hallandale Beach o de algún lugar cercano.",
    breadcrumb: "Terapia de ketamina cerca de Hallandale Beach",
  },
};

const hollywood: AreaPage = {
  key: "hollywood",
  slug: AREA_SLUGS["hollywood"],
  cityEn: "Hollywood",
  cityEs: "Hollywood",
  en: {
    title: "Ketamine Therapy Near Hollywood, FL | Aventura Clinic",
    description:
      "Ketamine therapy near Hollywood, FL, about 5–7 miles south at our Aventura clinic, just over the Broward line. IV ketamine, a free consultation, and Spanish-speaking care.",
    eyebrow: "Aventura • About 5–7 miles south of Hollywood, FL",
    h1: "Ketamine Therapy Near Hollywood, FL, at Our Clinic in Aventura",
    hero:
      "Our clinic is in Aventura, just south of the Broward County line and a short drive from Hollywood through Hallandale Beach. We offer in-person IV ketamine, a free first consultation, and Spanish-speaking care.",
    localHeading: "From Hollywood, FL, down to our Aventura office",
    local: [
      "Hollywood sits in southern Broward, between Fort Lauderdale and Hallandale Beach. If you live in Hollywood, near the Broadwalk or downtown, and searched for a ketamine clinic near you, our office is a few miles south, just over the county line in Aventura.",
      "This page is about getting here from Hollywood. For a broader look at care for people across Broward, including Fort Lauderdale, Pembroke Pines, and Pompano Beach, see our guide to ketamine therapy for Fort Lauderdale and Broward.",
      "Wherever you are starting from, the first step is the same: a free conversation. We listen to what you have tried and explain what IV ketamine involves, including cost. We cannot promise a particular result.",
    ],
    directionsHeading: "Getting to us from Hollywood",
    directionsIntro:
      "Our office is about 5–7 miles south of Hollywood by car. Most people continue south through Hallandale Beach:",
    routes: [
      {
        label: "I-95 south",
        text: "Take I-95 south past Hallandale Beach and exit toward Hallandale Beach Boulevard or Ives Dairy Road, then head east toward Biscayne Boulevard and NE 214th Street.",
      },
      {
        label: "Federal Highway (US-1) south",
        text: "Head south on US-1 through Hallandale Beach and across the county line into Aventura, then turn toward NE 214th Street.",
      },
    ],
    landmarks:
      "Coming south, you will pass through Hallandale Beach before reaching Aventura. Near our building, Aventura Mall and Gulfstream Park are useful landmarks. Look for the Serena Hotel Offices on NE 214th Street, not “Aventura Medical Center.”",
    arriveHeading: "Parking and arrival",
    arrive: [
      "We share the parking garage with the Serena Hotel.",
      "Park on the 4th or 5th floor of the garage.",
      "Take the Offices elevator (not the Hotel one) to the 10th floor.",
      "Turn right as you exit. Our suite is just down the hallway on the right.",
      "Please arrive about 15 minutes early, and arrange for someone to drive you home after your session.",
    ],
    faqHeading: "Questions from Hollywood",
    faq: [
      {
        q: "How far is your clinic from Hollywood, FL?",
        a: "Our office at 2820 NE 214th St, Suite 1002, in Aventura is about 5–7 miles south of Hollywood by car, just over the Broward County line. Drive time depends on where you start and on traffic, so we don’t quote a number. You will need someone else to drive you home after every session.",
      },
      {
        q: "What route do people from Hollywood usually take?",
        a: "Most people continue south on I-95 or US-1 (Federal Highway) through Hallandale Beach and into Aventura. Look for the Serena Hotel Offices on NE 214th Street.",
      },
      {
        q: "Is this different from your Fort Lauderdale and Broward page?",
        a: "This page focuses on Hollywood itself: routes, landmarks, and parking. Our Fort Lauderdale and Broward page covers the wider Broward area.",
      },
      {
        q: "Is the first consultation free?",
        a: "Yes. The first consultation is free, and it is a good time to ask about cost and what a visit involves before you decide anything.",
      },
      {
        q: "Can I be seen in Spanish?",
        a: "Yes. Our Medical Director, Dr. Jacob Silverstone, is a native Mexican Spanish speaker, and our team offers Spanish-speaking care from your first call through your visits.",
      },
      {
        q: "Do I need a ride home?",
        a: "Yes. You should not drive after an IV ketamine session. Please arrange for someone to take you home, and avoid driving until the next day after a restful sleep, as your clinician advises.",
      },
    ],
    nearbyHeading: "Other areas we serve",
    ctaHeading: "Ready to ask your questions?",
    ctaText:
      "Book a free consultation*, or call or text us. We’ll listen first, whether you’re coming from Hollywood or somewhere nearby.",
    breadcrumb: "Ketamine Therapy Near Hollywood, FL",
  },
  es: {
    title: "Terapia de ketamina cerca de Hollywood, FL | Aventura",
    description:
      "Terapia de ketamina cerca de Hollywood, FL, a unas 5–7 millas al sur, en nuestra clínica de Aventura. Ketamina IV, consulta gratuita y atención en español.",
    eyebrow: "Aventura • A unas 5–7 millas al sur de Hollywood, FL",
    h1: "Terapia de ketamina cerca de Hollywood, FL, en nuestra clínica de Aventura",
    hero:
      "Nuestra clínica está en Aventura, justo al sur de la línea con el condado Broward y a poca distancia de Hollywood pasando por Hallandale Beach. Ofrecemos ketamina IV presencial, una primera consulta gratuita* y atención en español.",
    localHeading: "De Hollywood, FL, a nuestro consultorio en Aventura",
    local: [
      "Hollywood está en el sur de Broward, entre Fort Lauderdale y Hallandale Beach. Si usted vive en Hollywood, cerca del Broadwalk o del centro, y buscó una clínica de ketamina cerca, nuestro consultorio está a unas cuantas millas al sur, cruzando la línea del condado, en Aventura.",
      "Esta página trata sobre cómo llegar desde Hollywood. Para una visión más amplia de la atención para personas de todo Broward, incluidos Fort Lauderdale, Pembroke Pines y Pompano Beach, vea nuestra guía de terapia de ketamina para Fort Lauderdale y Broward (en inglés).",
      "Venga de donde venga, el primer paso es el mismo: una conversación gratuita. Le escuchamos sobre lo que ya ha probado y le explicamos en qué consiste la ketamina IV, incluido el costo. No podemos prometer un resultado en particular.",
    ],
    directionsHeading: "Cómo llegar desde Hollywood",
    directionsIntro:
      "Nuestro consultorio está a unas 5–7 millas al sur de Hollywood en auto. La mayoría de las personas siguen al sur pasando por Hallandale Beach:",
    routes: [
      {
        label: "I-95 hacia el sur",
        text: "Tome la I-95 hacia el sur, pase Hallandale Beach y salga hacia Hallandale Beach Boulevard o Ives Dairy Road; después siga al este hacia Biscayne Boulevard y NE 214th Street.",
      },
      {
        label: "Federal Highway (US-1) hacia el sur",
        text: "Vaya hacia el sur por la US-1, pase por Hallandale Beach, cruce la línea del condado hacia Aventura y dé vuelta hacia NE 214th Street.",
      },
    ],
    landmarks:
      "Al venir hacia el sur, pasará por Hallandale Beach antes de llegar a Aventura. Cerca de nuestro edificio, Aventura Mall y Gulfstream Park son buenos puntos de referencia. Busque las Oficinas del Serena Hotel en NE 214th Street, no el “Aventura Medical Center”.",
    arriveHeading: "Estacionamiento y llegada",
    arrive: [
      "Compartimos el garaje de estacionamiento con el Serena Hotel.",
      "Estaciónese en el 4.º o 5.º piso del garaje.",
      "Tome el elevador de Oficinas (no el del Hotel) hasta el piso 10.",
      "Al salir del elevador, dé vuelta a la derecha. Nuestro consultorio está un poco más adelante, del lado derecho.",
      "Le pedimos llegar unos 15 minutos antes y organizar que alguien le lleve a casa después de su sesión.",
    ],
    faqHeading: "Preguntas desde Hollywood",
    faq: [
      {
        q: "¿Qué tan lejos está su clínica de Hollywood, FL?",
        a: "Nuestro consultorio, en 2820 NE 214th St, Suite 1002, Aventura, está a unas 5–7 millas al sur de Hollywood en auto, cruzando la línea del condado Broward. El tiempo de traslado depende de dónde salga y del tráfico, por eso no damos un número. Después de cada sesión alguien más tiene que llevarle a casa.",
      },
      {
        q: "¿Qué ruta usan normalmente las personas de Hollywood?",
        a: "La mayoría sigue al sur por la I-95 o la US-1 (Federal Highway), pasa por Hallandale Beach y entra a Aventura. Busque las Oficinas del Serena Hotel en NE 214th Street.",
      },
      {
        q: "¿Esta página es diferente de su página de Fort Lauderdale y Broward?",
        a: "Esta página se enfoca en Hollywood: rutas, puntos de referencia y estacionamiento. Nuestra página de Fort Lauderdale y Broward (en inglés) cubre la zona más amplia de Broward.",
      },
      {
        q: "¿La primera consulta es gratuita?",
        a: "Sí. La primera consulta es gratuita, y es un buen momento para preguntar sobre el costo y en qué consiste una visita antes de decidir cualquier cosa.",
      },
      {
        q: "¿Me pueden atender en español?",
        a: "Sí. Nuestro Director Médico, el Dr. Jacob Silverstone, habla español mexicano como lengua materna, y nuestro equipo ofrece atención en español desde su primera llamada hasta sus visitas.",
      },
      {
        q: "¿Necesito que alguien me lleve a casa?",
        a: "Sí. No debe manejar después de una sesión de ketamina IV. Organice que alguien le lleve a casa y evite manejar hasta el día siguiente, después de haber descansado bien, según le indique su clínico.",
      },
    ],
    nearbyHeading: "Otras zonas que atendemos",
    ctaHeading: "¿Listo para hacer sus preguntas?",
    ctaText:
      "Reserve una consulta gratuita*, o llámenos o envíenos un mensaje de texto. Primero le escuchamos, ya sea que venga de Hollywood o de algún lugar cercano.",
    breadcrumb: "Terapia de ketamina cerca de Hollywood, FL",
  },
};

export const AREA_PAGES: AreaPage[] = [northMiamiBeach, sunnyIslesBeach, hallandaleBeach, hollywood];

export function getAreaPage(key: AreaPageKey): AreaPage {
  const page = AREA_PAGES.find((p) => p.key === key);
  if (!page) throw new Error(`Unknown area page: ${key}`);
  return page;
}
