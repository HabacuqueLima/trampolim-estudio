import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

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
  const [open, setOpen] = useState(false);
  const solid = scrolled || open;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onDesktop = () => desktop.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onDesktop);
    return () => {
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onDesktop);
    };
  }, [open]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        open
          ? "bg-background border-b border-border/60"
          : scrolled
          ? "bg-background/85 backdrop-blur-md border-b border-border/60"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 h-16 flex items-center justify-between gap-6">
        <a href="#top" onClick={() => setOpen(false)} className={`flex items-baseline gap-2 group shrink-0 transition-colors ${solid ? "text-foreground" : "text-paper"}`}>
          <span className="font-display text-xl font-semibold tracking-tight">
            Trampolim
          </span>
          <span className={`font-display italic text-sm transition-colors ${solid ? "text-muted-foreground" : "text-paper/75"}`}>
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
          className={`hidden lg:inline-flex shrink-0 whitespace-nowrap text-xs uppercase tracking-[0.1em] xl:tracking-[0.18em] px-4 py-2 border transition-all ${
            scrolled
              ? "border-foreground/30 hover:bg-foreground hover:text-background"
              : "border-paper/50 text-paper hover:bg-paper hover:text-ink"
          }`}
        >
          Agendar sessão
        </a>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="menu-celular"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          className={`lg:hidden -mr-2.5 h-11 w-11 inline-flex items-center justify-center transition-colors ${
            solid ? "text-foreground" : "text-paper"
          }`}
        >
          {open ? <X className="h-6 w-6" aria-hidden /> : <Menu className="h-6 w-6" aria-hidden />}
        </button>
      </div>
      {open && (
        <nav
          id="menu-celular"
          aria-label="Menu principal"
          className="lg:hidden bg-background border-t border-border/60 px-6 pt-2 pb-6 max-h-[calc(100dvh-4rem)] overflow-y-auto"
        >
          {links.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              onClick={() => setOpen(false)}
              className="block py-3 font-display text-2xl text-foreground border-b border-border/60 hover:text-accent transition-colors"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contato"
            onClick={() => setOpen(false)}
            className="mt-6 block text-center text-xs uppercase tracking-[0.18em] px-4 py-4 bg-foreground text-background"
          >
            Agendar sessão
          </a>
        </nav>
      )}
    </header>
  );
};

export default Nav;
