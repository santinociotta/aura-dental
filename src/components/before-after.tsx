"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronsLeftRight } from "lucide-react";
import Image from "next/image";
import { useCallback, useId, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { Reveal } from "@/components/reveal";
import { images } from "@/lib/site";

const cases = [
  {
    id: "blanqueamiento",
    label: "Blanqueamiento LED",
    image: images.caseWhitening,
    alt: "Primer plano de una sonrisa de perfil",
    position: "85% 50%",
    start: 55,
    detail: "1 sesión · 7 tonos más claro",
    note: "Sin sensibilidad posterior. Mantenimiento con férulas en casa.",
    // Simula esmalte más amarillento y opaco
    beforeFilter: "sepia(0.75) saturate(1.35) brightness(0.88) contrast(0.9)",
  },
  {
    id: "diseno",
    label: "Diseño de sonrisa",
    image: images.caseDesign,
    alt: "Sonrisa amplia de una mujer de pelo ondulado",
    position: "62% 22%",
    start: 72,
    detail: "3 semanas · 6 carillas de composite",
    note: "Diseño digital aprobado por la paciente antes de empezar.",
    beforeFilter: "sepia(0.6) saturate(1.1) brightness(0.88) contrast(0.92)",
  },
  {
    id: "carillas",
    label: "Carillas de porcelana",
    image: images.caseVeneers,
    alt: "Mujer riendo al aire libre",
    position: "50% 35%",
    start: 45,
    detail: "2 sesiones · 8 carillas de porcelana",
    note: "Corrección de color y de pequeñas separaciones entre dientes.",
    beforeFilter: "sepia(0.6) saturate(1.15) brightness(0.9) contrast(0.92)",
  },
] as const;

export function BeforeAfter() {
  const [active, setActive] = useState(0);
  const [pos, setPos] = useState<number>(cases[0].start);
  const [dragging, setDragging] = useState(false);
  const frameRef = useRef<HTMLDivElement>(null);
  const labelId = useId();
  const current = cases[active];

  const moveTo = useCallback((clientX: number) => {
    const rect = frameRef.current?.getBoundingClientRect();
    if (!rect) return;
    const next = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.min(100, Math.max(0, next)));
  }, []);

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
    moveTo(e.clientX);
  };

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (dragging) moveTo(e.clientX);
  };

  const stopDragging = () => setDragging(false);

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const step = e.shiftKey ? 10 : 2;
    const keys: Record<string, number> = {
      ArrowLeft: pos - step,
      ArrowDown: pos - step,
      ArrowRight: pos + step,
      ArrowUp: pos + step,
      Home: 0,
      End: 100,
    };
    if (e.key in keys) {
      e.preventDefault();
      setPos(Math.min(100, Math.max(0, keys[e.key])));
    }
  };

  const selectCase = (i: number) => {
    setActive(i);
    setPos(cases[i].start);
  };

  return (
    <section id="resultados" className="bg-surface py-24 lg:py-32">
      <div className="container-page grid gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-4 lg:pt-6">
          <h2 className="font-serif text-[clamp(2.5rem,5vw,4rem)] leading-[1.02] font-medium tracking-[-0.015em] text-balance">
            Mirá la diferencia antes de decidir.
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted">
            Arrastrá la línea para comparar. Así trabajamos: en tu primera consulta te
            mostramos una simulación como esta con tu propia sonrisa.
          </p>

          <div
            role="tablist"
            aria-label="Casos para comparar"
            className="mt-10 flex flex-col gap-2"
          >
            {cases.map((c, i) => {
              const selected = i === active;
              return (
                <button
                  key={c.id}
                  type="button"
                  role="tab"
                  id={`tab-${c.id}`}
                  aria-selected={selected}
                  aria-controls="panel-comparador"
                  onClick={() => selectCase(i)}
                  className={`group flex items-center justify-between rounded-2xl border px-5 py-4 text-left transition-colors duration-200 ${
                    selected
                      ? "border-sage bg-sage text-ivory"
                      : "border-line bg-ivory text-ink hover:border-sage/40"
                  }`}
                >
                  <span className="font-serif text-xl font-medium">{c.label}</span>
                  <span
                    className={`text-sm ${selected ? "text-ivory/80" : "text-muted"}`}
                  >
                    {c.detail.split(" · ")[0]}
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-8">
          <div id="panel-comparador" role="tabpanel" aria-labelledby={`tab-${current.id}`}>
            <div
              ref={frameRef}
              className={`relative aspect-[4/5] touch-pan-y overflow-hidden rounded-t-[var(--radius-arch)] rounded-b-[2.5rem] bg-sand select-none sm:aspect-[5/4] sm:rounded-t-[14rem] ${
                dragging ? "cursor-grabbing" : "cursor-ew-resize"
              }`}
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={stopDragging}
              onPointerCancel={stopDragging}
            >
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.div
                  key={current.id}
                  className="absolute inset-0"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.45 }}
                >
                  {/* Después: capa completa */}
                  <Image
                    src={current.image}
                    alt={`Después: ${current.alt}`}
                    fill
                    sizes="(min-width: 1024px) 60vw, 100vw"
                    className="pointer-events-none object-cover"
                    style={{ objectPosition: current.position }}
                    draggable={false}
                  />
                  {/* Antes: misma foto recortada a la izquierda de la línea */}
                  <div
                    className="absolute inset-0"
                    style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
                  >
                    <Image
                      src={current.image}
                      alt={`Antes: ${current.alt}`}
                      fill
                      sizes="(min-width: 1024px) 60vw, 100vw"
                      className="pointer-events-none object-cover"
                      style={{ objectPosition: current.position, filter: current.beforeFilter }}
                      draggable={false}
                    />
                  </div>
                </motion.div>
              </AnimatePresence>

              <span className="pointer-events-none absolute bottom-5 left-5 rounded-full bg-ink/70 px-3.5 py-1.5 text-xs font-semibold text-ivory backdrop-blur">
                Antes
              </span>
              <span className="pointer-events-none absolute right-5 bottom-5 rounded-full bg-ivory/90 px-3.5 py-1.5 text-xs font-semibold text-sage backdrop-blur">
                Después
              </span>

              {/* Línea y manija */}
              <div
                className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-ivory shadow-[0_0_12px_rgba(0,0,0,0.25)]"
                style={{ left: `${pos}%` }}
                aria-hidden="true"
              />
              <div
                role="slider"
                tabIndex={0}
                aria-labelledby={labelId}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={Math.round(pos)}
                aria-valuetext={`${Math.round(pos)}% de la imagen muestra el antes`}
                onKeyDown={onKeyDown}
                className="absolute top-1/2 flex size-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-ivory text-sage shadow-[0_10px_30px_-8px_rgba(26,31,28,0.5)] transition-transform duration-150 focus-visible:scale-110"
                style={{ left: `${pos}%` }}
              >
                <ChevronsLeftRight className="size-6" aria-hidden="true" />
              </div>
              <span id={labelId} className="sr-only">
                Comparar antes y después de {current.label}
              </span>
            </div>

            <div className="mt-5 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
              <p className="font-medium text-ink">{current.detail}</p>
              <p className="text-sm text-muted">{current.note}</p>
            </div>
            <p className="mt-3 text-xs text-muted">
              Simulación ilustrativa con fotos de referencia. Los resultados varían según cada paciente.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
