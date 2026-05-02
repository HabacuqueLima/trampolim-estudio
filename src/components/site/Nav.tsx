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
      <div className="max-w-7xl mx-auto px-6 lg:px-10 h-16 flex items-center justify-between">
        <a href="#top" className="flex items-baseline gap-2 group">
          <span className="font-display text-xl font-semibold tracking-tight">
            Trampolim
          </span>
          <span className="font-display italic text-sm text-muted-foreground">
            estúdio
          </span>
        </a>
        <nav className="hidden md:flex items-center gap-7">
          {links.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              className="text-xs uppercase tracking-[0.18em] text-foreground/70 hover:text-accent transition-colors"
            >
              {l.label}
            </a>
          ))}
        </nav>
        <a
          href="#contato"
          className="hidden md:inline-flex text-xs uppercase tracking-[0.18em] px-4 py-2 border border-foreground/30 hover:bg-foreground hover:text-background transition-all"
        >
          Agendar sessão
        </a>
      </div>
    </header>
  );
};

export default Nav;
