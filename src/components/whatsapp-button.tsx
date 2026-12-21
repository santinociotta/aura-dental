"use client";

import { motion } from "framer-motion";
import { WhatsAppIcon } from "@/components/icons";
import { site } from "@/lib/site";

export function WhatsAppButton() {
  return (
    <motion.a
      href={site.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="¿Consultas? Escribinos por WhatsApp"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1.2, type: "spring", stiffness: 240, damping: 20 }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="group fixed right-5 bottom-5 z-50 flex size-14 items-center justify-center rounded-full bg-sage text-ivory ring-2 ring-ivory shadow-[0_14px_30px_-10px_rgba(33,58,45,0.65)] sm:right-7 sm:bottom-7"
    >
      <WhatsAppIcon className="size-7" />
      <span
        role="tooltip"
        className="pointer-events-none absolute right-[calc(100%+0.75rem)] top-1/2 -translate-y-1/2 translate-x-1 rounded-full border border-line bg-surface px-4 py-2 text-sm font-medium whitespace-nowrap text-ink opacity-0 shadow-[0_10px_25px_-15px_rgba(26,31,28,0.5)] transition-[opacity,transform] duration-200 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100"
      >
        ¿Consultas? Escribinos
      </span>
    </motion.a>
  );
}
