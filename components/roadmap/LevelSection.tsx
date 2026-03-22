"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp, Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface SkillItem {
  name: string;
  detail?: string;
}

interface ProjectItem {
  title: string;
  description: string;
  tech: string[];
}

interface LevelData {
  level: number;
  badge: string;
  title: string;
  subtitle: string;
  duration: string;
  progressValue: number;
  colorPrimary: string;
  colorBg: string;
  colorBorder: string;
  colorText: string;
  icon: string;
  skills: string[];
  sqlTopics: SkillItem[];
  pythonTopics: SkillItem[];
  biTopics: SkillItem[];
  tools: string[];
  projects: ProjectItem[];
  levelUpChecklist: string[];
  studyTip: string;
  commonMistake: string;
  dailyPractice: string;
}

interface LevelSectionProps {
  data: LevelData;
  defaultOpen?: boolean;
}

function ProgressBar({ value, color }: { value: number; color: string }) {
  return (
    <div className="h-2 bg-white/60 rounded-full overflow-hidden border border-white/40">
      <div
        className="h-full rounded-full transition-all duration-1000"
        style={{ width: `${value}%`, background: color }}
      />
    </div>
  );
}

function Tag({ children, bg, text }: { children: React.ReactNode; bg: string; text: string }) {
  return (
    <span
      className="inline-block text-xs font-semibold px-3 py-1 rounded-full"
      style={{ backgroundColor: bg, color: text }}
    >
      {children}
    </span>
  );
}

