import { useEffect, useState } from "react";
import { Logo } from "./Logo";
import { LangSwitcher } from "./LangSwitcher";
import { useI18n } from "../i18n";

export function Nav() {
  const { t } = useI18n();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // close on hash change
  useEffect(() => {
    const close = () => setOpen(false);
    window.addEventListener("hashchange", close);
    return () => window.removeEventListener("hashchange", close);
  }, []);

  const links = [
    { href: "#product", label: t.nav.product },
    { href: "#pricing", label: t.nav.pricing },
    { href: "#proof", label: t.nav.proof },
    { href: "#faq", label: t.nav.faq },
  ];

  return (
    <header
      className={[
        "fixed top-0 inset-x-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-canvas/85 backdrop-blur-md border-b border-ink-5"
          : "bg-transparent border-b border-transparent",
      ].join(" ")}
    >
      <div className="container-x flex items-center justify-between h-16 md:h-20">
        <a href="#top" aria-label="Qalam — back to top">
          <Logo size={30} />
        </a>

        <nav className="hidden md:flex items-center gap-1">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="px-3 py-2 text-sm text-ink-70 hover:text-ink rounded-full hover:bg-ink-5 transition"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <LangSwitcher />
          <a href="#demo" className="btn-primary text-sm py-2.5 px-5">
            {t.nav.demo}
          </a>
        </div>

        {/* Mobile menu trigger */}
        <button
          type="button"
          className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full hover:bg-ink-5 transition"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          >
            {open ? (
              <>
                <line x1="6" y1="6" x2="18" y2="18" />
                <line x1="6" y1="18" x2="18" y2="6" />
              </>
            ) : (
              <>
                <line x1="4" y1="7" x2="20" y2="7" />
                <line x1="4" y1="12" x2="20" y2="12" />
                <line x1="4" y1="17" x2="14" y2="17" />
              </>
            )}
          </svg>
        </button>
      </div>

      {/* Mobile drawer */}
      <div
        className={[
          "md:hidden overflow-hidden border-b transition-all duration-300",
          open ? "max-h-96 border-ink-5 bg-canvas/95 backdrop-blur" : "max-h-0 border-transparent",
        ].join(" ")}
      >
        <div className="container-x py-4 flex flex-col gap-1">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="py-2.5 text-base text-ink-70 hover:text-ink"
            >
              {l.label}
            </a>
          ))}
          <div className="flex items-center justify-between pt-3 mt-2 border-t border-ink-5">
            <LangSwitcher />
            <a href="#demo" onClick={() => setOpen(false)} className="btn-primary text-sm py-2.5 px-5">
              {t.nav.demo}
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
