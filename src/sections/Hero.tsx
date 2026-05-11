import { useI18n } from "../i18n";

export function Hero() {
  const { t } = useI18n();

  return (
    <section id="top" className="relative pt-32 md:pt-40 pb-16 md:pb-24 overflow-hidden">
      {/* Decorative Arabic glyph */}
      <div
        className="hidden md:block absolute -top-12 right-[-3rem] text-[18rem] leading-none font-display select-none pointer-events-none"
        style={{ color: "rgba(200,67,35,0.06)", fontFamily: "Tajawal, serif", direction: "ltr" }}
        aria-hidden="true"
      >
        قلم
      </div>

      <div className="container-x relative z-10">
        <div className="max-w-4xl">
          <p className="eyebrow mb-6 md:mb-8">{t.hero.eyebrow}</p>

          <h1 className="font-display text-display-xl text-ink">
            {t.hero.title1}
            <br />
            <span className="italic text-terra">{t.hero.title2}</span>
          </h1>

          <p className="mt-7 md:mt-9 text-lg md:text-xl text-ink-70 leading-relaxed max-w-2xl">
            {t.hero.lead}
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <a href="#demo" className="btn-primary">
              {t.hero.ctaPrimary}
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="rtl:rotate-180"
              >
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </a>
            <a href="#pricing" className="btn-outline">
              {t.hero.ctaSecondary}
            </a>
          </div>

          {/* Micro-proof */}
          <div className="mt-12 flex items-center gap-3 text-sm text-ink-50">
            <span className="inline-flex w-2 h-2 rounded-full bg-terra animate-pulse" aria-hidden="true" />
            <span>{t.hero.microproof}</span>
          </div>
        </div>
      </div>

      {/* Soft baseline divider */}
      <div className="mt-20 container-x">
        <div className="h-px bg-gradient-to-r from-transparent via-ink-10 to-transparent" />
      </div>
    </section>
  );
}
