"use client";

import { AnimatePresence, motion } from "framer-motion";
import { CalendarCheck, LoaderCircle } from "lucide-react";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { SELECT_TREATMENT_EVENT, treatments } from "@/lib/site";

const slots = [
  { value: "manana", label: "Mañana", hint: "9 a 12 h" },
  { value: "mediodia", label: "Mediodía", hint: "12 a 16 h" },
  { value: "tarde", label: "Tarde", hint: "16 a 20 h" },
] as const;

const EVALUATION = "evaluacion";

type Fields = { name: string; phone: string; treatment: string; slot: string };
type Errors = Partial<Record<keyof Fields, string>>;

const empty: Fields = { name: "", phone: "", treatment: "", slot: "" };

function validate(f: Fields): Errors {
  const errors: Errors = {};
  if (f.name.trim().split(/\s+/).filter((w) => w.length > 1).length < 2) {
    errors.name = "Escribí tu nombre y apellido.";
  }
  const digits = f.phone.replace(/\D/g, "");
  if (digits.length < 10 || digits.length > 13) {
    errors.phone = "Ingresá un celular con código de área, por ejemplo 11 2345-6789.";
  }
  if (!f.treatment) errors.treatment = "Elegí un tratamiento o la opción de evaluación.";
  if (!f.slot) errors.slot = "Elegí en qué franja te queda mejor que te llamemos.";
  return errors;
}

type Status = "idle" | "sending" | "sent";

