import { useI18n } from "../i18n";

export function Problem() {
  const { t } = useI18n();

  return (
    <section className="section">
      <div className="container-x">
        <div className="max-w-3xl">
          <p className="eyebrow mb-5">{t.problem.eyebrow}</p>
          <h2 className="font-display text-display-l text-ink">{t.problem.title}</h2>
        </div>

        <div className="mt-12 md:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-ink-10 border border-ink-10 rounded-2xl overflow-hidden">
          {t.problem.items.map((it, i) => (
            <div key={i} className="bg-canvas p-7 md:p-8 flex flex-col gap-3 min-h-[180px]">
              <div className="font-display text-5xl md:text-6xl text-terra ltr-nums num leading-none">{it.stat}</div>
              <p className="text-[15px] text-ink-70 leading-snug">{it.text}</p>
            </div>
          ))}
        </div>

        <p className="mt-12 max-w-3xl text-xl md:text-2xl font-display italic text-ink leading-snug">
          {t.problem.close}
        </p>
      </div>
    </section>
  );
}