export function LevelSection({ data, defaultOpen = false }: LevelSectionProps) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <section className="rounded-3xl border overflow-hidden shadow-md transition-shadow hover:shadow-lg"
      style={{ borderColor: data.colorBorder, backgroundColor: data.colorBg }}>
      {/* Level Header */}
      <button
        onClick={() => setOpen(!open)}
        className="w-full text-left p-6 md:p-8 flex items-center gap-5 focus:outline-none group"
      >
        {/* Icon badge */}
        <div
          className="flex-shrink-0 w-16 h-16 md:w-20 md:h-20 rounded-2xl flex items-center justify-center text-3xl md:text-4xl shadow-sm"
          style={{ backgroundColor: data.colorPrimary + "22", border: `2px solid ${data.colorPrimary}33` }}
        >
          {data.icon}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <span
              className="text-xs font-black tracking-widest uppercase px-3 py-1 rounded-full"
              style={{ backgroundColor: data.colorPrimary, color: "#fff" }}
            >
              Level {data.level}
            </span>
            <span className="text-xs text-[oklch(0.5_0.05_290)] font-medium">
              {data.badge}
            </span>
          </div>
          <h2 className="text-xl md:text-2xl font-black text-[oklch(0.18_0.02_280)] leading-tight">
            {data.title}
          </h2>
          <p className="text-sm text-[oklch(0.5_0.05_290)] mt-0.5">{data.subtitle}</p>
        </div>

        <div className="flex-shrink-0 flex flex-col items-end gap-2">
          <div
            className="text-xs font-bold px-3 py-1.5 rounded-xl"
            style={{ backgroundColor: data.colorPrimary + "18", color: data.colorPrimary }}
          >
            {data.duration}
          </div>
          <div
            className="w-8 h-8 rounded-full flex items-center justify-center transition-colors"
            style={{ backgroundColor: data.colorPrimary + "22" }}
          >
            {open ? (
              <ChevronUp size={16} style={{ color: data.colorPrimary }} />
            ) : (
              <ChevronDown size={16} style={{ color: data.colorPrimary }} />
            )}
          </div>
        </div>
      </button>

      {/* Progress bar in header */}
      <div className="px-6 md:px-8 pb-4">
        <div className="flex justify-between text-xs text-[oklch(0.5_0.05_290)] mb-1">
          <span>Progresso do nível</span>
          <span style={{ color: data.colorPrimary }} className="font-bold">{data.progressValue}%</span>
        </div>
        <ProgressBar value={data.progressValue} color={data.colorPrimary} />
      </div>

      {/* Expandable Content */}
      {open && (
        <div className="px-6 md:px-8 pb-8 space-y-8 border-t" style={{ borderColor: data.colorBorder }}>
          <div className="pt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Skills */}
            <div>
              <h3 className="text-sm font-black uppercase tracking-widest mb-4" style={{ color: data.colorPrimary }}>
                Habilidades Essenciais
              </h3>
              <ul className="space-y-2">
                {data.skills.map((skill) => (
                  <li key={skill} className="flex items-center gap-2 text-sm text-[oklch(0.3_0.05_280)]">
                    <span
                      className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0"
                      style={{ backgroundColor: data.colorPrimary + "22" }}
                    >
                      <Check size={11} style={{ color: data.colorPrimary }} />
                    </span>
                    {skill}
                  </li>
                ))}
              </ul>
            </div>

            {/* Tools */}
            <div>
              <h3 className="text-sm font-black uppercase tracking-widest mb-4" style={{ color: data.colorPrimary }}>
                Ferramentas
              </h3>
              <div className="flex flex-wrap gap-2">
                {data.tools.map((tool) => (
                  <span
                    key={tool}
                    className="text-xs font-semibold px-3 py-1.5 rounded-xl border"
                    style={{
                      backgroundColor: data.colorPrimary + "12",
                      borderColor: data.colorPrimary + "33",
                      color: data.colorPrimary,
                    }}
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* What to Study */}
          <div>
            <h3 className="text-sm font-black uppercase tracking-widest mb-5" style={{ color: data.colorPrimary }}>
              O que estudar (Detalhado)
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* SQL */}
              <div className="bg-white/70 rounded-2xl p-5 border" style={{ borderColor: data.colorBorder }}>
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-lg">🗄️</span>
                  <span className="font-black text-sm text-[oklch(0.18_0.02_280)]">SQL</span>
                </div>
                <ul className="space-y-2">
                  {data.sqlTopics.map((t) => (
                    <li key={t.name} className="text-xs">
                      <span className="font-semibold text-[oklch(0.3_0.05_280)]">→ {t.name}</span>
                      {t.detail && (
                        <p className="text-[oklch(0.55_0.03_280)] mt-0.5 leading-relaxed">{t.detail}</p>
                      )}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Python */}
              <div className="bg-white/70 rounded-2xl p-5 border" style={{ borderColor: data.colorBorder }}>
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-lg">🐍</span>
                  <span className="font-black text-sm text-[oklch(0.18_0.02_280)]">Python</span>
                </div>
                <ul className="space-y-2">
                  {data.pythonTopics.map((t) => (
                    <li key={t.name} className="text-xs">
                      <span className="font-semibold text-[oklch(0.3_0.05_280)]">→ {t.name}</span>
                      {t.detail && (
                        <p className="text-[oklch(0.55_0.03_280)] mt-0.5 leading-relaxed">{t.detail}</p>
                      )}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Power BI */}
              <div className="bg-white/70 rounded-2xl p-5 border" style={{ borderColor: data.colorBorder }}>
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-lg">📊</span>
                  <span className="font-black text-sm text-[oklch(0.18_0.02_280)]">Power BI</span>
                </div>
                <ul className="space-y-2">
                  {data.biTopics.map((t) => (
                    <li key={t.name} className="text-xs">
                      <span className="font-semibold text-[oklch(0.3_0.05_280)]">→ {t.name}</span>
                      {t.detail && (
                        <p className="text-[oklch(0.55_0.03_280)] mt-0.5 leading-relaxed">{t.detail}</p>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Projects */}
          <div>
            <h3 className="text-sm font-black uppercase tracking-widest mb-5" style={{ color: data.colorPrimary }}>
              Projetos para Portfólio
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {data.projects.map((project, i) => (
                <div
                  key={i}
                  className="bg-white/80 rounded-2xl p-5 border hover:shadow-md transition-shadow"
                  style={{ borderColor: data.colorBorder }}
                >
                  <div
                    className="text-xs font-black uppercase tracking-wider mb-2 px-2 py-0.5 rounded-md inline-block"
                    style={{ backgroundColor: data.colorPrimary + "18", color: data.colorPrimary }}
                  >
                    Projeto {i + 1}
                  </div>
                  <h4 className="font-black text-sm text-[oklch(0.18_0.02_280)] mb-1">{project.title}</h4>
                  <p className="text-xs text-[oklch(0.5_0.05_290)] leading-relaxed mb-3">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-1">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="text-[10px] font-semibold px-2 py-0.5 rounded-md"
                        style={{ backgroundColor: data.colorPrimary + "15", color: data.colorPrimary }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Level up checklist */}
          <div
            className="rounded-2xl p-6 border"
            style={{ backgroundColor: data.colorPrimary + "10", borderColor: data.colorPrimary + "33" }}
          >
            <h3 className="text-sm font-black uppercase tracking-widest mb-4" style={{ color: data.colorPrimary }}>
              Checklist: Pronta para o próximo nível?
            </h3>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
              {data.levelUpChecklist.map((item, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-[oklch(0.3_0.05_280)]">
                  <span
                    className="mt-0.5 w-5 h-5 rounded-md flex items-center justify-center flex-shrink-0 border"
                    style={{ borderColor: data.colorPrimary + "44", backgroundColor: data.colorPrimary + "15" }}
                  >
                    <Check size={11} style={{ color: data.colorPrimary }} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Tips row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white/70 rounded-2xl p-5 border" style={{ borderColor: data.colorBorder }}>
              <div className="text-lg mb-2">💡</div>
              <h4 className="text-xs font-black uppercase tracking-widest mb-2" style={{ color: data.colorPrimary }}>
                Dica de Estudo
              </h4>
              <p className="text-xs text-[oklch(0.45_0.04_280)] leading-relaxed">{data.studyTip}</p>
            </div>
            <div className="bg-white/70 rounded-2xl p-5 border" style={{ borderColor: data.colorBorder }}>
              <div className="text-lg mb-2">⚠️</div>
              <h4 className="text-xs font-black uppercase tracking-widest mb-2" style={{ color: data.colorPrimary }}>
                Erro Comum
              </h4>
              <p className="text-xs text-[oklch(0.45_0.04_280)] leading-relaxed">{data.commonMistake}</p>
            </div>
            <div className="bg-white/70 rounded-2xl p-5 border" style={{ borderColor: data.colorBorder }}>
              <div className="text-lg mb-2">📅</div>
              <h4 className="text-xs font-black uppercase tracking-widest mb-2" style={{ color: data.colorPrimary }}>
                Prática Diária
              </h4>
              <p className="text-xs text-[oklch(0.45_0.04_280)] leading-relaxed">{data.dailyPractice}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
