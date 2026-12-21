"use client";

import { useMotionValueEvent, useScroll } from "framer-motion";
import { useCallback, useRef, useState } from "react";

/**
 * Scrollytelling: convierte el progreso de scroll de un contenedor alto en un paso activo.
 * El contenedor mide `count` pantallas y su hijo sticky queda anclado mientras se recorre.
 * `goTo(i)` lleva el scroll al centro del tramo de ese paso (para el índice clickeable).
 */
export function useScrollSteps<T extends HTMLElement = HTMLDivElement>(count: number) {
  const ref = useRef<T>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const [active, setActive] = useState(0);

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    const next = Math.min(count - 1, Math.max(0, Math.floor(p * count)));
    setActive((prev) => (prev === next ? prev : next));
  });

  const goTo = useCallback(
    (index: number) => {
      const el = ref.current;
      if (!el) return;
      const top = el.getBoundingClientRect().top + window.scrollY;
      const travel = Math.max(0, el.offsetHeight - window.innerHeight);
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      setActive(index);
      window.scrollTo({ top: top + travel * ((index + 0.5) / count), behavior: reduce ? "auto" : "smooth" });
    },
    [count],
  );

  return { ref, active, goTo, progress: scrollYProgress };
}
