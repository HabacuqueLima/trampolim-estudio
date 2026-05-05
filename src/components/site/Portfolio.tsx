import { useState } from "react";
import {
  music,
  podcasts,
  videos,
  audiobooksProduced,
  audiobooksRecorded,
  type Project,
  type SpotifyProject,
  type VideoProject,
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

const SpotifyCard = ({ p }: { p: SpotifyProject }) => {
  const [loaded, setLoaded] = useState(false);
  const src = `https://open.spotify.com/embed/${p.spotify.kind}/${p.spotify.id}?utm_source=trampolim`;
  return (
    <article className="group">
      <div className="relative overflow-hidden bg-muted rounded-sm h-[352px]">
        {loaded ? (
          <iframe
            src={src}
            title={p.title}
            loading="lazy"
            allow="encrypted-media; clipboard-write; picture-in-picture"
            className="absolute inset-0 w-full h-full border-0"
            style={{ colorScheme: "normal" }}
          />
        ) : (
          <button
            type="button"
            onClick={() => setLoaded(true)}
            aria-label={`Tocar ${p.title} no Spotify`}
            className="absolute inset-0 w-full h-full flex flex-col items-center justify-center gap-3 bg-ink text-paper hover:bg-ink/90 transition-colors"
          >
            <svg viewBox="0 0 24 24" className="w-12 h-12" fill="currentColor" aria-hidden>
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.59 14.41c-.2.32-.61.42-.93.22-2.55-1.56-5.76-1.91-9.54-1.05-.36.08-.72-.14-.81-.5-.08-.36.14-.72.5-.81 4.13-.94 7.69-.53 10.55 1.21.32.2.42.61.23.93zm1.22-2.72c-.25.4-.77.52-1.17.27-2.92-1.79-7.37-2.31-10.82-1.26-.45.13-.92-.12-1.05-.56-.13-.45.12-.92.56-1.05 3.95-1.2 8.85-.62 12.21 1.44.4.25.52.77.27 1.16zm.11-2.83c-3.5-2.08-9.28-2.27-12.62-1.26-.54.16-1.11-.14-1.27-.68-.16-.54.14-1.11.68-1.27 3.84-1.16 10.22-.94 14.25 1.46.49.29.65.92.36 1.41-.29.49-.92.65-1.4.34z"/>
            </svg>
            <span className="text-xs uppercase tracking-[0.2em]">Tocar</span>
          </button>
        )}
      </div>
      <h4 className="mt-4 font-display text-xl leading-tight">{p.title}</h4>
    </article>
  );
};

const VideoCard = ({ p }: { p: VideoProject }) => {
  const thumb =
    p.youtube.kind === "video"
      ? `https://img.youtube.com/vi/${p.youtube.id}/hqdefault.jpg`
      : `https://img.youtube.com/vi/${"FXLETPSabtE"}/hqdefault.jpg`; // fallback for playlists
  return (
    <a
      href={p.url}
      target="_blank"
      rel="noreferrer"
      className="group block"
    >
      <div className="relative overflow-hidden bg-ink aspect-video rounded-sm">
        <img
          src={thumb}
          alt={`Thumbnail — ${p.title}`}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-ink/30 group-hover:bg-ink/10 transition-colors" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-14 h-14 rounded-full bg-paper/95 text-ink flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
            <svg viewBox="0 0 24 24" className="w-6 h-6 ml-0.5" fill="currentColor" aria-hidden>
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
        </div>
        {p.youtube.kind === "playlist" && (
          <span className="absolute top-3 right-3 text-[10px] uppercase tracking-[0.2em] px-2 py-1 bg-ink/80 text-paper">
            Playlist
          </span>
        )}
      </div>
      <h4 className="mt-3 font-display text-xl leading-tight group-hover:text-accent transition-colors">
        {p.title}
      </h4>
    </a>
  );
};

const AudiobookCard = ({ p }: { p: Project }) => {
  const [author, publisher] = (p.meta || "").split("·").map((s) => s.trim());
  return (
    <article className="group">
      <div className="relative aspect-[2/3] overflow-hidden bg-ink rounded-sm shadow-md">
        {p.cover ? (
          <img
            src={p.cover}
            alt={`Capa — ${p.title}`}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
          />
        ) : (
          <div
            className="absolute inset-0 flex flex-col justify-between p-5"
            style={{
              background: `linear-gradient(155deg, hsl(var(--ink)) 0%, hsl(var(--accent) / 0.55) 100%)`,
            }}
          >
            <div className="grain absolute inset-0 opacity-40" />
            <span className="relative text-[10px] uppercase tracking-[0.3em] text-paper/70">
              Audiolivro
            </span>
            <div className="relative">
              <h4 className="font-display text-2xl text-paper leading-tight text-balance">
                {p.title}
              </h4>
              {author && (
                <p className="mt-2 font-display italic text-sm text-paper/80">{author}</p>
              )}
            </div>
            <span className="relative text-[10px] uppercase tracking-[0.25em] text-paper/60">
              Trampolim · Estúdio
            </span>
          </div>
        )}
      </div>
      <h4 className="mt-3 font-display text-lg leading-tight">{p.title}</h4>
      {p.meta && (
        <p className="mt-1 text-xs text-muted-foreground">{p.meta}</p>
      )}
    </article>
  );
};

const AudiobookSection = ({ title, items }: { title: string; items: Project[] }) => (
  <div>
    <h3 className="text-xs uppercase tracking-[0.3em] text-accent mb-6">{title}</h3>
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-10">
      {items.map((p, i) => (
        <AudiobookCard key={p.title + i} p={p} />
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
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
              {music.map((p) => <SpotifyCard key={p.title} p={p} />)}
            </div>
          )}
          {active === "podcasts" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
              {podcasts.map((p) => <SpotifyCard key={p.title} p={p} />)}
            </div>
          )}
          {active === "videos" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10">
              {videos.map((p) => <VideoCard key={p.title} p={p} />)}
            </div>
          )}
          {active === "audiolivros" && (
            <div className="space-y-12">
              <AudiobookSection title="Produzidos pelo Trampolim — gravação, edição, revisão e masterização" items={audiobooksProduced} />
              <AudiobookSection title="Gravados no Trampolim" items={audiobooksRecorded} />
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
