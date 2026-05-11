import { useI18n } from "../i18n";

export function HowItWorks() {
  const { t } = useI18n();

  return (
    <section className="section">
      <div className="container-x">
        <div className="max-w-3xl">
          <p className="eyebrow mb-5">{t.howItWorks.eyebrow}</p>
          <h2 className="font-display text-display-l text-ink">{t.howItWorks.title}</h2>
        </div>

        <div className="mt-14 md:mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6 relative">
          {/* Connecting line (desktop only) */}
          <div
            className="hidden lg:block absolute top-[2.75rem] left-[10%] right-[10%] h-px"
            style={{
              background:
                "repeating-linear-gradient(90deg, rgba(200,67,35,0.4) 0 6px, transparent 6px 14px)",
            }}
            aria-hidden
          />

          {t.howItWorks.steps.map((s, i) => (
            <div key={i} className="relative bg-paper rounded-2xl p-6 md:p-7 border border-ink-5">
              <div className="relative inline-flex items-center justify-center w-14 h-14 rounded-full bg-terra-soft border border-terra/20 mb-5">
                <span className="font-mono text-sm tracking-widest text-terra-deep num ltr-nums">{s.n}</span>
              </div>
              <h3 className="font-display text-xl md:text-2xl text-ink leading-tight">{s.title}</h3>
              <p className="mt-3 text-[14px] text-ink-70 leading-relaxed">{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