export function BookingForm() {
  const [fields, setFields] = useState<Fields>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLDivElement>(null);
  const uid = useId();
  const id = (k: string) => `${uid}-${k}`;

  // Cuando tocan "Consultar" en una card, el tratamiento llega preseleccionado.
  useEffect(() => {
    const onSelect = (e: Event) => {
      const slug = (e as CustomEvent<string>).detail;
      setStatus("idle");
      setFields((f) => ({ ...f, treatment: slug }));
      setErrors((er) => ({ ...er, treatment: undefined }));
    };
    window.addEventListener(SELECT_TREATMENT_EVENT, onSelect);
    return () => window.removeEventListener(SELECT_TREATMENT_EVENT, onSelect);
  }, []);

  useEffect(() => {
    if (status === "sent") successRef.current?.focus();
  }, [status]);

  const update = (key: keyof Fields, value: string) => {
    const next = { ...fields, [key]: value };
    setFields(next);
    if (touched) setErrors(validate(next));
  };

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setTouched(true);
    const result = validate(fields);
    setErrors(result);
    const firstError = (Object.keys(result) as (keyof Fields)[])[0];
    if (firstError) {
      const el = formRef.current?.querySelector<HTMLElement>(`[data-field="${firstError}"]`);
      el?.focus();
      return;
    }
    setStatus("sending");
    // Sin backend: simulamos el envío.
    window.setTimeout(() => setStatus("sent"), 1100);
  };

  const reset = () => {
    setFields(empty);
    setErrors({});
    setTouched(false);
    setStatus("idle");
  };

  const firstName = fields.name.trim().split(/\s+/)[0] ?? "";
  const inputBase =
    "w-full rounded-xl border bg-ivory px-4 py-3.5 text-base text-ink placeholder:text-muted/60 transition-colors focus:bg-surface focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-0";
  const borderFor = (k: keyof Fields) =>
    errors[k] ? "border-[#B4432E] focus-visible:outline-[#B4432E]" : "border-line focus-visible:outline-sage";

  return (
    <div className="relative rounded-[2rem] border border-line bg-surface p-6 shadow-[0_30px_60px_-40px_rgba(26,31,28,0.35)] sm:p-10">
      <AnimatePresence mode="wait" initial={false}>
        {status === "sent" ? (
          <motion.div
            key="ok"
            ref={successRef}
            tabIndex={-1}
            role="status"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="flex min-h-[30rem] flex-col items-start justify-center focus:outline-none"
          >
            <motion.span
              initial={{ scale: 0.6, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.1 }}
              className="flex size-16 items-center justify-center rounded-full bg-sage text-ivory"
            >
              <CalendarCheck className="size-7" aria-hidden="true" />
            </motion.span>
            <h3 className="mt-8 font-serif text-4xl leading-tight font-medium text-ink">
              Listo, {firstName}. Recibimos tu pedido.
            </h3>
            <p className="mt-4 max-w-md text-lg leading-relaxed text-muted">
              Te escribimos por WhatsApp al <strong className="text-ink">{fields.phone}</strong> en
              las próximas 2 horas hábiles para confirmar día y horario.
            </p>
            <button
              type="button"
              onClick={reset}
              className="mt-10 rounded-full border border-line px-6 py-3 text-sm font-semibold text-ink transition-colors hover:border-sage/40"
            >
              Pedir otro turno
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            ref={formRef}
            noValidate
            onSubmit={onSubmit}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3 }}
            aria-describedby={id("intro")}
          >
            <h3 className="font-serif text-3xl font-medium text-ink sm:text-4xl">Reservá tu turno</h3>
            <p id={id("intro")} className="mt-2 text-muted">
              Completá tus datos y te contactamos para coordinar. Tarda menos de un minuto.
            </p>

            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              <Field label="Nombre y apellido" htmlFor={id("name")} error={errors.name} errorId={id("name-err")}>
                <input
                  id={id("name")}
                  data-field="name"
                  name="name"
                  autoComplete="name"
                  placeholder="Ej. Lucía Fernández"
                  value={fields.name}
                  onChange={(e) => update("name", e.target.value)}
                  aria-invalid={!!errors.name}
                  aria-describedby={errors.name ? id("name-err") : undefined}
                  className={`${inputBase} ${borderFor("name")}`}
                />
              </Field>

              <Field label="Celular (WhatsApp)" htmlFor={id("phone")} error={errors.phone} errorId={id("phone-err")}>
                <input
                  id={id("phone")}
                  data-field="phone"
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  placeholder="11 2345-6789"
                  value={fields.phone}
                  onChange={(e) => update("phone", e.target.value)}
                  aria-invalid={!!errors.phone}
                  aria-describedby={errors.phone ? id("phone-err") : undefined}
                  className={`${inputBase} ${borderFor("phone")}`}
                />
              </Field>

              <div className="sm:col-span-2">
                <Field
                  label="Tratamiento de interés"
                  htmlFor={id("treatment")}
                  error={errors.treatment}
                  errorId={id("treatment-err")}
                >
                  <select
                    id={id("treatment")}
                    data-field="treatment"
                    name="treatment"
                    value={fields.treatment}
                    onChange={(e) => update("treatment", e.target.value)}
                    aria-invalid={!!errors.treatment}
                    aria-describedby={errors.treatment ? id("treatment-err") : undefined}
                    className={`${inputBase} ${borderFor("treatment")} appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2216%22 height=%2216%22 fill=%22none%22 stroke=%22%235A655E%22 stroke-width=%222%22 viewBox=%220 0 24 24%22><path d=%22m6 9 6 6 6-6%22/></svg>')] bg-[position:right_1rem_center] bg-no-repeat pr-11 ${
                      fields.treatment ? "" : "text-muted"
                    }`}
                  >
                    <option value="" disabled>
                      Elegí una opción
                    </option>
                    {treatments.map((t) => (
                      <option key={t.slug} value={t.slug}>
                        {t.name}
                      </option>
                    ))}
                    <option value={EVALUATION}>Todavía no sé, quiero una evaluación</option>
                  </select>
                </Field>
              </div>

              <fieldset
                className="sm:col-span-2"
                aria-describedby={errors.slot ? id("slot-err") : undefined}
              >
                <legend className="mb-2 text-sm font-semibold text-ink">
                  ¿Cuándo te queda mejor que te llamemos?
                </legend>
                <div className="grid grid-cols-3 gap-2">
                  {slots.map((s, i) => {
                    const checked = fields.slot === s.value;
                    return (
                      <label
                        key={s.value}
                        className={`relative flex cursor-pointer flex-col items-center rounded-xl border px-2 py-3 text-center transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-sage ${
                          checked
                            ? "border-sage bg-sage text-ivory"
                            : errors.slot
                              ? "border-[#B4432E] bg-ivory text-ink"
                              : "border-line bg-ivory text-ink hover:border-sage/40"
                        }`}
                      >
                        <input
                          type="radio"
                          name="slot"
                          value={s.value}
                          checked={checked}
                          onChange={(e) => update("slot", e.target.value)}
                          className="sr-only"
                          data-field={i === 0 ? "slot" : undefined}
                        />
                        <span className="text-sm font-semibold">{s.label}</span>
                        <span className={`text-xs ${checked ? "text-ivory/80" : "text-muted"}`}>
                          {s.hint}
                        </span>
                      </label>
                    );
                  })}
                </div>
                {errors.slot && (
                  <p id={id("slot-err")} className="mt-2 text-sm text-[#B4432E]">
                    {errors.slot}
                  </p>
                )}
              </fieldset>
            </div>

            <motion.button
              type="submit"
              disabled={status === "sending"}
              whileTap={{ scale: 0.985 }}
              className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-sage px-8 py-4 text-base font-semibold text-ivory transition-colors hover:bg-sage-deep disabled:cursor-wait disabled:opacity-80"
            >
              {status === "sending" ? (
                <>
                  <LoaderCircle className="size-5 animate-spin" aria-hidden="true" />
                  Enviando pedido…
                </>
              ) : (
                "Reservar turno"
              )}
            </motion.button>
            <p className="mt-4 text-center text-xs text-muted">
              Usamos tus datos solo para coordinar el turno.
            </p>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}

function Field({
  label,
  htmlFor,
  error,
  errorId,
  children,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  errorId: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-2 block text-sm font-semibold text-ink">
        {label}
      </label>
      {children}
      {error && (
        <p id={errorId} className="mt-2 text-sm text-[#B4432E]">
          {error}
        </p>
      )}
    </div>
  );
}
