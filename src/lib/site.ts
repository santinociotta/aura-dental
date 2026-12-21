import { SITE_URL } from "@/lib/deploy";

// Datos de la clínica (ficticia, para portfolio). Cambialos acá y se actualizan en todo el sitio.
export const site = {
  name: "Aura Dental",
  url: SITE_URL,
  address: {
    street: "Gurruchaga 1650",
    area: "Palermo Soho",
    city: "Ciudad Autónoma de Buenos Aires",
    short: "Gurruchaga 1650, Palermo, CABA",
    mapQuery: "Gurruchaga 1650, Palermo, Buenos Aires, Argentina",
  },
  // Número de ejemplo: no pertenece a nadie. Reemplazalo por el real.
  phoneDisplay: "+54 9 11 0000-0000",
  phoneHref: "tel:+5491100000000",
  whatsappHref:
    "https://wa.me/5491100000000?text=Hola%20Aura%20Dental%2C%20quiero%20hacer%20una%20consulta",
  email: "turnos@aura-dental.example.com",
  hours: [
    { days: "Lunes a viernes", time: "9 a 20 h" },
    { days: "Sábados", time: "9 a 14 h" },
    { days: "Domingos y feriados", time: "Cerrado" },
  ],
  rating: { value: "4,9", count: 312 },
} as const;

export const navLinks = [
  { href: "#tratamientos", label: "Tratamientos" },
  { href: "#resultados", label: "Resultados" },
  { href: "#resenas", label: "Reseñas" },
  { href: "#ubicacion", label: "Ubicación" },
] as const;

export const treatments = [
  {
    slug: "diseno-de-sonrisa",
    name: "Diseño de sonrisa",
    duration: "2 a 4 semanas",
    description:
      "Escaneamos tu boca en 3D y diseñamos la sonrisa con vos frente a la pantalla. Ves el resultado antes de empezar y decidís cada detalle.",
  },
  {
    slug: "alineadores-invisibles",
    name: "Alineadores invisibles",
    duration: "6 a 18 meses",
    description:
      "Placas transparentes a medida que corrigen la posición de tus dientes sin brackets. Te las sacás para comer.",
  },
  {
    slug: "blanqueamiento-led",
    name: "Blanqueamiento LED",
    duration: "1 sesión de 90 min",
    description:
      "Hasta ocho tonos más claro en una sola visita, con gel protector para evitar la sensibilidad.",
  },
  {
    slug: "implantes",
    name: "Implantes",
    duration: "3 a 6 meses",
    description:
      "Reemplazamos piezas perdidas con implantes de titanio planificados por tomografía, con cirugía guiada.",
  },
  {
    slug: "carillas-de-porcelana",
    name: "Carillas de porcelana",
    duration: "2 a 3 sesiones",
    description:
      "Láminas finas que corrigen forma, color y pequeñas separaciones, con un acabado que imita el esmalte natural.",
  },
  {
    slug: "limpieza-profunda",
    name: "Limpieza profunda",
    duration: "1 sesión de 60 min",
    description:
      "Ultrasonido, pulido y control de encías. La base de cualquier tratamiento estético y de una boca sana.",
  },
] as const;

export type TreatmentSlug = (typeof treatments)[number]["slug"];

const unsplash = (id: string) => `https://images.unsplash.com/photo-${id}`;

export const images = {
  hero: unsplash("1580489944761-15a19d654956"),
  clinic: unsplash("1629909613654-28e377c37b09"),
  aligners: unsplash("1564420228450-d9a5bc8d6565"),
  chair: unsplash("1728342057953-94bfad8f0e7e"),
  caseWhitening: unsplash("1677026010083-78ec7f1b84ed"),
  caseDesign: unsplash("1489278353717-f64c6ee8a4d2"),
  caseVeneers: unsplash("1548382131-e0ebb1f0cdea"),
} as const;

export const SELECT_TREATMENT_EVENT = "aura:select-treatment";
