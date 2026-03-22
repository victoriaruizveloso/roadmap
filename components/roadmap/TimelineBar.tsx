"use client";

export function TimelineBar() {
  const milestones = [
    {
      pct: "0%",
      label: "Início",
      sub: "Mês 1",
      color: "oklch(0.62 0.18 180)",
      bg: "oklch(0.95 0.06 180)",
    },
    {
      pct: "33%",
      label: "Iniciante",
      sub: "Mês 4",
      color: "oklch(0.62 0.18 180)",
      bg: "oklch(0.95 0.06 180)",
    },
    {
      pct: "55%",
      label: "Júnior",
      sub: "Mês 8",
      color: "oklch(0.55 0.2 300)",
      bg: "oklch(0.94 0.06 300)",
    },
    {
      pct: "100%",
      label: "Pleno",
      sub: "Mês 14",
      color: "oklch(0.75 0.18 340)",
      bg: "oklch(0.95 0.06 340)",
    },
  ];

  return (
    <div className="max-w-5xl mx-auto px-4">
      <div className="rounded-3xl bg-white/70 backdrop-blur-sm border border-[oklch(0.88_0.03_300)] p-8 md:p-10 shadow-sm">
        <div className="text-center mb-8">
          <h2 className="text-xl md:text-2xl font-black text-[oklch(0.18_0.02_280)] mb-2">
            Linha do Tempo da Jornada
          </h2>
          <p className="text-sm text-[oklch(0.5_0.05_290)]">
            Estimativa média — cada pessoa tem seu próprio ritmo. O importante é avançar!
          </p>
        </div>

        {/* Timeline track */}
        <div className="relative">
          {/* Track */}
          <div className="h-3 rounded-full mb-10 overflow-hidden"
            style={{
              background: "linear-gradient(90deg, oklch(0.62 0.18 180), oklch(0.55 0.2 300), oklch(0.75 0.18 340))"
            }}
          />

          {/* Milestone markers */}
          <div className="flex justify-between -mt-[54px]">
            {milestones.map((m, i) => (
              <div key={i} className="flex flex-col items-center" style={{ position: "relative" }}>
                {/* Dot */}
                <div
                  className="w-6 h-6 rounded-full border-4 border-white shadow-md z-10 mb-2"
                  style={{ backgroundColor: m.color }}
                />
                {/* Label */}
                <div
                  className="mt-6 text-center px-3 py-2 rounded-xl shadow-sm"
                  style={{ backgroundColor: m.bg }}
                >
                  <p className="text-xs font-black" style={{ color: m.color }}>
                    {m.label}
                  </p>
                  <p className="text-[10px] text-[oklch(0.5_0.05_290)]">{m.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Phases timeline */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            {
              phase: "Fase 1 — Fundação",
              duration: "2–4 meses",
              color: "oklch(0.62 0.18 180)",
              bg: "oklch(0.95 0.06 180)",
              width: "w-1/3",
              tasks: ["Lógica e SQL básico", "Excel avançado", "Estatística básica", "Primeiro projeto"],
            },
            {
              phase: "Fase 2 — Júnior",
              duration: "3–5 meses",
              color: "oklch(0.55 0.2 300)",
              bg: "oklch(0.94 0.06 300)",
              tasks: ["JOINs e subqueries", "Pandas e Python", "Power BI completo", "Portfolio com 3+ projetos"],
            },
            {
              phase: "Fase 3 — Pleno",
              duration: "3–5 meses",
              color: "oklch(0.75 0.18 340)",
              bg: "oklch(0.95 0.06 340)",
              tasks: ["CTEs e Window Functions", "Análise avançada", "Dashboards de negócio", "Soft skills + entrevistas"],
            },
          ].map((phase, i) => (
            <div
              key={i}
              className="rounded-2xl p-5 border"
              style={{ backgroundColor: phase.bg, borderColor: phase.color + "33" }}
            >
              <div className="flex justify-between items-start mb-3">
                <h3 className="font-black text-xs text-[oklch(0.18_0.02_280)]">
                  {phase.phase}
                </h3>
                <span
                  className="text-[10px] font-bold px-2 py-0.5 rounded-full text-white"
                  style={{ backgroundColor: phase.color }}
                >
                  {phase.duration}
                </span>
              </div>
              <ul className="space-y-1.5">
                {phase.tasks.map((task) => (
                  <li
                    key={task}
                    className="text-xs text-[oklch(0.4_0.04_280)] flex items-center gap-2"
                  >
                    <span
                      className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                      style={{ backgroundColor: phase.color }}
                    />
                    {task}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
