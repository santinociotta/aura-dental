import { Clock } from "lucide-react";
import Image from "next/image";
import { ConsultButton } from "@/components/consult-button";
import { Reveal } from "@/components/reveal";
import { TreatmentJourney } from "@/components/treatment-journey";
import { images, treatments } from "@/lib/site";

const [featured, aligners, ...rest] = treatments;

const consultClass =
  "inline-flex items-center justify-center rounded-full border border-sage/25 px-5 py-2.5 text-sm font-semibold text-sage transition-colors duration-200 hover:bg-sage hover:text-ivory";

function Duration({ children, light = false }: { children: string; light?: boolean }) {
  return (
    <p className={`flex items-center gap-1.5 text-sm ${light ? "text-ivory/85" : "text-muted"}`}>
      <Clock className="size-4" aria-hidden="true" />
      <span>
        <span className="sr-only">Duración estimada: </span>
        {children}
      </span>
    </p>
  );
}

export function Treatments() {
  return (
    <section id="tratamientos" className="py-24 lg:py-32">
      <div className="container-page">
        <Reveal className="max-w-2xl">
          <h2 className="font-serif text-[clamp(2.5rem,5vw,4rem)] leading-[1.02] font-medium tracking-[-0.015em] text-balance">
            Tratamientos pensados para tu cara, no para un catálogo.
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
            Empezamos siempre con una evaluación completa. Con eso te armamos un plan con
            tiempos y costos claros, sin sorpresas.
          </p>
        </Reveal>

        {/* Desktop con movimiento: recorrido sticky guiado por scroll */}
        <div className="hidden md:motion-safe:block">
          <TreatmentJourney />
        </div>

        {/* Mobile o movimiento reducido: grilla estática */}
        <div className="mt-14 grid gap-4 md:grid-cols-2 md:motion-safe:hidden lg:grid-cols-6 lg:grid-rows-[auto_auto_auto]">
          {/* Destacado: ocupa dos filas y lleva foto completa */}
          <Reveal
            as="article"
            className="relative flex min-h-[26rem] flex-col justify-end overflow-hidden rounded-[2rem] bg-sage md:col-span-2 lg:col-span-4 lg:row-span-2"
          >
            <Image
              src={images.clinic}
              alt="Consultorio luminoso de Aura Dental con sillón odontológico"
              fill
              sizes="(min-width: 1024px) 62vw, 100vw"
              className="object-cover"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-sage-deep via-sage-deep/60 to-sage-deep/5"
              aria-hidden="true"
            />
            <div className="relative p-7 sm:p-10">
              <p className="text-sm font-medium text-sand">El más elegido</p>
              <h3 className="mt-2 font-serif text-4xl font-medium text-ivory sm:text-5xl">
                {featured.name}
              </h3>
              <p className="mt-3 max-w-md leading-relaxed text-ivory/85">{featured.description}</p>
              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-4">
                <ConsultButton
                  slug={featured.slug}
                  name={featured.name}
                  className="inline-flex items-center justify-center rounded-full bg-ivory px-6 py-3 text-sm font-semibold text-sage transition-colors duration-200 hover:bg-sand"
                />
                <Duration light>{featured.duration}</Duration>
              </div>
            </div>
          </Reveal>

          <Reveal
            as="article"
            delay={0.08}
            className="flex flex-col overflow-hidden rounded-3xl border border-line bg-surface md:col-span-1 lg:col-span-2"
          >
            <div className="relative h-36 bg-sand">
              <Image
                src={images.aligners}
                alt="Alineadores transparentes con su estuche"
                fill
                sizes="(min-width: 1024px) 30vw, (min-width: 768px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
            <TreatmentBody treatment={aligners} />
          </Reveal>

          {rest.map((t, i) => (
            <Reveal
              as="article"
              key={t.slug}
              delay={0.08 + (i + 1) * 0.05}
              className="flex flex-col rounded-3xl border border-line bg-surface lg:col-span-2"
            >
              <TreatmentBody treatment={t} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function TreatmentBody({ treatment }: { treatment: (typeof treatments)[number] }) {
  return (
    <div className="flex flex-1 flex-col p-7">
      <h3 className="font-serif text-[1.85rem] leading-tight font-medium text-ink">
        {treatment.name}
      </h3>
      <div className="mt-2">
        <Duration>{treatment.duration}</Duration>
      </div>
      <p className="mt-4 flex-1 leading-relaxed text-muted">{treatment.description}</p>
      <div className="mt-6">
        <ConsultButton slug={treatment.slug} name={treatment.name} className={consultClass} />
      </div>
    </div>
  );
}
