import Nav from "@/components/site/Nav";
import Hero from "@/components/site/Hero";
import About from "@/components/site/About";
import Services from "@/components/site/Services";
import Space from "@/components/site/Space";
import Portfolio from "@/components/site/Portfolio";
import Artists from "@/components/site/Artists";
import Social from "@/components/site/Social";
import Contact from "@/components/site/Contact";
import { useEffect } from "react";

const Index = () => {
  useEffect(() => {
    document.title = "Trampolim Estúdio — Estúdio de gravação boutique no Bixiga, SP";
    const desc = "Estúdio boutique de gravação, mixagem e masterização no Bixiga (SP). Música, podcasts e audiolivros há mais de 10 anos.";
    let m = document.querySelector('meta[name="description"]');
    if (!m) {
      m = document.createElement("meta");
      m.setAttribute("name", "description");
      document.head.appendChild(m);
    }
    m.setAttribute("content", desc);
  }, []);

  return (
    <main className="min-h-screen bg-background text-foreground">
      <Nav />
      <Hero />
      <About />
      <Services />
      <Space />
      <Portfolio />
      <Artists />
      <Social />
      <Contact />
    </main>
  );
};

export default Index;
