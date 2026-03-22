"use client";

import { useState, useEffect } from "react";
import { Sparkles, TrendingUp, Database } from "lucide-react";

export function RoadmapHero() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => setProgress(100), 300);
    return () => clearTimeout(timer);
  }, []);

  return (
    <header className="relative overflow-hidden bg-gradient-to-br from-[oklch(0.94_0.06_300)] via-[oklch(0.96_0.04_340)] to-[oklch(0.95_0.06_180)] py-20 px-6">
      {/* Decorative grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "linear-gradient(oklch(0.55 0.2 300) 1px, transparent 1px), linear-gradient(90deg, oklch(0.55 0.2 300) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      {/* Floating decorative dots */}
      <div className="pointer-events-none absolute top-8 left-10 w-3 h-3 rounded-full bg-[oklch(0.55_0.2_300)] opacity-40 animate-pulse" />
      <div className="pointer-events-none absolute top-20 right-20 w-5 h-5 rounded-full bg-[oklch(0.75_0.18_340)] opacity-30 animate-pulse delay-300" />
      <div className="pointer-events-none absolute bottom-10 left-1/4 w-4 h-4 rounded-full bg-[oklch(0.62_0.18_180)] opacity-35 animate-pulse delay-700" />
      <div className="pointer-events-none absolute bottom-16 right-1/3 w-2 h-2 rounded-full bg-[oklch(0.55_0.2_300)] opacity-50 animate-pulse delay-500" />

      <div className="relative max-w-5xl mx-auto text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-white/70 backdrop-blur-sm border border-[oklch(0.88_0.03_300)] rounded-full px-4 py-1.5 mb-6 shadow-sm">
          <Sparkles size={14} className="text-[oklch(0.55_0.2_300)]" />
          <span className="text-xs font-semibold tracking-widest text-[oklch(0.55_0.2_300)] uppercase">
            Sua jornada começa aqui
          </span>
        </div>

        {/* Title */}
        <h1 className="text-4xl md:text-6xl font-black text-balance text-[oklch(0.18_0.02_280)] leading-tight mb-4">
          De Zero a{" "}
          <span className="text-[oklch(0.55_0.2_300)]">Analista</span> de
          Dados{" "}
          <span className="text-[oklch(0.75_0.18_340)]">Pleno</span>
        </h1>

        <p className="text-lg md:text-xl text-[oklch(0.5_0.05_290)] max-w-2xl mx-auto leading-relaxed mb-10 text-pretty">
          Um roadmap completo, visual e progressivo — com tudo que você precisa
          saber para conquistar sua vaga na área de dados.
        </p>

        {/* Stats */}
        <div className="flex flex-wrap justify-center gap-6 mb-12">
          {[
            { icon: <TrendingUp size={18} />, label: "3 Níveis", sub: "de evolução" },
            { icon: <Database size={18} />, label: "12+ Projetos", sub: "práticos" },
            { icon: <Sparkles size={18} />, label: "8–14 meses", sub: "de trilha" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="flex items-center gap-3 bg-white/80 backdrop-blur-sm rounded-2xl px-5 py-3 shadow-sm border border-[oklch(0.88_0.03_300)]"
            >
              <span className="text-[oklch(0.55_0.2_300)]">{stat.icon}</span>
              <div className="text-left">
                <p className="font-bold text-[oklch(0.18_0.02_280)] text-sm leading-none">
                  {stat.label}
                </p>
                <p className="text-xs text-[oklch(0.5_0.05_290)]">{stat.sub}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Overall progress bar */}
        <div className="max-w-md mx-auto">
          <div className="flex justify-between text-xs text-[oklch(0.5_0.05_290)] mb-2 font-medium">
            <span>Início da jornada</span>
            <span>Analista Pleno</span>
          </div>
          <div className="h-3 bg-white/60 rounded-full border border-[oklch(0.88_0.03_300)] overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-[2s] ease-out"
              style={{
                width: `${progress}%`,
                background:
                  "linear-gradient(90deg, oklch(0.62 0.18 180), oklch(0.55 0.2 300), oklch(0.75 0.18 340))",
              }}
            />
          </div>
          <p className="text-xs text-center mt-2 text-[oklch(0.5_0.05_290)]">
            0% → 100% — você define o ritmo!
          </p>
        </div>
      </div>
    </header>
  );
}
