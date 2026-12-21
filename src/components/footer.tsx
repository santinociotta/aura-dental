import { navLinks, site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="bg-sage text-ivory">
      <div className="container-page grid gap-12 py-16 md:grid-cols-12">
        <div className="md:col-span-5">
          <p className="font-serif text-2xl font-semibold tracking-[0.28em]">AURA DENTAL</p>
          <p className="mt-4 max-w-xs leading-relaxed text-ivory/75">
            Odontología estética en {site.address.area}. Sonrisas naturales, diseñadas con vos.
          </p>
        </div>

        <nav aria-label="Secciones" className="md:col-span-3">
          <ul className="space-y-2.5">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="text-ivory/80 transition-colors hover:text-ivory">
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <a href="#turno" className="text-ivory/80 transition-colors hover:text-ivory">
                Reservar turno
              </a>
            </li>
          </ul>
        </nav>

        <address className="space-y-2.5 text-ivory/80 not-italic md:col-span-4">
          <p>{site.address.short}</p>
          <p>
            <a href={site.phoneHref} className="transition-colors hover:text-ivory">
              {site.phoneDisplay}
            </a>
          </p>
          <p>Lunes a viernes de 9 a 20 h, sábados de 9 a 14 h</p>
        </address>
      </div>

      <div className="border-t border-ivory/15">
        <div className="container-page flex flex-col gap-2 py-6 text-sm text-ivory/65 sm:flex-row sm:justify-between">
          <p>© 2026 Aura Dental</p>
          <p>Sitio de demostración: la clínica, las reseñas y los datos de contacto son ficticios.</p>
        </div>
      </div>
    </footer>
  );
}
