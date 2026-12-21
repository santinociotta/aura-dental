"use client";

import { AnimatePresence, motion, useTransform } from "framer-motion";
import { Clock } from "lucide-react";
import Image from "next/image";
import { ConsultButton } from "@/components/consult-button";
import { images, treatments, type TreatmentSlug } from "@/lib/site";
import { useScrollSteps } from "@/lib/use-scroll-steps";

const EASE = [0.22, 1, 0.36, 1] as const;

const PREVIEW: Record<TreatmentSlug, { src: string; alt: string }> = {
  "diseno-de-sonrisa": { src: images.caseDesign, alt: "Sonrisa natural luego de un diseño de sonrisa" },
  "alineadores-invisibles": { src: images.aligners, alt: "Alineadores transparentes con su estuche" },
  "blanqueamiento-led": { src: images.caseWhitening, alt: "Sonrisa luego de un blanqueamiento" },
  implantes: { src: images.chair, alt: "Sillón odontológico preparado para la cirugía guiada" },
  "carillas-de-porcelana": { src: images.caseVeneers, alt: "Sonrisa con carillas de porcelana" },
  "limpieza-profunda": { src: images.clinic, alt: "Consultorio luminoso de Aura Dental" },
};

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Recorrido de tratamientos (solo desktop y con movimiento permitido): la columna izquierda
 * queda anclada y cambia de foto, la derecha avanza tratamiento por tratamiento con el scroll.
 */
export function TreatmentJourney() {
  const count = treatments.length;
  const { ref, active, goTo, progress } = useScrollSteps(count);
  const rail = useTransform(progress, [0, 1], [0, 1]);
  const current = treatments[active];

  return (
    <div ref={ref} className="relative mt-14" style={{ height: `${count * 75}vh` }}>
      <div className="sticky top-24 grid h-[calc(100svh-7.5rem)] max-h-[44rem] min-h-[32rem] grid-cols-12 gap-8 lg:gap-12">
        {/* Columna anclada: foto sincronizada, paso y CTA */}
        <div className="relative col-span-6 overflow-hidden rounded-[2rem] bg-sage lg:col-span-7">
          {treatments.map((t, i) => (
            <motion.div
              key={t.slug}
              className="absolute inset-0"
              initial={false}
              animate={{ opacity: i === active ? 1 : 0, scale: i === active ? 1 : 1.06 }}
              transition={{ duration: 0.9, ease: EASE }}
              aria-hidden={i !== active}
            >
              <Image
                src={PREVIEW[t.slug].src}
                alt={i === active ? PREVIEW[t.slug].alt : ""}
                fill
                sizes="(min-width: 1024px) 55vw, 50vw"
                className="object-cover"
              />
            </motion.div>
          ))}
          <div className="absolute inset-0 bg-gradient-to-t from-sage-deep via-sage-deep/45 to-sage-deep/0" aria-hidden="true" />

          <div className="absolute inset-x-0 bottom-0 p-8 lg:p-10">
            <p className="font-serif text-lg text-sand tabular-nums">
              <span className="text-3xl text-ivory">{pad(active + 1)}</span> / {pad(count)}
            </p>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={current.slug}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.45, ease: EASE }}
              >
                <h3 className="mt-3 font-serif text-4xl font-medium text-ivory lg:text-5xl">{current.name}</h3>
                <p className="mt-3 flex items-center gap-1.5 text-sm text-ivory/85">
                  <Clock className="size-4" aria-hidden="true" />
                  <span>
                    <span className="sr-only">Duración estimada: </span>
                    {current.duration}
                  </span>
                </p>
              </motion.div>
            </AnimatePresence>
            <ConsultButton
              slug={current.slug}
              name={current.name}
              className="mt-6 inline-flex items-center justify-center rounded-full bg-ivory px-6 py-3 text-sm font-semibold text-sage transition-colors duration-200 hover:bg-sand"
            />
          </div>
        </div>

        {/* Rail de progreso + índice clickeable */}
        <div className="col-span-6 flex lg:col-span-5">
          <div className="relative mr-6 w-px shrink-0 bg-line" aria-hidden="true">
            <motion.div className="absolute inset-x-0 top-0 h-full origin-top bg-sage" style={{ scaleY: rail }} />
          </div>
          <ol className="flex flex-1 flex-col justify-center" aria-label="Recorrido de tratamientos">
            {treatments.map((t, i) => {
              const isActive = i === active;
              return (
                <li key={t.slug} className="border-b border-line last:border-b-0">
                  <button
                    type="button"
                    onClick={() => goTo(i)}
                    aria-current={isActive ? "step" : undefined}
                    className="group flex w-full items-baseline gap-4 py-3.5 text-left"
                  >
                    <span className={`text-sm tabular-nums transition-colors duration-500 ${isActive ? "text-sage" : "text-muted"}`}>
                      {pad(i + 1)}
                    </span>
                    <span className="flex-1">
                      <span
                        className={`block font-serif text-[1.7rem] leading-tight font-medium transition-colors duration-500 ${
                          isActive ? "text-ink" : "text-ink/40 group-hover:text-ink/70"
                        }`}
                      >
                        {t.name}
                      </span>
                      <motion.span
                        className="block overflow-hidden"
                        initial={false}
                        animate={{ height: isActive ? "auto" : 0, opacity: isActive ? 1 : 0 }}
                        transition={{ duration: 0.6, ease: EASE }}
                      >
                        <span className="block pt-2 pb-1 leading-relaxed text-muted">{t.description}</span>
                      </motion.span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </div>
  );
}
