import { useState, type FormEvent, type ChangeEvent } from "react";
import { useI18n } from "../i18n";
import type { DemoFormData } from "../types";

const INITIAL: DemoFormData = {
  name: "",
  phone: "",
  email: "",
  school: "",
  city: "",
  role: "",
  trap: "",
};

/**
 * Demo request form. On submit, calls a placeholder handler.
 *
 * ⚠️ WIRE-UP TODO:
 *  Replace `submitToBackend()` below with a real call to your endpoint.
 *  Options that work well from a static landing page:
 *    - POST to your own /api/leads route
 *    - POST to Formspree / Getform / Basin
 *    - POST to a webhook (Make.com, n8n, Zapier) that emails you + writes to CRM
 *  The shape of `data` is already typed as DemoFormData.
 */
async function submitToBackend(data: DemoFormData): Promise<void> {
  // Honeypot — bots will fill `trap`. Real users won't.
  if (data.trap) return;

  // TODO: replace with your real endpoint.
  // Example:
  // await fetch("/api/leads", {
  //   method: "POST",
  //   headers: { "Content-Type": "application/json" },
  //   body: JSON.stringify(data),
  // });

  // Demo behaviour: log + small artificial delay
  console.info("[Qalam] Demo request submitted:", data);
  await new Promise((r) => setTimeout(r, 900));
}

