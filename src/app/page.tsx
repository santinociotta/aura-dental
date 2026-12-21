import { BeforeAfter } from "@/components/before-after";
import { BookingSection } from "@/components/booking-section";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/hero";
import { Navbar } from "@/components/navbar";
import { Reviews } from "@/components/reviews";
import { Treatments } from "@/components/treatments";
import { TrustBar } from "@/components/trust-bar";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { site, treatments } from "@/lib/site";

// Datos estructurados para que Google entienda que es una clínica dental local.
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Dentist",
  name: site.name,
  url: site.url,
  telephone: site.phoneHref.replace("tel:", ""),
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    addressLocality: "Palermo, Ciudad Autónoma de Buenos Aires",
    addressCountry: "AR",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "20:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Saturday",
      opens: "09:00",
      closes: "14:00",
    },
  ],
  availableService: treatments.map((t) => ({ "@type": "MedicalProcedure", name: t.name })),
};

export default function Home() {
  return (
    <>
      <a
        href="#contenido"
        className="sr-only z-50 rounded-full bg-sage px-4 py-2 text-ivory focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Saltar al contenido
      </a>
      <Navbar />
      <main id="contenido">
        <Hero />
        <TrustBar />
        <Treatments />
        <BeforeAfter />
        <Reviews />
        <BookingSection />
      </main>
      <Footer />
      <WhatsAppButton />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
    </>
  );
}
