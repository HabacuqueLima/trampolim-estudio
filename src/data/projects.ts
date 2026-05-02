export type Project = {
  title: string;
  meta?: string;
  url: string;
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
  { title: "Japan House", url: "https://open.spotify.com/episode/37HgfLzNLeRpM0C9YEJpOT", spotify: { kind: "track", id: "37HgfLzNLeRpM0C9YEJpOT" } },
  { title: "Vera Iaconelli", url: "https://open.spotify.com/show/1PYezXaRF4ktNQpUEGnZBo", spotify: { kind: "show", id: "1PYezXaRF4ktNQpUEGnZBo" } },
  { title: "Rita Lee", url: "https://open.spotify.com/show/5AzkxpQZNjw17GA1GXt0Zz", spotify: { kind: "show", id: "5AzkxpQZNjw17GA1GXt0Zz" } },
  { title: "Morto Pela Causa", url: "https://open.spotify.com/show/1bR14zhTqlKXsY6JkzoDDd", spotify: { kind: "show", id: "1bR14zhTqlKXsY6JkzoDDd" } },
  { title: "Foro de Teresina", url: "https://open.spotify.com/show/04bTe3UuVaZVDKV9ORFN4Y", spotify: { kind: "show", id: "04bTe3UuVaZVDKV9ORFN4Y" } },
  { title: "Prato Cheio", url: "https://open.spotify.com/show/44Ubq2POFmm15Ld67pIbgV", spotify: { kind: "show", id: "44Ubq2POFmm15Ld67pIbgV" } },
];

export const videos: VideoProject[] = [
  { title: "Fufu Live Sessions", url: "https://youtu.be/FXLETPSabtE", youtube: { kind: "video", id: "FXLETPSabtE" } },
  { title: "Voyou", url: "https://youtu.be/K_hSKY_nluc", youtube: { kind: "video", id: "K_hSKY_nluc" } },
  { title: "Patterns by Sound Dept", url: "https://www.youtube.com/playlist?list=PL6CaxwDfSYSlYCRVH0vfwXthyr1ZinxIV", youtube: { kind: "playlist", id: "PL6CaxwDfSYSlYCRVH0vfwXthyr1ZinxIV" } },
  { title: "Hurricanes", url: "https://www.youtube.com/watch?v=UZtfMUzmkuc", youtube: { kind: "video", id: "UZtfMUzmkuc" } },
  { title: "Malka Julieta", url: "https://youtu.be/h3sa1oI3rDA", youtube: { kind: "video", id: "h3sa1oI3rDA" } },
  { title: "Yuri Queiroga", url: "https://www.youtube.com/watch?v=7cHTNRNx-cI", youtube: { kind: "video", id: "7cHTNRNx-cI" } },
  { title: "Lulina — Cultura Livre", url: "https://www.youtube.com/watch?v=stlBBwIToi8", youtube: { kind: "video", id: "stlBBwIToi8" } },
  { title: "Felipe S — Cultura Livre", url: "https://www.youtube.com/watch?v=enCxp0WMJPM", youtube: { kind: "video", id: "enCxp0WMJPM" } },
  { title: "Luedji Luna", url: "https://www.youtube.com/watch?v=JASg7gGZNZU", youtube: { kind: "video", id: "JASg7gGZNZU" } },
  { title: "Yannick Delass", url: "https://www.youtube.com/watch?v=yygOR3yphzw", youtube: { kind: "video", id: "yygOR3yphzw" } },
];

export const audiobooksProduced: Project[] = [
  { title: "Junkie", meta: "William S. Burroughs · Companhia das Letras", url: "#" },
  { title: "Maria Bonita", meta: "Adriana Negreiros · Companhia das Letras", url: "#" },
  { title: "Apolinária", meta: "Bianca Santana · Fósforo Editora", url: "#" },
  { title: "A Vegetariana", meta: "Han Kang · Editora Todavia", url: "#" },
  { title: "Pão dos Anjos", meta: "Patti Smith · Companhia das Letras", url: "#" },
  { title: "Depois a Louca Sou Eu", meta: "Tati Bernardi · Companhia das Letras", url: "#" },
  { title: "Cinzas do Norte", meta: "Milton Hatoum · Companhia das Letras", url: "#" },
  { title: "Enquanto Você Está Aqui", meta: "Camila Appel · Fósforo Editora", url: "#" },
  { title: "A Árvore Mais Sozinha do Mundo", meta: "Mariana Salomão Carrara · Editora Todavia", url: "#" },
];

export const audiobooksRecorded: Project[] = [
  { title: "O Amor e Sua Fome", meta: "Lorena Portela · Editora Todavia", url: "#" },
  { title: "Escrevo Seu Nome no Arroz", meta: "Caetano Romão · Fósforo Editora", url: "#" },
  { title: "Nobres Traficantes", meta: "Bruno Abbud · Companhia das Letras", url: "#" },
  { title: "A Boba da Corte", meta: "Tati Bernardi · Fósforo Editora", url: "#" },
  { title: "Corsária", meta: "Marilene Felinto · Fósforo Editora", url: "#" },
  { title: "Ojiichan", meta: "Oscar Nakasato · Fósforo Editora", url: "#" },
  { title: "Marmitas Frias e Requentadas", meta: "Ricardo Terto · Fósforo Editora", url: "#" },
  { title: "O Fim de Eddy", meta: "Édouard Louis · Editora Todavia", url: "#" },
];

export const featuredArtists = [
  "Russo Passapusso", "Cláudia Leitte", "Arnaldo Antunes", "Tiê", "João Gomes",
  "Thiago Pethit", "Mombojó", "Buhr", "Donatinho", "Xenia França", "Johnny Hooker",
  "Teto Preto", "Luedji Luna", "Samuel de Saboia", "Ayrton Montarroyos",
];

export const partners = [
  "Companhia das Letras", "Fósforo Editora", "Editora Todavia", "Bookwire Brasil",
  "Rádio Novelo", "Trovão Mídia",
];
