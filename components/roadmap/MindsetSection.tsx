"use client";

export function MindsetSection() {
  const mindsetItems = [
    {
      icon: "🧠",
      title: "Pensamento Analítico",
      desc: "Antes de codificar, pergunte: qual problema de negócio estou resolvendo? Dados sem contexto são ruído.",
    },
    {
      icon: "🔍",
      title: "Curiosidade Permanente",
      desc: "Sempre questione os dados. Um número fora do padrão pode ser um erro — ou a descoberta mais importante do projeto.",
    },
    {
      icon: "💬",
      title: "Comunicação com Não-Técnicos",
      desc: "Seu dashboard precisa ser entendido pela diretoria. Aprenda a contar histórias com dados (storytelling).",
    },
    {
      icon: "🎯",
      title: "Orientação a Impacto",
      desc: "Métricas existem para gerar decisões. Se seu relatório não muda nenhuma ação, ele precisa ser repensado.",
    },
    {
      icon: "📐",
      title: "Rigor com Qualidade",
      desc: "Dados sujos geram insights errados. Seja obsessiva com limpeza, validação e documentação dos dados.",
    },
    {
      icon: "🤝",
      title: "Colaboração com Times",
      desc: "Analista de dados trabalha com engenharia, produto e negócio. Desenvolva habilidade de entender todos os lados.",
    },
  ];

  const dailyRecs = [
    { time: "15 min", action: "Resolver 1 exercício de SQL (HackerRank, Mode, StrataScratch)" },
    { time: "20 min", action: "Ler ou assistir 1 conteúdo técnico (artigo, vídeo, doc)" },
    { time: "30 min", action: "Praticar Python ou Power BI em um dataset real" },
    { time: "10 min", action: "Escrever o que aprendeu hoje (notion, obsidian ou caderno)" },
  ];

  return (
    <section className="max-w-5xl mx-auto px-4 space-y-10">
      {/* Mindset */}
      <div className="rounded-3xl overflow-hidden border border-[oklch(0.88_0.03_300)] bg-white/60 backdrop-blur-sm shadow-sm">
        <div className="bg-gradient-to-r from-[oklch(0.55_0.2_300)] to-[oklch(0.75_0.18_340)] p-6 md:p-8">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-2xl">🧩</span>
            <h2 className="text-xl md:text-2xl font-black text-white">
              Mindset da Analista de Dados
            </h2>
          </div>
          <p className="text-white/80 text-sm">
            Habilidades técnicas te colocam na entrevista. Mindset te mantém no mercado.
          </p>
        </div>

        <div className="p-6 md:p-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {mindsetItems.map((item) => (
            <div
              key={item.title}
              className="bg-white/80 rounded-2xl p-5 border border-[oklch(0.88_0.03_300)] hover:shadow-md transition-shadow"
            >
              <div className="text-2xl mb-3">{item.icon}</div>
              <h3 className="font-black text-sm text-[oklch(0.18_0.02_280)] mb-2">
                {item.title}
              </h3>
              <p className="text-xs text-[oklch(0.5_0.05_290)] leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Daily Practice */}
      <div className="rounded-3xl overflow-hidden border border-[oklch(0.88_0.03_300)] bg-white/60 backdrop-blur-sm shadow-sm">
        <div className="bg-gradient-to-r from-[oklch(0.62_0.18_180)] to-[oklch(0.55_0.2_300)] p-6 md:p-8">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-2xl">⏰</span>
            <h2 className="text-xl md:text-2xl font-black text-white">
              Rotina Diária Recomendada
            </h2>
          </div>
          <p className="text-white/80 text-sm">
            1h15 por dia é suficiente para evoluir consistentemente. Consistência bate intensidade.
          </p>
        </div>

        <div className="p-6 md:p-8">
          <div className="space-y-3">
            {dailyRecs.map((item, i) => (
              <div
                key={i}
                className="flex items-start gap-4 bg-white/80 rounded-2xl p-4 border border-[oklch(0.88_0.03_300)]"
              >
                <span className="flex-shrink-0 text-xs font-black text-white bg-[oklch(0.62_0.18_180)] px-3 py-1.5 rounded-xl min-w-[60px] text-center">
                  {item.time}
                </span>
                <p className="text-sm text-[oklch(0.3_0.05_280)] leading-relaxed pt-0.5">
                  {item.action}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Resources */}
      <div className="rounded-3xl overflow-hidden border border-[oklch(0.88_0.03_300)] bg-white/60 backdrop-blur-sm shadow-sm">
        <div className="bg-gradient-to-r from-[oklch(0.75_0.18_340)] to-[oklch(0.68_0.22_340)] p-6 md:p-8">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-2xl">📚</span>
            <h2 className="text-xl md:text-2xl font-black text-white">
              Recursos Recomendados
            </h2>
          </div>
          <p className="text-white/80 text-sm">
            Você não precisa de tudo — escolha o que funciona para o seu estilo de aprendizado.
          </p>
        </div>

        <div className="p-6 md:p-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            {
              cat: "SQL",
              icon: "🗄️",
              items: ["Mode Analytics", "HackerRank SQL", "StrataScratch", "SQLZoo", "W3Schools SQL"],
            },
            {
              cat: "Python",
              icon: "🐍",
              items: ["Kaggle Learn", "CS50P (Harvard)", "Real Python", "DataQuest", "Codecademy Data Science"],
            },
            {
              cat: "Power BI",
              icon: "📊",
              items: ["Microsoft Learn", "Guy in a Cube (YT)", "SQLBI.com", "RADACAD", "Cursos FIAP"],
            },
            {
              cat: "Projetos & Portfólio",
              icon: "🚀",
              items: ["Kaggle Datasets", "IBGE Dados", "dados.gov.br", "GitHub (portfolio)", "Tableau Public"],
            },
          ].map((block) => (
            <div
              key={block.cat}
              className="bg-white/80 rounded-2xl p-5 border border-[oklch(0.88_0.03_300)]"
            >
              <div className="flex items-center gap-2 mb-4">
                <span className="text-xl">{block.icon}</span>
                <span className="font-black text-sm text-[oklch(0.18_0.02_280)]">{block.cat}</span>
              </div>
              <ul className="space-y-1.5">
                {block.items.map((item) => (
                  <li
                    key={item}
                    className="text-xs text-[oklch(0.45_0.04_280)] flex items-center gap-2"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[oklch(0.75_0.18_340)] flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
