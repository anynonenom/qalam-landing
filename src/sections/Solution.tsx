import { useI18n } from "../i18n";

export function Solution() {
  const { t } = useI18n();

  const ACCENTS = ["terra", "ink", "indigo"] as const;

  return (
    <section id="product" className="section bg-cream/40 border-y border-ink-5">
      <div className="container-x">
        <div className="max-w-3xl">
          <p className="eyebrow mb-5">{t.solution.eyebrow}</p>
          <h2 className="font-display text-display-l text-ink">{t.solution.title}</h2>
          <p className="mt-6 text-lg text-ink-70 leading-relaxed">{t.solution.lead}</p>
        </div>

        <div className="mt-14 md:mt-20 grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6">
          {t.solution.modules.map((m, i) => {
            const accent = ACCENTS[i];
            const isMid = accent === "ink";
            return (
              <article
                key={i}
                className={[
                  "relative rounded-2.5xl p-7 md:p-8 border transition-all duration-300 flex flex-col",
                  isMid
                    ? "bg-ink text-canvas border-ink"
                    : "bg-paper border-ink-10 hover:border-ink-30",
                ].join(" ")}
              >
                {/* Tag */}
                <div className="flex items-center justify-between mb-6">
                  <span
                    className={[
                      "font-mono text-[11px] tracking-[0.2em] px-2.5 py-1 rounded-full",
                      isMid ? "bg-canvas/10 text-gold" : accent === "terra" ? "bg-terra/10 text-terra" : "bg-indigo-soft text-indigo",
                    ].join(" ")}
                  >
                    {m.tag}
                  </span>
                  <span
                    className={[
                      "text-[11px] font-mono tracking-[0.18em] uppercase",
                      isMid ? "text-canvas/55" : "text-ink-50",
                    ].join(" ")}
                  >
                    {m.subtitle}
                  </span>
                </div>

                {/* Name */}
                <h3
                  className={[
                    "font-display text-3xl md:text-[2.1rem] leading-tight",
                    isMid ? "text-canvas" : "text-ink",
                  ].join(" ")}
                >
                  {m.name}
                </h3>

                {/* Description */}
                <p
                  className={[
                    "mt-4 text-[15px] leading-relaxed",
                    isMid ? "text-canvas/75" : "text-ink-70",
                  ].join(" ")}
                >
                  {m.desc}
                </p>

                {/* Bullets */}
                <ul className="mt-6 space-y-2.5">
                  {m.bullets.map((b, j) => (
                    <li
                      key={j}
                      className={[
                        "flex items-start gap-3 text-[14px]",
                        isMid ? "text-canvas/85" : "text-ink-70",
                      ].join(" ")}
                    >
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 14 14"
                        className="mt-1 flex-shrink-0"
                        fill="none"
                        stroke={isMid ? "#D89A2A" : "#C84323"}
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M2.5 7.5l3 3 6-6.5" />
                      </svg>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
