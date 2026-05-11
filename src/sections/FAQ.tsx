import { useState } from "react";
import { useI18n } from "../i18n";

export function FAQ() {
  const { t } = useI18n();
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="section bg-cream/30 border-y border-ink-5">
      <div className="container-x">
        <div className="max-w-3xl">
          <p className="eyebrow mb-5">{t.faq.eyebrow}</p>
          <h2 className="font-display text-display-l text-ink">{t.faq.title}</h2>
        </div>

        <div className="mt-14 md:mt-16 max-w-4xl">
          {t.faq.items.map((it, i) => {
            const isOpen = open === i;
            return (
              <div key={i} className="border-t border-ink-10 last:border-b">
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-6 py-5 md:py-6 text-start group"
                >
                  <span
                    className={[
                      "font-display text-lg md:text-2xl leading-snug transition-colors",
                      isOpen ? "text-terra" : "text-ink group-hover:text-terra",
                    ].join(" ")}
                  >
                    {it.q}
                  </span>
                  <span
                    className={[
                      "flex-shrink-0 w-9 h-9 rounded-full border flex items-center justify-center transition-all",
                      isOpen
                        ? "bg-ink border-ink text-canvas rotate-45"
                        : "border-ink-10 text-ink group-hover:border-ink",
                    ].join(" ")}
                  >
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
                      <line x1="7" y1="2.5" x2="7" y2="11.5" />
                      <line x1="2.5" y1="7" x2="11.5" y2="7" />
                    </svg>
                  </span>
                </button>

                <div
                  className={[
                    "overflow-hidden transition-all duration-400",
                    isOpen ? "max-h-60 pb-6 md:pb-7" : "max-h-0",
                  ].join(" ")}
                  style={{ transitionTimingFunction: "cubic-bezier(0.2, 0.7, 0.2, 1)" }}
                >
                  <p className="text-[15px] md:text-base text-ink-70 leading-relaxed max-w-3xl">
                    {it.a}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