export function DemoForm() {
  const { t, lang } = useI18n();
  const c = t.demo.form;

  const [data, setData] = useState<DemoFormData>(INITIAL);
  const [errors, setErrors] = useState<Partial<Record<keyof DemoFormData, string>>>({});
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);

  function update<K extends keyof DemoFormData>(key: K, value: DemoFormData[K]) {
    setData((d) => ({ ...d, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  }

  function validate(): boolean {
    const next: typeof errors = {};
    if (!data.name.trim()) next.name = c.required;
    if (!data.phone.trim()) next.phone = c.required;
    else if (!/^[+\d\s().-]{7,}$/.test(data.phone)) next.phone = c.invalidPhone;
    if (!data.email.trim()) next.email = c.required;
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) next.email = c.invalidEmail;
    if (!data.school.trim()) next.school = c.required;
    if (!data.city.trim()) next.city = c.required;
    if (!data.role.trim()) next.role = c.required;
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!validate()) return;
    setSending(true);
    try {
      await submitToBackend({ ...data, /* augment if useful */ });
      setDone(true);
    } catch (err) {
      console.error(err);
      // simple recovery — keep form visible
      setSending(false);
    }
  }

  function reset() {
    setData(INITIAL);
    setErrors({});
    setSending(false);
    setDone(false);
  }

  return (
    <section id="demo" className="section relative overflow-hidden">
      {/* Soft warm glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(700px 400px at 50% 0%, rgba(216,154,42,0.10), transparent 60%)",
        }}
        aria-hidden
      />

      <div className="container-x relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-16 items-start">
          {/* LEFT: pitch */}
          <div>
            <p className="eyebrow mb-5">{t.demo.eyebrow}</p>
            <h2 className="font-display text-display-l text-ink">{t.demo.title}</h2>
            <p className="mt-6 text-lg text-ink-70 leading-relaxed max-w-xl">{t.demo.lead}</p>

            <div className="mt-10 space-y-4 max-w-md">
              {[
                {
                  fr: "Démo en direct, configurée pour votre école",
                  en: "Live demo, configured for your school",
                  ar: "عرض مباشر، مُهيَّأ لمدرستك",
                },
                {
                  fr: "Tarifs publics, sans rendez-vous commercial",
                  en: "Public pricing, no sales pressure call",
                  ar: "أسعار علنية، دون مكالمة بيع",
                },
                {
                  fr: "Réponse sous 24h, jour ouvré",
                  en: "Reply within 24h on business days",
                  ar: "ردّ خلال 24 ساعة في أيّام العمل",
                },
              ].map((it, i) => (
                <div key={i} className="flex items-start gap-3 text-ink-70">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 20 20"
                    fill="none"
                    stroke="#C84323"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="mt-0.5 flex-shrink-0"
                  >
                    <path d="M3 10.5l4 4 10-10.5" />
                  </svg>
                  <span className="text-[15px] leading-snug">{it[lang]}</span>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT: the form */}
          <div className="bg-paper rounded-2.5xl border border-ink-10 p-6 md:p-9 shadow-soft">
            {!done ? (
              <form onSubmit={onSubmit} noValidate>
                {/* Honeypot */}
                <input
                  type="text"
                  name="trap"
                  tabIndex={-1}
                  autoComplete="off"
                  value={data.trap}
                  onChange={(e) => update("trap", e.target.value)}
                  className="hidden"
                  aria-hidden
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Field
                    label={c.name}
                    placeholder={c.namePh}
                    value={data.name}
                    onChange={(v) => update("name", v)}
                    error={errors.name}
                    autoComplete="name"
                  />
                  <Field
                    label={c.phone}
                    placeholder={c.phonePh}
                    value={data.phone}
                    onChange={(v) => update("phone", v)}
                    error={errors.phone}
                    type="tel"
                    autoComplete="tel"
                  />
                  <Field
                    label={c.email}
                    placeholder={c.emailPh}
                    value={data.email}
                    onChange={(v) => update("email", v)}
                    error={errors.email}
                    type="email"
                    autoComplete="email"
                    className="sm:col-span-2"
                  />
                  <Field
                    label={c.school}
                    placeholder={c.schoolPh}
                    value={data.school}
                    onChange={(v) => update("school", v)}
                    error={errors.school}
                    autoComplete="organization"
                  />
                  <Field
                    label={c.city}
                    placeholder={c.cityPh}
                    value={data.city}
                    onChange={(v) => update("city", v)}
                    error={errors.city}
                    autoComplete="address-level2"
                  />
                  <SelectField
                    label={c.role}
                    value={data.role}
                    onChange={(v) => update("role", v)}
                    options={c.roleOpts}
                    error={errors.role}
                    placeholder="—"
                    className="sm:col-span-2"
                  />
                </div>

                <button
                  type="submit"
                  disabled={sending}
                  className="mt-6 w-full inline-flex items-center justify-center gap-2 bg-ink text-canvas font-medium rounded-full py-3.5 px-6 text-base transition-all hover:bg-terra disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {sending ? (
                    <>
                      <Spinner />
                      {c.sending}
                    </>
                  ) : (
                    <>
                      {c.submit}
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="rtl:rotate-180">
                        <path d="M3 8h10M9 4l4 4-4 4" />
                      </svg>
                    </>
                  )}
                </button>

                <p className="mt-4 text-[12.5px] text-ink-50 leading-relaxed text-center">
                  {c.privacy}
                </p>
              </form>
            ) : (
              <div className="text-center py-6 md:py-10 animate-fade-up">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-terra-soft border border-terra/20 mb-6">
                  <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="#C84323" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 14l5 5 13-13" />
                  </svg>
                </div>
                <h3 className="font-display text-3xl md:text-4xl text-ink">{c.successTitle}</h3>
                <p className="mt-4 text-ink-70 leading-relaxed max-w-md mx-auto">{c.successText}</p>
                <button
                  type="button"
                  onClick={() => {
                    reset();
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className="mt-8 btn-outline"
                >
                  {c.successAction}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------
   Field components
   ---------------------------------------------------------------- */

interface FieldProps {
  label: string;
  placeholder?: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  type?: string;
  className?: string;
  autoComplete?: string;
}

function Field({ label, placeholder, value, onChange, error, type = "text", className = "", autoComplete }: FieldProps) {
  return (
    <label className={"block " + className}>
      <span className="block text-[12.5px] font-medium text-ink-70 mb-1.5 uppercase tracking-wider">
        {label}
      </span>
      <input
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={(e: ChangeEvent<HTMLInputElement>) => onChange(e.target.value)}
        autoComplete={autoComplete}
        className="field"
        aria-invalid={!!error}
      />
      {error && <span className="block mt-1 text-[12px] text-terra">{error}</span>}
    </label>
  );
}

interface SelectFieldProps {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: readonly string[];
  error?: string;
  className?: string;
  placeholder?: string;
}

function SelectField({ label, value, onChange, options, error, className = "", placeholder }: SelectFieldProps) {
  return (
    <label className={"block " + className}>
      <span className="block text-[12.5px] font-medium text-ink-70 mb-1.5 uppercase tracking-wider">
        {label}
      </span>
      <div className="relative">
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="field appearance-none pe-10"
          aria-invalid={!!error}
        >
          <option value="">{placeholder ?? "—"}</option>
          {options.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
        <svg
          width="14"
          height="14"
          viewBox="0 0 14 14"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="absolute end-3.5 top-1/2 -translate-y-1/2 text-ink-50 pointer-events-none"
        >
          <path d="M3 5l4 4 4-4" />
        </svg>
      </div>
      {error && <span className="block mt-1 text-[12px] text-terra">{error}</span>}
    </label>
  );
}

function Spinner() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" className="animate-spin" aria-hidden>
      <circle cx="8" cy="8" r="6" stroke="currentColor" strokeOpacity="0.25" strokeWidth="2" fill="none" />
      <path d="M14 8a6 6 0 0 0-6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none" />
    </svg>
  );
}
