import { Logo } from "../components/Logo";
import { useI18n } from "../i18n";

export function Footer() {
  const { t, lang } = useI18n();

  const handle = lang === "fr" ? "Conçu à Agadir, Maroc" : lang === "ar" ? "صُمّم في أكادير، المغرب" : "Made in Agadir, Morocco";

  return (
    <footer className="bg-ink text-canvas pt-16 md:pt-20 pb-10 mt-0">
      <div className="container-x">
        <div className="grid grid-cols-1 md:grid-cols-[1.5fr_1fr_1fr_1fr] gap-10 md:gap-12">
          {/* Brand block */}
          <div>
            <Logo variant="light" size={28} />
            <p className="mt-5 text-canvas/70 leading-relaxed max-w-sm text-[14.5px]">{t.footer.tagline}</p>
            <div className="mt-6 font-mono text-[12px] text-canvas/55 tracking-widest uppercase">
              {handle}
            </div>
          </div>

          {/* Link columns */}
          {t.footer.columns.map((col, i) => (
            <div key={i}>
              <h4 className="font-mono text-[11px] tracking-[0.22em] uppercase text-gold mb-4">
                {col.title}
              </h4>
              <ul className="space-y-2.5 text-[14px] text-canvas/65">
                {col.links.map((l, j) => (
                  <li key={j}>
                    <a href="#" className="hover:text-canvas transition-colors">
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 pt-6 border-t border-canvas/10 flex flex-col md:flex-row md:items-center justify-between gap-3 text-[12.5px] text-canvas/55">
          <span>{t.footer.copyright}</span>
          <span style={{ direction: "ltr" }} className="font-mono">{t.footer.contact}</span>
          <span>{t.footer.city}</span>
        </div>
      </div>
    </footer>
  );
}
