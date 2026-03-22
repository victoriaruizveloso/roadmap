import { RoadmapHero } from "@/components/roadmap/RoadmapHero";
import { LevelSection } from "@/components/roadmap/LevelSection";
import { TimelineBar } from "@/components/roadmap/TimelineBar";
import { MindsetSection } from "@/components/roadmap/MindsetSection";
import { RoadmapFooter } from "@/components/roadmap/RoadmapFooter";
import { roadmapLevels } from "@/lib/roadmap-data";

export default function RoadmapPage() {
  return (
    <main className="min-h-screen bg-background font-sans">
      {/* Hero */}
      <RoadmapHero />

      {/* Timeline visual */}
      <section className="py-12">
        <TimelineBar />
      </section>

      {/* Level sections */}
      <section className="py-4 pb-16 space-y-6 max-w-5xl mx-auto px-4">
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-black text-[oklch(0.18_0.02_280)] mb-2">
            Os 3 Níveis da Jornada
          </h2>
          <p className="text-sm text-[oklch(0.5_0.05_290)]">
            Clique em cada nível para expandir o conteúdo completo
          </p>
        </div>

        {roadmapLevels.map((level, index) => (
          <LevelSection
            key={level.level}
            data={level}
            defaultOpen={index === 0}
          />
        ))}
      </section>

      {/* Mindset + Resources */}
      <section className="py-4 pb-16">
        <div className="text-center mb-10 max-w-5xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-black text-[oklch(0.18_0.02_280)] mb-2">
            Além do Técnico
          </h2>
          <p className="text-sm text-[oklch(0.5_0.05_290)]">
            Mindset, rotina e recursos que vão acelerar sua evolução
          </p>
        </div>
        <MindsetSection />
      </section>

      {/* Footer */}
      <RoadmapFooter />
    </main>
  );
}
