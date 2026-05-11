import { useI18n } from "../i18n";

export function Features() {
  const { t, dir } = useI18n();
  const m = t.features.mockup;

  return (
    <section className="section">
      <div className="container-x">
        <div className="max-w-3xl">
          <p className="eyebrow mb-5">{t.features.eyebrow}</p>
          <h2 className="font-display text-display-l text-ink">{t.features.title}</h2>
        </div>

        {/* CRM MOCKUP */}
        <div className="mt-14 md:mt-20 relative">
          {/* Browser frame */}
          <div className="bg-paper border border-ink-10 rounded-2xl md:rounded-3xl overflow-hidden shadow-deep">
            {/* Top chrome */}
            <div className="flex items-center gap-3 px-4 md:px-5 py-3 border-b border-ink-5 bg-cream/60" style={{ direction: "ltr" }}>
              <div className="flex gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-ink-10" />
                <span className="w-2.5 h-2.5 rounded-full bg-ink-10" />
                <span className="w-2.5 h-2.5 rounded-full bg-ink-10" />
              </div>
              <div className="flex-1 h-6 mx-2 md:mx-4 rounded-md bg-paper border border-ink-5 flex items-center px-3 text-[11px] font-mono text-ink-50">
                app.qalam.school / dashboard
              </div>
            </div>

            {/* Body grid */}
            <div className="grid grid-cols-[180px_1fr] md:grid-cols-[220px_1fr]">
              {/* Sidebar */}
              <aside className="bg-ink text-canvas p-4 md:p-5 hidden sm:block" style={{ direction: dir }}>
                <div className="font-display text-base md:text-lg mb-4">{m.sidebarTitle}</div>
                <nav className="space-y-1">
                  {m.menu.map((mi, i) => (
                    <div
                      key={i}
                      className={[
                        "px-3 py-2 rounded-lg text-[13px]",
                        i === 0 ? "bg-canvas/10 text-canvas" : "text-canvas/65 hover:text-canvas",
                      ].join(" ")}
                    >
                      {mi}
                    </div>
                  ))}
                </nav>
              </aside>

              {/* Main panel */}
              <div className="p-4 md:p-7 bg-paper">
                {/* Stats row */}
                <div className="grid grid-cols-3 gap-3 md:gap-4">
                  <StatTile label={m.stat1.label} value={m.stat1.value} />
                  <StatTile label={m.stat2.label} value={m.stat2.value} accent />
                  <StatTile label={m.stat3.label} value={m.stat3.value} />
                </div>

                {/* Table */}
                <div className="mt-5 md:mt-6 border border-ink-5 rounded-xl overflow-hidden">
                  <div className="px-4 py-3 border-b border-ink-5 bg-cream/40 flex items-center justify-between">
                    <span className="font-medium text-sm">{m.tableTitle}</span>
                    <span className="hidden md:inline-flex text-[11px] font-mono uppercase tracking-widest text-ink-50">
                      mai 2026
                    </span>
                  </div>
                  <table className="w-full text-[13px]">
                    <thead className="text-[11px] uppercase tracking-wider text-ink-50">
                      <tr className="border-b border-ink-5">
                        <th className="text-start font-medium px-4 py-2.5">{m.col1}</th>
                        <th className="text-start font-medium px-4 py-2.5 hidden sm:table-cell">{m.col2}</th>
                        <th className="text-start font-medium px-4 py-2.5">{m.col3}</th>
                        <th className="text-end font-medium px-4 py-2.5">{m.col4}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {m.rows.map((r, i) => (
                        <tr key={i} className={i % 2 ? "bg-cream/20" : ""}>
                          <td className="px-4 py-3 font-medium">{r.name}</td>
                          <td className="px-4 py-3 text-ink-70 hidden sm:table-cell">{r.grade}</td>
                          <td className="px-4 py-3">
                            <span
                              className={[
                                "inline-flex items-center gap-1.5 text-[12px] px-2 py-0.5 rounded-full",
                                r.ok ? "bg-olive/10 text-olive" : "bg-terra/10 text-terra",
                              ].join(" ")}
                            >
                              <span
                                className={[
                                  "w-1.5 h-1.5 rounded-full",
                                  r.ok ? "bg-olive" : "bg-terra",
                                ].join(" ")}
                              />
                              {r.status}
                            </span>
                          </td>
                          <td className="px-4 py-3 text-end font-mono num ltr-nums text-ink">{r.balance}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Feature grid */}
        <div className="mt-14 md:mt-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-ink-10 border border-ink-10 rounded-2xl overflow-hidden">
          {t.features.blocks.map((b, i) => (
            <div key={i} className="bg-canvas p-6 md:p-7">
              <div className="flex items-center gap-3 mb-3">
                <span className="font-mono text-[11px] text-terra tracking-[0.18em]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="h-px flex-1 bg-ink-10" />
              </div>
              <h3 className="font-display text-xl md:text-2xl text-ink mb-2">{b.title}</h3>
              <p className="text-[14px] text-ink-70 leading-relaxed">{b.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function StatTile({ label, value, accent = false }: { label: string; value: string; accent?: boolean }) {
  return (
    <div
      className={[
        "rounded-xl border p-3 md:p-4",
        accent ? "bg-terra-soft border-terra/20" : "bg-cream/30 border-ink-5",
      ].join(" ")}
    >
      <div className="text-[10px] md:text-[11px] uppercase tracking-widest text-ink-50 font-mono">{label}</div>
      <div
        className={[
          "mt-1 font-display text-2xl md:text-3xl num ltr-nums leading-none",
          accent ? "text-terra-deep" : "text-ink",
        ].join(" ")}
      >
        {value}
      </div>
    </div>
  );
}
