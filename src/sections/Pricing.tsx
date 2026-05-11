import { useI18n } from "../i18n";

export function Pricing() {
  const { t } = useI18n();

  return (
    <section id="pricing" className="section">
      <div className="container-x">
        <div className="max-w-3xl">
          <p className="eyebrow mb-5">{t.pricing.eyebrow}</p>
          <h2 className="font-display text-display-l text-ink">{t.pricing.title}</h2>
          <p className="mt-6 text-lg text-ink-70 leading-relaxed">{t.pricing.lead}</p>
        </div>

        {/* Plans */}
        <div className="mt-14 md:mt-16 grid grid-cols-1 lg:grid-cols-3 gap-5 md:gap-6">
          {t.pricing.plans.map((p, i) => {
            const featured = !!(p as any).featured;
            return (
              <article
                key={i}
                className={[
                  "relative rounded-2.5xl p-7 md:p-8 flex flex-col border transition-all duration-300",
                  featured
                    ? "bg-ink text-canvas border-ink shadow-deep md:scale-[1.02]"
                    : "bg-paper border-ink-10 hover:border-ink-30",
                ].join(" ")}
              >
                {featured && (
                  <span
                    className="absolute -top-3 start-7 md:start-8 inline-flex items-center gap-1.5 px-3 py-1 text-[10px] font-mono uppercase tracking-[0.2em] rounded-full bg-terra text-canvas"
                  >
                    <svg width="10" height="10" viewBox="0 0 10 10" fill="currentColor">
                      <path d="M5 0l1.5 3.2L10 3.7l-2.5 2.3.6 3.3L5 7.7 1.9 9.3l.6-3.3L0 3.7l3.5-.5z" />
                    </svg>
                    {t.pricing.mostPopular}
                  </span>
                )}

                {/* Header */}
                <div>
                  <div className={["text-sm font-medium", featured ? "text-gold" : "text-terra"].join(" ")}>
                    {p.name}
                  </div>
                  <p className={["mt-2 text-[14px] leading-relaxed", featured ? "text-canvas/70" : "text-ink-70"].join(" ")}>
                    {p.subtitle}
                  </p>
                </div>

                {/* Price */}
                <div className="mt-6 pt-6 border-t border-dashed" style={{ borderColor: featured ? "rgba(250,248,244,0.18)" : "rgba(11,11,9,0.12)" }}>
                  <div className={["font-display text-4xl md:text-[2.6rem] num ltr-nums leading-none", featured ? "text-canvas" : "text-ink"].join(" ")}>
                    {p.priceLabel}
                  </div>
                  <div className={["mt-2 text-[12.5px]", featured ? "text-canvas/65" : "text-ink-50"].join(" ")}>
                    {p.priceNote}
                  </div>
                </div>

                {/* Features */}
                <ul className="mt-7 space-y-2.5 flex-1">
                  {p.features.map((f, j) => (
                    <li
                      key={j}
                      className={["flex items-start gap-3 text-[14px]", featured ? "text-canvas/85" : "text-ink-70"].join(" ")}
                    >
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 14 14"
                        className="mt-1 flex-shrink-0"
                        fill="none"
                        stroke={featured ? "#D89A2A" : "#C84323"}
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M2.5 7.5l3 3 6-6.5" />
                      </svg>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>

                {/* Footer */}
                <div className="mt-7 pt-5 border-t border-dashed flex flex-col gap-4" style={{ borderColor: featured ? "rgba(250,248,244,0.18)" : "rgba(11,11,9,0.12)" }}>
                  <div className={["text-[12.5px]", featured ? "text-canvas/60" : "text-ink-50"].join(" ")}>
                    {p.year2}
                  </div>
                  <a
                    href="#demo"
                    className={[
                      "inline-flex items-center justify-center gap-2 rounded-full py-3 px-5 text-sm font-medium transition",
                      featured
                        ? "bg-gold text-ink hover:bg-canvas"
                        : "bg-ink text-canvas hover:bg-terra",
                    ].join(" ")}
                  >
                    {t.pricing.cta}
                    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="rtl:rotate-180">
                      <path d="M3 8h10M9 4l4 4-4 4" />
                    </svg>
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        {/* Add-ons callout */}
        <div className="mt-10 md:mt-12 rounded-2xl border border-dashed border-ink-30 p-6 md:p-7 max-w-4xl">
          <div className="flex flex-col md:flex-row md:items-center gap-3 md:gap-6">
            <div className="font-mono text-[11px] tracking-[0.22em] uppercase text-terra">
              {t.pricing.addons.title}
            </div>
            <p className="text-[14.5px] text-ink-70 leading-relaxed flex-1">{t.pricing.addons.text}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
