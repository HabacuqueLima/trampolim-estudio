import { Instagram } from "lucide-react";
import ig1 from "@/assets/ig/ig-1.jpg";
import ig2 from "@/assets/ig/ig-2.jpg";
import ig3 from "@/assets/ig/ig-3.jpg";
import ig4 from "@/assets/ig/ig-4.jpg";
import ig5 from "@/assets/ig/ig-5.jpg";
import ig6 from "@/assets/ig/ig-6.jpg";

const posts = [
  { src: ig1, caption: "Sessão vocal · Telefunken U47" },
  { src: ig6, caption: "Bastidores · sala de controle" },
  { src: ig3, caption: "Violão clássico em captação" },
  { src: ig4, caption: "Voz · entrega total" },
  { src: ig5, caption: "Captação com fita e válvula" },
  { src: ig2, caption: "Estúdio de vídeo · chroma key" },
];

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
              href="https://instagram.com/trampolim_estudio"
              target="_blank"
              rel="noreferrer"
              className="group relative aspect-square overflow-hidden bg-muted"
            >
              <img
                src={p.src}
                alt={p.caption}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 grain opacity-30 mix-blend-multiply" />
              <div className="absolute inset-0 flex flex-col justify-end p-4 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                <p className="text-paper text-xs font-display italic leading-tight">
                  {p.caption}
                </p>
              </div>
              <Instagram className="absolute top-3 right-3 w-4 h-4 text-paper/90 drop-shadow" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Social;
