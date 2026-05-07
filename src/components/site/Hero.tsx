import heroImg from "@/assets/hero-studio.jpg";

const Hero = () => {
  return (
    <section id="top" className="relative min-h-screen w-full overflow-hidden bg-ink">
      <img
        src={heroImg}
        alt="Sala de controle do Trampolim Estúdio com console analógico iluminado"
        width={1920}
        height={1080}
        className="absolute inset-0 w-full h-full object-cover opacity-70"
      />
      <div className="absolute inset-0 ink-overlay" />
      <div className="absolute inset-0 grain" />

      {/* top eyebrow */}
      <div className="absolute top-24 left-0 right-0 z-10">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 flex items-center justify-between text-paper/70">
          <span className="text-[10px] uppercase tracking-[0.3em]">Bixiga · São Paulo</span>
          <span className="text-[10px] uppercase tracking-[0.3em]">Desde 2015 · Vol. X</span>
        </div>
      </div>

      <div className="relative z-10 min-h-screen flex flex-col justify-end pb-20 lg:pb-28">
        <div className="max-w-7xl mx-auto w-full px-6 lg:px-10">
          <div className="max-w-5xl animate-fade-up">
            <p className="font-display italic text-amber text-lg md:text-xl mb-6">
              Um estúdio feito de ouvidos atentos.
            </p>
            <h1 className="font-display text-paper text-[14vw] md:text-[10vw] lg:text-[9rem] leading-[0.85] font-medium tracking-[-0.04em] text-balance">
              Trampolim
              <span className="block italic font-normal text-paper/80">Estúdio</span>
            </h1>
            <div className="mt-10 grid md:grid-cols-3 gap-8 max-w-4xl">
              <p className="text-paper/80 text-base md:text-lg leading-relaxed md:col-span-2">
                Mais de uma década produzindo, gravando e mixando música, podcasts e
                audiolivros no coração do Bixiga. Equipamentos analógicos selecionados, espaçoso, confortável e
                um atendimento dedicado e pessoal.
              </p>
              <div className="flex md:justify-end items-end gap-3">
                <a
                  href="#portfolio"
                  className="text-xs uppercase tracking-[0.2em] px-5 py-3 bg-paper text-ink hover:bg-amber transition-colors"
                >
                  Ver portfólio
                </a>
                <a
                  href="#contato"
                  className="text-xs uppercase tracking-[0.2em] px-5 py-3 border border-paper/40 text-paper hover:border-paper transition-colors"
                >
                  Contato
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* bottom marquee */}
      <div className="absolute bottom-0 left-0 right-0 border-t border-paper/15 bg-ink/60 backdrop-blur-sm py-3 overflow-hidden">
        <div className="marquee whitespace-nowrap flex gap-12 text-paper/60 font-display italic text-sm">
          {Array.from({ length: 2 }).map((_, i) => (
            <div key={i} className="flex gap-12 shrink-0">
              <span>Música</span><span>·</span>
              <span>Mixagem</span><span>·</span>
              <span>Masterização</span><span>·</span>
              <span>Audiolivros</span><span>·</span>
              <span>Podcasts</span><span>·</span>
              <span>Vídeos em estúdio</span><span>·</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
