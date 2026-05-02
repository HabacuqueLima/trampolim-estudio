import micImg from "@/assets/microphone.jpg";

const About = () => {
  return (
    <section id="sobre" className="relative py-24 md:py-36 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 grid lg:grid-cols-12 gap-12 lg:gap-16">
        <div className="lg:col-span-5 lg:sticky lg:top-28 self-start">
          <div className="relative aspect-[3/4] overflow-hidden bg-muted">
            <img
              src={micImg}
              alt="Microfone Neumann em sala de gravação do Trampolim"
              loading="lazy"
              width={1080}
              height={1440}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 grain" />
          </div>
          <p className="mt-4 text-xs uppercase tracking-[0.25em] text-muted-foreground">
            Fig. 01 — Sala A · Cabine de captação
          </p>
        </div>

        <div className="lg:col-span-7">
          <p className="text-xs uppercase tracking-[0.3em] text-accent mb-6">
            § Sobre o estúdio
          </p>
          <h2 className="font-display text-5xl md:text-7xl leading-[0.95] mb-8 text-balance">
            Quase artesanal.
            <span className="italic font-normal text-muted-foreground"> Sempre boutique.</span>
          </h2>
          <div className="space-y-6 text-lg leading-relaxed text-foreground/80 max-w-2xl">
            <p>
              O Trampolim começou suas atividades em <strong className="text-foreground">2015</strong>,
              no bairro do <strong className="text-foreground">Bixiga</strong>, em São Paulo —
              fundado por três amigos compositores, músicos e produtores musicais.
            </p>
            <p>
              Nosso diferencial está no espaço amplo, no acervo de equipamentos
              <em> principalmente analógicos</em>, e em um modo de atuação calmo,
              atento, com respeito profundo à experiência de cada cliente.
            </p>
            <p className="font-display italic text-2xl md:text-3xl text-accent leading-snug pt-4 border-t border-border">
              "Hoje o Trampolim está entre os estúdios mais elogiados de
              São Paulo — e seguimos tratando cada sessão como única."
            </p>
          </div>

          <div className="grid grid-cols-3 gap-6 mt-14 pt-10 border-t border-border">
            {[
              { n: "10+", l: "anos de atuação" },
              { n: "500+", l: "projetos gravados" },
              { n: "∞", l: "horas de escuta" },
            ].map((s) => (
              <div key={s.l}>
                <div className="font-display text-5xl md:text-6xl text-accent">{s.n}</div>
                <div className="mt-2 text-xs uppercase tracking-[0.2em] text-muted-foreground">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
