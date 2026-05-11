import { useI18n } from "../i18n";

export function Proof() {
  const { t } = useI18n();

  return (
    <section id="proof" className="section bg-ink text-canvas relative overflow-hidden">
      {/* Decorative arabic mark */}
      <div
        className="absolute top-10 -right-16 text-[14rem] leading-none opacity-[0.04] select-none pointer-events-none font-display"
        style={{ direction: "ltr" }}
        aria-hidden
      >
        قلم
      </div>

      <div className="container-x relative z-10">
        <p className="eyebrow mb-5" style={{ color: "#D89A2A" }}>
          <span style={{ background: "#D89A2A" }} />
          {t.proof.eyebrow}
        </p>

        <blockquote className="max-w-4xl">
          <p className="font-display text-[1.85rem] md:text-[2.6rem] lg:text-[3rem] leading-[1.15] text-canvas italic">
            <span className="text-gold">“</span>
            {t.proof.quote}
            <span className="text-gold">”</span>
          </p>
          <footer className="mt-6 text-canvas/65 text-sm tracking-wide">— {t.proof.author}</footer>
        </blockquote>

        <div className="mt-14 md:mt-16 grid grid-cols-1 sm:grid-cols-3 gap-px bg-canvas/10 border border-canvas/10 rounded-2xl overflow-hidden">
          {t.proof.stats.map((s, i) => (
            <div key={i} className="bg-ink p-6 md:p-8">
              <div className="font-display text-5xl md:text-6xl text-gold num ltr-nums leading-none">{s.num}</div>
              <p className="mt-3 text-canvas/65 text-[14px] leading-snug">{s.lbl}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
