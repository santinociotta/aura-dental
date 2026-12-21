import { BadgeCheck, CreditCard, HeartHandshake, ScanLine } from "lucide-react";
import { Reveal } from "@/components/reveal";

const pillars = [
  {
    icon: ScanLine,
    title: "Tecnología 3D",
    text: "Escáner intraoral y planificación digital. Chau a las pastas de impresión.",
  },
  {
    icon: CreditCard,
    title: "Financiación",
    text: "Hasta 12 cuotas sin interés con tarjetas bancarias.",
  },
  {
    icon: HeartHandshake,
    title: "Atención sin dolor",
    text: "Anestesia computarizada y sedación consciente si la necesitás.",
  },
  {
    icon: BadgeCheck,
    title: "Especialistas certificados",
    text: "Equipo con posgrados en estética, implantes y ortodoncia.",
  },
] as const;

export function TrustBar() {
  return (
    <section aria-label="Por qué elegirnos" className="bg-sand/55">
      <ul className="container-page grid gap-x-8 gap-y-10 py-14 sm:grid-cols-2 lg:grid-cols-4 lg:py-16">
        {pillars.map(({ icon: Icon, title, text }, i) => (
          <Reveal
            as="li"
            key={title}
            delay={i * 0.06}
            className="flex gap-4 lg:border-l lg:border-sand-deep lg:pl-8 lg:first:border-l-0 lg:first:pl-0"
          >
            <Icon className="mt-1 size-6 shrink-0 text-sage" strokeWidth={1.6} aria-hidden="true" />
            <div>
              <h2 className="font-serif text-2xl leading-tight font-semibold text-ink">{title}</h2>
              <p className="mt-1.5 text-[0.95rem] leading-relaxed text-muted">{text}</p>
            </div>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
