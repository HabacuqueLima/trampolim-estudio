const Contact = () => {
  return (
    <section id="contato" className="relative py-24 md:py-36 bg-ink text-paper overflow-hidden">
      <div className="absolute inset-0 grain opacity-40" />
      <div className="relative max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7">
            <p className="text-xs uppercase tracking-[0.3em] text-amber mb-6">
              § Vamos gravar
            </p>
            <h2 className="font-display text-6xl md:text-8xl leading-[0.9] text-balance mb-10">
              Conte sobre <br />
              <span className="italic text-amber">o seu projeto</span>.
            </h2>
            <p className="text-paper/75 text-lg max-w-xl leading-relaxed mb-10">
              Música, podcast, audiolivro ou um vídeo em estúdio — escreva pra gente.
              Respondemos com calma, com proposta clara e com tempo pra ouvir o que
              você quer fazer.
            </p>
            <div className="space-y-5">
              <a
                href="mailto:trampolimestudio@gmail.com"
                className="block font-display text-2xl md:text-3xl text-paper border-b border-paper/30 hover:text-amber hover:border-amber transition-colors pb-1 w-fit"
              >
                trampolimestudio@gmail.com →
              </a>
              <a
                href="https://wa.me/5511996275848"
                target="_blank"
                rel="noreferrer"
                className="block font-display text-2xl md:text-3xl text-paper border-b border-paper/30 hover:text-amber hover:border-amber transition-colors pb-1 w-fit"
              >
                WhatsApp · +55 11 99627-5848 →
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 lg:border-l lg:border-paper/15 lg:pl-12 space-y-10 self-end">
            <div>
              <p className="text-[10px] uppercase tracking-[0.3em] text-paper/50 mb-3">
                Endereço
              </p>
              <p className="font-display text-xl leading-snug">
                Bixiga, São Paulo — SP <br />
                <span className="italic text-paper/70">Visitas com agendamento prévio</span>
              </p>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.3em] text-paper/50 mb-3">
                Atendimento
              </p>
              <p className="font-display text-xl leading-snug">
                Todos os dias <br />
                <span className="italic text-paper/70">de segunda a segunda, conforme agenda</span>
              </p>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.3em] text-paper/50 mb-3">
                Acompanhe
              </p>
              <div className="flex flex-wrap gap-x-5 gap-y-2 font-display text-lg">
                <a href="https://instagram.com/trampolim_estudio" target="_blank" rel="noreferrer" className="hover:text-amber transition-colors">Instagram ↗</a>
                <a href="https://www.youtube.com/@trampolimestudio4301" target="_blank" rel="noreferrer" className="hover:text-amber transition-colors">YouTube ↗</a>
              </div>
            </div>
          </div>
        </div>

        <footer className="mt-24 pt-8 border-t border-paper/15 flex flex-wrap gap-4 items-center justify-between text-xs uppercase tracking-[0.2em] text-paper/50">
          <span>© {new Date().getFullYear()} Trampolim Estúdio</span>
          <span className="font-display italic normal-case tracking-normal text-sm">
            Boutique recording · Bixiga, SP · Desde 2015
          </span>
        </footer>
      </div>
    </section>
  );
};

export default Contact;
