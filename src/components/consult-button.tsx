"use client";

import { SELECT_TREATMENT_EVENT, type TreatmentSlug } from "@/lib/site";

type ConsultButtonProps = {
  slug: TreatmentSlug;
  name: string;
  className?: string;
};

// Lleva al formulario y deja el tratamiento ya elegido.
export function ConsultButton({ slug, name, className }: ConsultButtonProps) {
  return (
    <a
      href="#turno"
      className={className}
      aria-label={`Consultar por ${name}`}
      onClick={() => {
        window.dispatchEvent(
          new CustomEvent<TreatmentSlug>(SELECT_TREATMENT_EVENT, { detail: slug }),
        );
      }}
    >
      Consultar
    </a>
  );
}
