import { useI18n } from "../i18n";
import type { Lang } from "../types";

const OPTIONS: { code: Lang; label: string; native: string }[] = [
  { code: "fr", label: "FR", native: "Français" },
  { code: "ar", label: "ع", native: "العربية" },
  { code: "en", label: "EN", native: "English" },
];

export function LangSwitcher() {
  const { lang, setLang } = useI18n();
  return (
    <div
      className="inline-flex items-center gap-0.5 rounded-full border border-ink-10 bg-paper/60 backdrop-blur p-0.5"
      role="group"
      aria-label="Language switcher"
      style={{ direction: "ltr" }}
    >
      {OPTIONS.map((opt) => {
        const active = lang === opt.code;
        return (
          <button
            key={opt.code}
            type="button"
            onClick={() => setLang(opt.code)}
            aria-pressed={active}
            aria-label={opt.native}
            title={opt.native}
            className={[
              "min-w-[2.25rem] h-7 px-2 rounded-full text-[12px] font-medium tracking-wide transition-all",
              active
                ? "bg-ink text-canvas"
                : "text-ink-70 hover:text-ink hover:bg-ink-5",
            ].join(" ")}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
