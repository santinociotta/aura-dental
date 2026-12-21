"use client";

import { motion } from "framer-motion";
import { ScanLine } from "lucide-react";
import Image from "next/image";
import { GoogleIcon } from "@/components/icons";
import { Stars } from "@/components/stars";
import { images, site } from "@/lib/site";

const ease = [0.22, 1, 0.36, 1] as const;

// Una sola secuencia de entrada orquestada: texto primero, después la foto en arco.
const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease } },
};

export function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden">
      <div className="container-page grid items-center gap-14 pt-8 pb-20 md:pt-14 lg:grid-cols-12 lg:gap-10 lg:pb-28">
        <motion.div
          className="lg:col-span-7"
          initial="hidden"
          animate="show"
          variants={{ show: { transition: { staggerChildren: 0.1 } } }}
        >
          <motion.p
            variants={item}
            className="inline-flex items-center gap-2 rounded-full border border-sage/15 bg-sage-soft/60 px-4 py-1.5 text-sm font-medium text-sage"
          >
            <span className="size-1.5 rounded-full bg-sage" aria-hidden="true" />
            Odontología estética en Palermo
          </motion.p>

          <motion.h1
            variants={item}
            className="mt-7 font-serif text-[clamp(3rem,7.2vw,6.25rem)] leading-[0.95] font-medium tracking-[-0.02em] text-balance text-ink"
          >
            Una sonrisa que se siente tuya.
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-7 max-w-[34rem] text-lg leading-relaxed text-muted"
          >
            Diseñamos cada tratamiento a tu medida, con escaneo 3D y sin apuro. Antes de
            empezar, ves en pantalla cómo va a quedar tu sonrisa y decidís con nosotros.
          </motion.p>

          <motion.div variants={item} className="mt-10 flex flex-col gap-3 sm:flex-row">
            <motion.a
              href="#turno"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center justify-center rounded-full bg-sage px-8 py-4 text-base font-semibold text-ivory shadow-[0_10px_30px_-12px_rgba(44,76,59,0.55)] transition-colors hover:bg-sage-deep"
            >
              Agendar consulta
            </motion.a>
            <motion.a
              href="#tratamientos"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center justify-center rounded-full border border-ink/15 bg-surface px-8 py-4 text-base font-semibold text-ink transition-colors hover:border-sage/40"
            >
              Ver tratamientos
            </motion.a>
          </motion.div>

          <motion.div
            variants={item}
            className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-muted"
          >
            <span className="inline-flex items-center gap-2">
              <GoogleIcon className="size-4" />
              <strong className="font-semibold text-ink">{site.rating.value}</strong>
              <Stars className="size-3.5" />
              <span>en Google</span>
            </span>
            <span className="hidden h-4 w-px bg-line sm:block" aria-hidden="true" />
            <span>
              <strong className="font-semibold text-ink">+1.200</strong> sonrisas
            </span>
          </motion.div>
        </motion.div>

        <motion.div
          className="relative mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.35, ease }}
        >
          {/* Bloque arena detrás del arco: da profundidad sin decorar de más */}
          <div
            className="absolute -right-6 -bottom-6 left-10 top-16 rounded-t-[var(--radius-arch)] bg-sand"
            aria-hidden="true"
          />
          <div className="relative aspect-[4/5] overflow-hidden rounded-t-[var(--radius-arch)] rounded-b-[2rem] bg-sand">
            <Image
              src={images.hero}
              alt="Paciente sonriendo con naturalidad después de su tratamiento"
              fill
              preload
              sizes="(min-width: 1024px) 38vw, (min-width: 640px) 28rem, 90vw"
              className="object-cover object-[50%_30%]"
            />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9, ease }}
            className="absolute -bottom-8 left-0 flex max-w-[17rem] items-start gap-3 rounded-2xl border border-line bg-surface/95 p-4 shadow-[0_20px_45px_-25px_rgba(26,31,28,0.45)] backdrop-blur sm:-left-8"
          >
            <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-sage-soft text-sage">
              <ScanLine className="size-5" aria-hidden="true" />
            </span>
            <p className="text-sm leading-snug text-muted">
              <span className="block font-semibold text-ink">Escaneo 3D incluido</span>
              en tu primera consulta, sin costo extra.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
