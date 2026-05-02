const services = [
  {
    n: "I",
    title: "Música",
    desc: "Gravação e produção musical de discos, EPs e singles. Captação em sala ampla, com instrumentos vintage e acervo selecionado de microfones.",
  },
  {
    n: "II",
    title: "Mixagem & Masterização",
    desc: "Mixagens detalhadas e masterização final, com outboard analógico, monitoração de referência e escuta atenta a cada faixa.",
  },
  {
    n: "III",
    title: "Audiolivros",
    desc: "Produção completa: gravação, direção, edição, revisão e masterização. Audiolivros completos para Companhia das Letras, Bookwire Brasil, Fósforo e Todavia.",
  },
  {
    n: "IV",
    title: "Podcasts",
    desc: "Gravação, edição e finalização. Parceiros de produtoras como Rádio Novelo, Trovão Mídia, entre outras.",
  },
  {
    n: "V",
    title: "Vídeos em estúdio",
    desc: "Live sessions e captações audiovisuais com captura sonora em qualidade de estúdio.",
  },
  {
    n: "VI",
    title: "Audições de discos",
    desc: "Recebemos artistas, equipes e convidados para escutas coletivas. Um lugar de encontro e convivência — não só de gravação.",
  },
];

const Services = () => {
  return (
    <section id="servicos" className="py-24 md:py-36 bg-secondary">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex items-end justify-between mb-16 flex-wrap gap-6">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-accent mb-6">
              § O que fazemos
            </p>
            <h2 className="font-display text-5xl md:text-7xl leading-none">
              Tudo cabe <span className="italic">aqui dentro</span>.
            </h2>
          </div>
          <p className="max-w-md text-foreground/70 leading-relaxed">
            Da gravação de um disco a uma audição entre amigos —
            unidos pela mesma exigência: qualidade técnica e acolhimento.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-px bg-border">
          {services.map((s) => (
            <article
              key={s.title}
              className="bg-secondary p-10 md:p-14 group hover:bg-background transition-colors duration-500"
            >
              <div className="flex items-baseline gap-6 mb-6">
                <span className="font-display italic text-3xl text-accent">{s.n}</span>
                <h3 className="font-display text-3xl md:text-4xl">{s.title}</h3>
              </div>
              <p className="text-foreground/75 leading-relaxed text-lg max-w-md">{s.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
