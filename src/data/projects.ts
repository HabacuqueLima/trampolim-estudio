export type Project = {
  title: string;
  meta?: string;
  url: string;
  cover?: string;
};

// Spotify-embed-friendly: { kind: "album" | "show" | "track", id }
export type SpotifyProject = Project & {
  spotify: { kind: "album" | "show" | "track"; id: string };
};

// YouTube videos: support single id or playlist id
export type VideoProject = Project & {
  youtube: { kind: "video" | "playlist"; id: string };
};

export const music: SpotifyProject[] = [
  { title: "Johnny Hooker", url: "https://open.spotify.com/album/1rJL1rrZXgOFUMNHfjvJFA", spotify: { kind: "album", id: "1rJL1rrZXgOFUMNHfjvJFA" } },
  { title: "Mombojó", url: "https://open.spotify.com/album/5JEZpxHrCy37EfkPWyrzLC", spotify: { kind: "album", id: "5JEZpxHrCy37EfkPWyrzLC" } },
  { title: "Buhr", url: "https://open.spotify.com/album/5Ok5M6lRCi0g7rSOZG6vUb", spotify: { kind: "album", id: "5Ok5M6lRCi0g7rSOZG6vUb" } },
  { title: "Melifona", url: "https://open.spotify.com/album/1I9qdzbMBE4HO0OTGpYsGH", spotify: { kind: "album", id: "1I9qdzbMBE4HO0OTGpYsGH" } },
  { title: "Donatinho e João Donato", url: "https://open.spotify.com/album/7kv0i8Pm0n2Gz9b7iHj0Ha", spotify: { kind: "album", id: "7kv0i8Pm0n2Gz9b7iHj0Ha" } },
  { title: "Pullovers", url: "https://open.spotify.com/album/1XJbc89tBs1mAfESq48REb", spotify: { kind: "album", id: "1XJbc89tBs1mAfESq48REb" } },
  { title: "Xenia França", url: "https://open.spotify.com/album/3L3DGKP1AqPoa4SY9NPQl6", spotify: { kind: "album", id: "3L3DGKP1AqPoa4SY9NPQl6" } },
  { title: "Moises Navarro", url: "https://open.spotify.com/album/4oKzaMZTRRqgGi4cTzYwsU", spotify: { kind: "album", id: "4oKzaMZTRRqgGi4cTzYwsU" } },
  { title: "Lulina e Hurso", url: "https://open.spotify.com/album/3juQ9MI4gTdcHDwdEVSzLL", spotify: { kind: "album", id: "3juQ9MI4gTdcHDwdEVSzLL" } },
  { title: "Teto Preto", url: "https://open.spotify.com/album/336LTPbWayan00g27crOA6", spotify: { kind: "album", id: "336LTPbWayan00g27crOA6" } },
  { title: "Samuel de Saboia", url: "https://open.spotify.com/album/02Jy95nL8dPZ8TMzcaQ73D", spotify: { kind: "album", id: "02Jy95nL8dPZ8TMzcaQ73D" } },
  { title: "Ayrton Montarroyos", url: "https://open.spotify.com/album/2XwOgIZXrxI4KRvitxRYZV", spotify: { kind: "album", id: "2XwOgIZXrxI4KRvitxRYZV" } },
  { title: "Tiê e João Gomes", url: "https://open.spotify.com/track/0QWRjLemhoNnm9cuHAIK9O", spotify: { kind: "track", id: "0QWRjLemhoNnm9cuHAIK9O" } },
  { title: "Mateus Carrilho", url: "https://open.spotify.com/album/3y87FyrCQFZAY3onVwKyxZ", spotify: { kind: "album", id: "3y87FyrCQFZAY3onVwKyxZ" } },
];

