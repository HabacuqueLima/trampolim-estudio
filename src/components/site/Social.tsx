import { Instagram } from "lucide-react";

// Placeholders visuais — quando o usuário enviar prints reais do feed,
// basta trocar os src e os href de cada item.
const posts = Array.from({ length: 6 }).map((_, i) => ({
  href: "https://instagram.com/trampolim_estudio",
  caption: [
    "Sessão de gravação · Sala A",
    "Detalhe do Hammond + Leslie",
    "Bateria Ludwig Vistalite",
    "Mixagem em curso",
    "Convidados na audição",
    "Captação ao vivo",
  ][i],
}));

const Social = () => {
  return (
    <section id="instagram" className="relative py-24 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-accent mb-6">
              § No dia a dia
            </p>
            <h2 className="font-display text-5xl md:text-7xl leading-none">
              <span className="italic">@trampolim_estudio</span>
            </h2>
          </div>
          <a
            href="https://instagram.com/trampolim_estudio"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] px-5 py-3 border border-foreground/30 hover:bg-foreground hover:text-background transition-all self-start md:self-end"
          >
            <Instagram className="w-4 h-4" />
            Seguir no Instagram
          </a>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2 md:gap-3">
          {posts.map((p, i) => (
            <a
              key={i}
              href={p.href}
              target="_blank"
              rel="noreferrer"
              className="group relative aspect-square overflow-hidden bg-muted"
            >
              {/* gradiente decorativo enquanto não há foto real */}
              <div
                className="absolute inset-0 transition-transform duration-700 group-hover:scale-105"
                style={{
                  background: `linear-gradient(${135 + i * 30}deg, hsl(var(--accent) / 0.85), hsl(var(--ink) / 0.95))`,
                }}
              />
              <div className="absolute inset-0 grain opacity-50" />
              <div className="absolute inset-0 flex flex-col justify-end p-4 bg-gradient-to-t from-ink/80 via-ink/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                <p className="text-paper text-xs font-display italic leading-tight">
                  {p.caption}
                </p>
              </div>
              <Instagram className="absolute top-3 right-3 w-4 h-4 text-paper/70" />
            </a>
          ))}
        </div>

        <p className="mt-6 text-xs text-muted-foreground italic">
          * Em breve substituiremos esses cards por posts reais do feed.
        </p>
      </div>
    </section>
  );
};

export default Social;
