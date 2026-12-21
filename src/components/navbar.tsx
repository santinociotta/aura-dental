"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { navLinks } from "@/lib/site";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pendingHref = useRef<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onResize = () => window.innerWidth >= 768 && setOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  const solid = scrolled || open;

  // En mobile: primero cerramos el menú y, cuando terminó de colapsar,
  // desplazamos. Si no, el cambio de altura deja la sección mal ubicada.
  const goTo = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    pendingHref.current = href;
    setOpen(false);
  };

  const onMenuClosed = () => {
    const href = pendingHref.current;
    pendingHref.current = null;
    if (!href) return;
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth", block: "start" });
    history.replaceState(null, "", href);
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-[background-color,border-color,backdrop-filter] duration-300 ${
        solid
          ? "border-b border-line/80 bg-ivory/90 backdrop-blur-md"
          : "border-b border-transparent bg-ivory/0"
      }`}
    >
      <nav className="container-page flex h-18 items-center justify-between" aria-label="Principal">
        <a
          href="#inicio"
          className="font-serif text-xl font-semibold tracking-[0.28em] text-ink"
          aria-label="Aura Dental, ir al inicio"
        >
          AURA<span className="text-sage"> DENTAL</span>
        </a>

        <ul className="hidden items-center gap-9 md:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm text-muted transition-colors duration-200 hover:text-sage"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href="#turno"
            className="hidden rounded-full bg-sage px-5 py-2.5 text-sm font-semibold text-ivory transition-colors duration-200 hover:bg-sage-deep sm:inline-flex"
          >
            Reservar turno
          </a>
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-full text-ink transition-colors hover:bg-sand/60 md:hidden"
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence onExitComplete={onMenuClosed}>
        {open && (
          <motion.div
            id="menu-mobile"
            key="menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-line/80 md:hidden"
          >
            <ul className="container-page flex flex-col py-4">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => goTo(e, link.href)}
                    className="block py-3 font-serif text-2xl text-ink"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li className="pt-3 pb-2">
                <a
                  href="#turno"
                  onClick={(e) => goTo(e, "#turno")}
                  className="flex w-full items-center justify-center rounded-full bg-sage px-5 py-3.5 text-sm font-semibold text-ivory"
                >
                  Reservar turno
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