export const podcasts: SpotifyProject[] = [
  { title: "Pico dos Marins", url: "https://open.spotify.com/show/0KP3Y2OuUnTiwgXyjWy239", spotify: { kind: "show", id: "0KP3Y2OuUnTiwgXyjWy239" } },
  { title: "Copan", url: "https://open.spotify.com/show/4Cf45vCid7BKOQgaM7aQA5", spotify: { kind: "show", id: "4Cf45vCid7BKOQgaM7aQA5" } },
  { title: "Pensar o Presente", url: "https://open.spotify.com/show/5ohf3TNjilvC5efVo5j1P8", spotify: { kind: "show", id: "5ohf3TNjilvC5efVo5j1P8" } },
  { title: "Alexandre", url: "https://open.spotify.com/show/6bzmdanO6TCXgHvxuWqXnb", spotify: { kind: "show", id: "6bzmdanO6TCXgHvxuWqXnb" } },
  { title: "Escute as mais velhas", url: "https://open.spotify.com/show/11ZRIwZu4SwghHg3Qadyck", spotify: { kind: "show", id: "11ZRIwZu4SwghHg3Qadyck" } },
  { title: "Vera Iaconelli", url: "https://open.spotify.com/show/1PYezXaRF4ktNQpUEGnZBo", spotify: { kind: "show", id: "1PYezXaRF4ktNQpUEGnZBo" } },
  { title: "Rita Lee", url: "https://open.spotify.com/show/5AzkxpQZNjw17GA1GXt0Zz", spotify: { kind: "show", id: "5AzkxpQZNjw17GA1GXt0Zz" } },
  { title: "Morto Pela Causa", url: "https://open.spotify.com/show/1bR14zhTqlKXsY6JkzoDDd", spotify: { kind: "show", id: "1bR14zhTqlKXsY6JkzoDDd" } },
  { title: "Foro de Teresina", url: "https://open.spotify.com/show/04bTe3UuVaZVDKV9ORFN4Y", spotify: { kind: "show", id: "04bTe3UuVaZVDKV9ORFN4Y" } },
  { title: "Prato Cheio", url: "https://open.spotify.com/show/44Ubq2POFmm15Ld67pIbgV", spotify: { kind: "show", id: "44Ubq2POFmm15Ld67pIbgV" } },
];

export const videos: VideoProject[] = [
  { title: "Fufu Live Sessions", url: "https://youtu.be/FXLETPSabtE", youtube: { kind: "video", id: "FXLETPSabtE" } },
  { title: "Voyou", url: "https://youtu.be/K_hSKY_nluc", youtube: { kind: "video", id: "K_hSKY_nluc" } },
  { title: "Patterns by Sound Dept", url: "https://www.youtube.com/watch?v=LBSaMVKaquE", youtube: { kind: "video", id: "LBSaMVKaquE" } },
  { title: "Hurricanes", url: "https://www.youtube.com/watch?v=UZtfMUzmkuc", youtube: { kind: "video", id: "UZtfMUzmkuc" } },
  { title: "Malka Julieta", url: "https://youtu.be/h3sa1oI3rDA", youtube: { kind: "video", id: "h3sa1oI3rDA" } },
  { title: "Yuri Queiroga", url: "https://www.youtube.com/watch?v=7cHTNRNx-cI", youtube: { kind: "video", id: "7cHTNRNx-cI" } },
  { title: "Lulina — Cultura Livre", url: "https://www.youtube.com/watch?v=stlBBwIToi8", youtube: { kind: "video", id: "stlBBwIToi8" } },
  { title: "Felipe S — Cultura Livre", url: "https://www.youtube.com/watch?v=enCxp0WMJPM", youtube: { kind: "video", id: "enCxp0WMJPM" } },
  { title: "Luedji Luna", url: "https://www.youtube.com/watch?v=JASg7gGZNZU", youtube: { kind: "video", id: "JASg7gGZNZU" } },
  { title: "Yannick Delass", url: "https://www.youtube.com/watch?v=yygOR3yphzw", youtube: { kind: "video", id: "yygOR3yphzw" } },
];

