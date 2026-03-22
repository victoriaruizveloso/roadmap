export function RoadmapFooter() {
  return (
    <footer className="relative overflow-hidden bg-gradient-to-br from-[oklch(0.94_0.06_300)] via-[oklch(0.96_0.04_340)] to-[oklch(0.95_0.06_180)] py-16 px-6 text-center">
      <div className="max-w-2xl mx-auto">
        <div className="text-5xl mb-4">💜</div>
        <h2 className="text-2xl md:text-3xl font-black text-[oklch(0.18_0.02_280)] mb-4 text-balance">
          Você tem o que precisa.
          <br />
          <span className="text-[oklch(0.55_0.2_300)]">Agora é só começar.</span>
        </h2>
        <p className="text-sm text-[oklch(0.5_0.05_290)] leading-relaxed mb-8 text-pretty">
          O mercado de dados está em expansão constante e precisa de profissionais
          que entendam tanto os dados quanto o negócio. Você está no caminho certo.
          Consistência é mais poderosa que intensidade — 1 hora por dia, todo dia,
          vai te levar muito longe.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {[
            { icon: "🌟", text: "Confie no processo. Cada query, cada análise, cada projeto te aproxima da vaga." },
            { icon: "🤝", text: "Conecte-se com comunidades de dados. Networking abre portas que o currículo não abre." },
            { icon: "📂", text: "Documente tudo no GitHub. Seu portfólio fala por você antes da entrevista." },
          ].map((item, i) => (
            <div
              key={i}
              className="bg-white/70 backdrop-blur-sm rounded-2xl p-5 border border-[oklch(0.88_0.03_300)]"
            >
              <div className="text-2xl mb-2">{item.icon}</div>
              <p className="text-xs text-[oklch(0.45_0.04_280)] leading-relaxed">{item.text}</p>
            </div>
          ))}
        </div>

        <div
          className="inline-block text-xs font-semibold px-6 py-3 rounded-full text-white"
          style={{
            background: "linear-gradient(90deg, oklch(0.62 0.18 180), oklch(0.55 0.2 300), oklch(0.75 0.18 340))",
          }}
        >
          Analista de Dados Pleno — em progresso
        </div>
        <p className="mt-6 text-xs text-[oklch(0.6_0.04_290)]">
          Roadmap gerado por Blackbox AI
        </p>
      </div>
    </footer>
  );
}
