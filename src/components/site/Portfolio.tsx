import { useState } from "react";
import {
  music,
  podcasts,
  videos,
  audiobooksProduced,
  audiobooksRecorded,
  type Project,
} from "@/data/projects";

type TabKey = "musica" | "podcasts" | "videos" | "audiolivros";

const tabs: { key: TabKey; label: string; count: number }[] = [
  { key: "musica", label: "Música", count: music.length },
  { key: "podcasts", label: "Podcasts", count: podcasts.length },
  { key: "videos", label: "Vídeos", count: videos.length },
  {
    key: "audiolivros",
    label: "Audiolivros",
    count: audiobooksProduced.length + audiobooksRecorded.length,
  },
];

const ProjectRow = ({ p, i }: { p: Project; i: number }) => {
  const isLink = p.url && p.url !== "#";
  const Comp: any = isLink ? "a" : "div";
  return (
    <Comp
      {...(isLink ? { href: p.url, target: "_blank", rel: "noreferrer" } : {})}
      className={`group grid grid-cols-12 items-baseline gap-4 py-5 border-b border-border ${
        isLink ? "cursor-pointer hover:bg-background/60" : ""
      } transition-colors`}
    >
      <span className="col-span-1 font-display italic text-sm text-muted-foreground">
        {String(i + 1).padStart(2, "0")}
      </span>
      <span className="col-span-8 md:col-span-7 font-display text-2xl md:text-3xl group-hover:text-accent transition-colors">
        {p.title}
      </span>
      <span className="col-span-3 md:col-span-3 text-xs md:text-sm text-muted-foreground hidden md:block">
        {p.meta || ""}
      </span>
      <span className="col-span-3 md:col-span-1 text-right text-xs uppercase tracking-[0.2em] text-muted-foreground group-hover:text-accent transition-colors">
        {isLink ? "Ouvir →" : "—"}
      </span>
    </Comp>
  );
};

const Section = ({ title, items }: { title: string; items: Project[] }) => (
  <div>
    <h3 className="text-xs uppercase tracking-[0.3em] text-accent mb-2">{title}</h3>
    <div>
      {items.map((p, i) => (
        <ProjectRow key={p.title + i} p={p} i={i} />
      ))}
    </div>
  </div>
);

const Portfolio = () => {
  const [active, setActive] = useState<TabKey>("musica");

  return (
    <section id="portfolio" className="py-24 md:py-36 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-accent mb-6">
              § Portfólio
            </p>
            <h2 className="font-display text-5xl md:text-7xl leading-none">
              Catálogo <span className="italic">selecionado</span>.
            </h2>
          </div>
          <p className="max-w-sm text-foreground/70">
            Uma seleção dos projetos passados pelo Trampolim ao longo dos últimos
            dez anos.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-1 border-b border-border mb-10">
          {tabs.map((t) => (
            <button
              key={t.key}
              onClick={() => setActive(t.key)}
              className={`px-5 py-3 -mb-px text-xs uppercase tracking-[0.2em] border-b-2 transition-all ${
                active === t.key
                  ? "border-accent text-accent"
                  : "border-transparent text-foreground/50 hover:text-foreground"
              }`}
            >
              {t.label} <span className="ml-2 font-display italic normal-case">— {t.count}</span>
            </button>
          ))}
        </div>

        <div className="animate-fade-up" key={active}>
          {active === "musica" && (
            <div>
              {music.map((p, i) => <ProjectRow key={p.title} p={p} i={i} />)}
            </div>
          )}
          {active === "podcasts" && (
            <div>
              {podcasts.map((p, i) => <ProjectRow key={p.title} p={p} i={i} />)}
            </div>
          )}
          {active === "videos" && (
            <div>
              {videos.map((p, i) => <ProjectRow key={p.title} p={p} i={i} />)}
            </div>
          )}
          {active === "audiolivros" && (
            <div className="space-y-12">
              <Section title="Produzidos pelo Trampolim — gravação, edição, revisão e masterização" items={audiobooksProduced} />
              <Section title="Gravados no Trampolim" items={audiobooksRecorded} />
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