import junkieCover from "@/assets/books/junkie.jpg";
import mariaBonitaCover from "@/assets/books/maria-bonita.jpg";
import apolinariaCover from "@/assets/books/apolinaria.jpg";
import vegetarianaCover from "@/assets/books/a-vegetariana.jpg";
import paoAnjosCover from "@/assets/books/pao-dos-anjos.jpg";
import depoisLoucaCover from "@/assets/books/depois-a-louca-sou-eu.jpg";
import cinzasCover from "@/assets/books/cinzas-do-norte.jpg";
import enquantoCover from "@/assets/books/enquanto-voce-esta-aqui.jpg";
import arvoreCover from "@/assets/books/a-arvore-mais-sozinha.jpg";
import amorFomeCover from "@/assets/books/o-amor-e-sua-fome.jpg";
import escrevoCover from "@/assets/books/escrevo-seu-nome-no-arroz.jpg";
import nobresCover from "@/assets/books/nobres-traficantes.jpg";
import bobaCover from "@/assets/books/a-boba-da-corte.jpg";
import corsariaCover from "@/assets/books/corsaria.jpg";
import ojiichanCover from "@/assets/books/ojiichan.jpg";
import marmitasCover from "@/assets/books/marmitas-frias.jpg";
import fimEddyCover from "@/assets/books/o-fim-de-eddy.jpg";

export const audiobooksProduced: Project[] = [
  { title: "Junkie", meta: "William S. Burroughs · Companhia das Letras", url: "#", cover: junkieCover },
  { title: "Maria Bonita", meta: "Adriana Negreiros · Companhia das Letras", url: "#", cover: mariaBonitaCover },
  { title: "Apolinária", meta: "Bianca Santana · Fósforo Editora", url: "#", cover: apolinariaCover },
  { title: "A Vegetariana", meta: "Han Kang · Editora Todavia", url: "#", cover: vegetarianaCover },
  { title: "Pão dos Anjos", meta: "Patti Smith · Companhia das Letras", url: "#", cover: paoAnjosCover },
  { title: "Depois a Louca Sou Eu", meta: "Tati Bernardi · Companhia das Letras", url: "#", cover: depoisLoucaCover },
  { title: "Cinzas do Norte", meta: "Milton Hatoum · Companhia das Letras", url: "#", cover: cinzasCover },
  { title: "Enquanto Você Está Aqui", meta: "Camila Appel · Fósforo Editora", url: "#", cover: enquantoCover },
  { title: "A Árvore Mais Sozinha do Mundo", meta: "Mariana Salomão Carrara · Editora Todavia", url: "#", cover: arvoreCover },
];

export const audiobooksRecorded: Project[] = [
  { title: "O Amor e Sua Fome", meta: "Lorena Portela · Editora Todavia", url: "#", cover: amorFomeCover },
  { title: "Escrevo Seu Nome no Arroz", meta: "Caetano Romão · Fósforo Editora", url: "#", cover: escrevoCover },
  { title: "Nobres Traficantes", meta: "Bruno Abbud · Companhia das Letras", url: "#", cover: nobresCover },
  { title: "A Boba da Corte", meta: "Tati Bernardi · Fósforo Editora", url: "#", cover: bobaCover },
  { title: "Corsária", meta: "Marilene Felinto · Fósforo Editora", url: "#", cover: corsariaCover },
  { title: "Ojiichan", meta: "Oscar Nakasato · Fósforo Editora", url: "#", cover: ojiichanCover },
  { title: "Marmitas Frias e Requentadas", meta: "Ricardo Terto · Fósforo Editora", url: "#", cover: marmitasCover },
  { title: "O Fim de Eddy", meta: "Édouard Louis · Editora Todavia", url: "#", cover: fimEddyCover },
];

export const featuredArtists = [
  "Arnaldo Antunes", "Russo Passapusso", "Zélia Duncan", "Fabiana Cozza",
  "Xênia França", "Max B.O.", "Tiê", "Fabio Zanon", "Cleo Pires",
  "Rico Dalasam", "Erick Jay", "Criolo", "Maria Alcina",
];

export const partners = [
  "Companhia das Letras", "Fósforo Editora", "Editora Todavia", "Bookwire Brasil",
  "Rádio Novelo", "Trovão Mídia",
];
