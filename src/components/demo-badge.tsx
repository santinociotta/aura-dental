import { IS_DEMO, STUDIO_URL } from "@/lib/deploy";

/** Aviso fijo: el negocio es ficticio y el sitio es una muestra de Estudio 404. */
export function DemoBadge() {
  if (!IS_DEMO) return null;
  return (
    <a
      href={STUDIO_URL}
      target="_blank"
      rel="noopener"
      className="fixed bottom-4 left-4 z-40 inline-flex items-center gap-2 rounded-full bg-[#18273E] px-3.5 py-2 text-[0.75rem] leading-none font-medium text-[#F8F4E9] shadow-[0_8px_24px_-10px_rgba(0,0,0,0.5)] ring-1 ring-white/15 transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8A5A32]"
    >
      <span aria-hidden="true" className="size-1.5 rounded-full bg-[#C9935F]" />
      Sitio de muestra · Estudio 404
      <span className="sr-only">(negocio ficticio, abre en una pestaña nueva)</span>
    </a>
  );
}
