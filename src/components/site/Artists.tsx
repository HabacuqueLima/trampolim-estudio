import { featuredArtists, partners } from "@/data/projects";

const Artists = () => {
  const repeated = [...featuredArtists, ...featuredArtists];
  return (
    <section id="artistas" className="py-24 md:py-32 bg-secondary border-y border-border overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 mb-12">
        <p className="text-xs uppercase tracking-[0.3em] text-accent mb-6">
          § Já passaram por aqui
        </p>
        <h2 className="font-display text-4xl md:text-6xl leading-none max-w-3xl">
          Artistas, autores <span className="italic">e produtoras</span>.
        </h2>
      </div>

      <div className="overflow-hidden mb-10">
        <div className="marquee flex gap-12 whitespace-nowrap font-display text-3xl md:text-5xl">
          {repeated.map((a, i) => (
            <span key={i} className="flex items-center gap-12 shrink-0">
              <span className="text-foreground/85">{a}</span>
              <span className="text-accent">✦</span>
            </span>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-10 pt-8 border-t border-border">
        <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-6">
          Produtoras & editoras parceiras
        </p>
        <div className="flex flex-wrap gap-x-8 gap-y-3">
          {partners.map((p) => (
            <span key={p} className="font-display italic text-xl md:text-2xl text-foreground/70">
              {p}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Artists;
