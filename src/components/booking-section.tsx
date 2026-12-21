import { Clock3, Mail, MapPin, Phone } from "lucide-react";
import { BookingForm } from "@/components/booking-form";
import { Reveal } from "@/components/reveal";
import { site } from "@/lib/site";

const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(site.address.mapQuery)}&z=16&output=embed`;

export function BookingSection() {
  return (
    <section id="turno" className="bg-sand/45 py-24 lg:py-32">
      <div className="container-page">
        <Reveal className="max-w-2xl">
          <h2 className="font-serif text-[clamp(2.5rem,5vw,4rem)] leading-[1.02] font-medium tracking-[-0.015em] text-balance">
            Tu primera consulta empieza acá.
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted">
            Evaluación completa, escaneo 3D y plan de tratamiento con presupuesto por escrito.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-8 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-7">
            <BookingForm />
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-5">
            <div id="ubicacion" className="flex h-full flex-col gap-6">
              <dl className="grid gap-6 rounded-[2rem] bg-surface p-8 sm:grid-cols-2 lg:grid-cols-1">
                <div className="relative pl-9">
                  <dt className="text-sm font-semibold text-ink">
                    <MapPin className="absolute top-0.5 left-0 size-5 text-sage" aria-hidden="true" />
                    Dirección
                  </dt>
                  <dd className="mt-1 text-muted">
                    {site.address.street}, {site.address.area}
                    <br />
                    {site.address.city}
                  </dd>
                </div>
                <div className="relative pl-9">
                  <dt className="text-sm font-semibold text-ink">
                    <Clock3 className="absolute top-0.5 left-0 size-5 text-sage" aria-hidden="true" />
                    Horarios
                  </dt>
                  <dd className="mt-1">
                    <ul className="space-y-0.5 text-muted">
                      {site.hours.map((h) => (
                        <li key={h.days}>
                          {h.days}: <span className="text-ink">{h.time}</span>
                        </li>
                      ))}
                    </ul>
                  </dd>
                </div>
                <div className="relative pl-9">
                  <dt className="text-sm font-semibold text-ink">
                    <Phone className="absolute top-0.5 left-0 size-5 text-sage" aria-hidden="true" />
                    Teléfono
                  </dt>
                  <dd className="mt-1">
                    <a href={site.phoneHref} className="text-muted underline-offset-4 hover:text-sage hover:underline">
                      {site.phoneDisplay}
                    </a>
                  </dd>
                </div>
                <div className="relative pl-9">
                  <dt className="text-sm font-semibold text-ink">
                    <Mail className="absolute top-0.5 left-0 size-5 text-sage" aria-hidden="true" />
                    Email
                  </dt>
                  <dd className="mt-1">
                    <a
                      href={`mailto:${site.email}`}
                      className="break-all text-muted underline-offset-4 hover:text-sage hover:underline"
                    >
                      {site.email}
                    </a>
                  </dd>
                </div>
              </dl>

              <div className="relative min-h-72 flex-1 overflow-hidden rounded-[2rem] border border-line bg-sage-soft">
                <iframe
                  title={`Mapa: ${site.address.short}`}
                  src={mapSrc}
                  className="absolute inset-0 size-full [filter:grayscale(0.85)_sepia(0.15)_contrast(0.95)]"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
