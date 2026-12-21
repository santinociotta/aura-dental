import { GoogleIcon } from "@/components/icons";
import { Reveal } from "@/components/reveal";
import { Stars } from "@/components/stars";
import { site } from "@/lib/site";

const reviews = [
  {
    name: "Carolina Méndez",
    initial: "C",
    when: "Hace 2 semanas",
    treatment: "Diseño de sonrisa",
    text: "Llegué con mucho miedo al dentista y salí con ganas de volver. Antes de tocar nada me mostraron en la pantalla cómo iba a quedar. El resultado es tan natural que nadie se da cuenta: solo me dicen que me ven bien.",
  },
  {
    name: "Martín Rodríguez",
    initial: "M",
    when: "Hace 1 mes",
    treatment: "Implantes",
    text: "Postergué el implante durante años. Acá me explicaron cada paso, los plazos y el costo desde el primer día, sin sorpresas. La financiación en cuotas me resolvió la vida.",
  },
  {
    name: "Sofía Lagos",
    initial: "S",
    when: "Hace 3 meses",
    treatment: "Alineadores invisibles",
    text: "Hice alineadores durante nueve meses. Los controles fueron puntuales y siempre me atendieron a horario. El consultorio es hermoso y tranquilo, nada que ver con la típica clínica.",
  },
] as const;

export function Reviews() {
  return (
    <section id="resenas" className="py-24 lg:py-32">
      <div className="container-page grid gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-4">
          <h2 className="font-serif text-[clamp(2.5rem,5vw,4rem)] leading-[1.02] font-medium tracking-[-0.015em] text-balance">
            Lo que dicen nuestros pacientes.
          </h2>

          <div className="mt-10 rounded-[2rem] bg-sand/60 p-8">
            <div className="flex items-center gap-2 text-sm font-medium text-muted">
              <GoogleIcon className="size-5" />
              Reseñas de Google
            </div>
            <p className="mt-4 flex items-end gap-3">
              <span className="font-serif text-7xl leading-none font-medium text-ink">
                {site.rating.value}
              </span>
              <span className="pb-2 text-muted">de 5</span>
            </p>
            <div className="mt-3">
              <Stars className="size-5" />
            </div>
            <p className="mt-3 text-sm text-muted">
              Promedio de {site.rating.count} reseñas verificadas
            </p>
          </div>
        </Reveal>

        <ul className="grid gap-4 lg:col-span-8">
          {reviews.map((r, i) => (
            <Reveal
              as="li"
              key={r.name}
              delay={i * 0.07}
              className="rounded-3xl border border-line bg-surface p-7 sm:p-8"
            >
              <article>
                <header className="flex flex-wrap items-center gap-x-4 gap-y-2">
                  <span
                    className="flex size-11 items-center justify-center rounded-full bg-sage-soft font-serif text-xl font-semibold text-sage"
                    aria-hidden="true"
                  >
                    {r.initial}
                  </span>
                  <div className="mr-auto">
                    <h3 className="font-semibold text-ink">{r.name}</h3>
                    <p className="text-sm text-muted">{r.when}</p>
                  </div>
                  <span className="rounded-full bg-ivory px-3 py-1 text-xs font-medium text-sage">
                    {r.treatment}
                  </span>
                </header>
                <div className="mt-4" role="img" aria-label="5 de 5 estrellas">
                  <Stars />
                </div>
                <p className="mt-3 max-w-[62ch] leading-relaxed text-ink/85">{r.text}</p>
              </article>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
