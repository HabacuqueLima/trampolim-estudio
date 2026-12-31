import { useEffect, useState } from "react";

const links = [
  { id: "sobre", label: "Sobre" },
  { id: "servicos", label: "Serviços" },
  { id: "espaco", label: "Espaço" },
  { id: "portfolio", label: "Portfólio" },
  { id: "artistas", label: "Artistas" },
  { id: "instagram", label: "Instagram" },
  { id: "contato", label: "Contato" },
];

const Nav = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-background/85 backdrop-blur-md border-b border-border/60"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 h-16 flex items-center justify-between gap-6">
        <a href="#top" className={`flex items-baseline gap-2 group shrink-0 transition-colors ${scrolled ? "text-foreground" : "text-paper"}`}>
          <span className="font-display text-xl font-semibold tracking-tight">
            Trampolim
          </span>
          <span className={`font-display italic text-sm transition-colors ${scrolled ? "text-muted-foreground" : "text-paper/75"}`}>
            estúdio
          </span>
        </a>
        <nav className="hidden lg:flex items-center gap-4 xl:gap-7">
          {links.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              className={`text-xs uppercase whitespace-nowrap tracking-[0.1em] xl:tracking-[0.18em] transition-colors ${
                scrolled ? "text-foreground/70 hover:text-accent" : "text-paper/85 hover:text-amber"
              }`}
            >
              {l.label}
            </a>
          ))}
        </nav>
        <a
          href="#contato"
          className={`hidden md:inline-flex shrink-0 whitespace-nowrap text-xs uppercase tracking-[0.1em] xl:tracking-[0.18em] px-4 py-2 border transition-all ${
            scrolled
              ? "border-foreground/30 hover:bg-foreground hover:text-background"
              : "border-paper/50 text-paper hover:bg-paper hover:text-ink"
          }`}
        >
          Agendar sessão
        </a>
      </div>
    </header>
  );
};

export default Nav;
