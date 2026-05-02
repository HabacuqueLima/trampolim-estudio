import consoleImg from "@/assets/console.jpg";
import liveRoomImg from "@/assets/live-room.jpg";

const Space = () => {
  return (
    <section id="espaco" className="relative py-24 md:py-36 bg-ink text-paper overflow-hidden">
      <div className="absolute inset-0 grain opacity-50" />
      <div className="relative max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-10 mb-16">
          <div className="lg:col-span-5">
            <p className="text-xs uppercase tracking-[0.3em] text-amber mb-6">
              § O espaço
            </p>
            <h2 className="font-display text-5xl md:text-7xl leading-[0.95] text-balance">
              Imponente, <br />
              <span className="italic text-amber">acolhedor</span>.
            </h2>
          </div>
          <div className="lg:col-span-6 lg:col-start-7 self-end">
            <p className="text-paper/75 text-lg leading-relaxed">
              No coração do Bixiga, ocupamos um espaço amplo pensado para a escuta —
              salas tratadas acusticamente, outboard analógico selecionado,
              piano Rhodes, órgão Hammond com Leslie, sintetizadores analógicos,
              baterias vintage e amps valvulados à disposição.
              Tudo cabe. Inclusive o tempo.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-5 gap-4">
          <figure className="md:col-span-3 relative aspect-[16/10] overflow-hidden">
            <img
              src={liveRoomImg}
              alt="Live room do Trampolim com instrumentos vintage e luz natural"
              loading="lazy"
              width={1920}
              height={1200}
              className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
            />
            <figcaption className="absolute bottom-4 left-4 text-[10px] uppercase tracking-[0.25em] text-paper/80 bg-ink/60 backdrop-blur px-3 py-1.5">
              Live Room — Sala A
            </figcaption>
          </figure>
          <figure className="md:col-span-2 relative aspect-[16/10] overflow-hidden">
            <img
              src={consoleImg}
              alt="Detalhe do outboard analógico do Trampolim"
              loading="lazy"
              width={1600}
              height={1000}
              className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
            />
            <figcaption className="absolute bottom-4 left-4 text-[10px] uppercase tracking-[0.25em] text-paper/80 bg-ink/60 backdrop-blur px-3 py-1.5">
              Outboard analógico
            </figcaption>
          </figure>
        </div>

        <div className="mt-16 grid md:grid-cols-4 gap-8 pt-10 border-t border-paper/15">
          {[
            { t: "Outboard analógico", d: "Pré-amps, compressores e EQs vintage e modernos." },
            { t: "Microfones", d: "Acervo amplo: Neumann, Telefunken, AKG, Coles, RCA, Shure." },
            { t: "Teclados vintage", d: "Rhodes MK1, Hammond com Leslie e sintetizadores analógicos." },
            { t: "Live Room", d: "Baterias vintage, amps valvulados e instrumentos disponíveis." },
          ].map((i) => (
            <div key={i.t}>
              <h4 className="font-display text-xl text-amber mb-2">{i.t}</h4>
              <p className="text-paper/70 text-sm leading-relaxed">{i.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Space;
