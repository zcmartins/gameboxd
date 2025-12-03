// src/data/jornalData.js

import { users } from "./usersData";

// Autores CDC
const amanda = users.find(u => u.id === 2);
const rafael = users.find(u => u.id === 3);
const carla  = users.find(u => u.id === 4);
const pedro  = users.find(u => u.id === 5);

const noticias = [
  {
    id: 1,
    tipo: "principal",
    titulo: "Novo RPG da década é lançado e conquista os fãs",
    tema: "Lançamento",
    data: "04 de Novembro de 2025",
    autor: amanda.nome,
    autorId: amanda.id,
    imagem: "https://cdn.cloudflare.steamstatic.com/steam/apps/1086940/header.jpg",
    texto:
      "O aguardado RPG finalmente chegou, trazendo uma experiência profunda, narrativa envolvente e personagens memoráveis. Jogadores estão chamando o título de o melhor da geração."
  },
  {
    id: 2,
    tipo: "noticia",
    titulo: "Campeonato mundial de eSports atinge recorde de público",
    tema: "eSports",
    data: "02 de Novembro de 2025",
    autor: rafael.nome,
    autorId: rafael.id,
    imagem: "https://cdn.cloudflare.steamstatic.com/steam/apps/570/header.jpg",
    texto:
      "O torneio deste ano reuniu milhões de espectadores ao redor do mundo. As finais foram marcadas por partidas épicas e jogadas históricas que definiram o rumo da competição."
  },
  {
    id: 3,
    tipo: "noticia",
    titulo: "Clássico dos anos 2000 ganha remake surpreendente",
    tema: "Remake",
    data: "01 de Novembro de 2025",
    autor: carla.nome,
    autorId: carla.id,
    imagem: "https://cdn.cloudflare.steamstatic.com/steam/apps/1174180/header.jpg",
    texto:
      "O jogo que marcou uma geração está de volta, com gráficos refeitos e mecânicas atualizadas, mas mantendo a essência nostálgica que conquistou os fãs antigos."
  },
  {
    id: 4,
    tipo: "noticia",
    titulo: "Indie brasileiro se destaca mundialmente",
    tema: "Indie",
    data: "30 de Outubro de 2025",
    autor: pedro.nome,
    autorId: pedro.id,
    imagem: "https://cdn.cloudflare.steamstatic.com/steam/apps/367520/header.jpg",
    texto:
      "O novo título independente brasileiro surpreende pela originalidade e qualidade técnica. Recebeu prêmios em diversos festivais internacionais de games."
  },
  {
    id: 5,
    tipo: "noticia",
    titulo: "Nova atualização de FPS traz mudanças radicais",
    tema: "Atualização",
    data: "29 de Outubro de 2025",
    autor: amanda.nome,
    autorId: amanda.id,
    imagem: "https://cdn.cloudflare.steamstatic.com/steam/apps/1172470/header.jpg",
    texto:
      "As mudanças no balanceamento e novos modos de jogo dividiram opiniões entre os fãs. Desenvolvedores afirmam que estão ouvindo o feedback da comunidade."
  },
  {
    id: 6,
    tipo: "noticia",
    titulo: "Estúdio revela novo projeto secreto",
    tema: "Anúncio",
    data: "27 de Outubro de 2025",
    autor: rafael.nome,
    autorId: rafael.id,
    imagem: "https://cdn.cloudflare.steamstatic.com/steam/apps/271590/header.jpg",
    texto:
      "O estúdio por trás de grandes sucessos revelou um teaser misterioso de seu próximo jogo, prometendo inovação e uma nova experiência imersiva."
  },
  {
    id: 7,
    tipo: "principal",
    titulo: "Elden Ring recebe expansão massiva com dezenas de horas extras",
    tema: "Expansão",
    data: "03 de Novembro de 2025",
    autor: carla.nome,
    autorId: carla.id,
    imagem: "https://cdn.cloudflare.steamstatic.com/steam/apps/1245620/header.jpg",
    texto:
      "A expansão “Shadow of the Erdtree” leva os jogadores a uma nova região repleta de segredos, inimigos desafiadores e novas mecânicas de combate."
  }
];

const holofote = [
  {
    id: 101,
    tipo: "holofote",
    titulo: "A evolução dos RPGs ao longo das décadas",
    tema: "Artigo",
    data: "25 de Outubro de 2025",
    autor: pedro.nome,
    autorId: pedro.id,
    imagem: "https://cdn.cloudflare.steamstatic.com/steam/apps/292030/header.jpg",
    texto:
      "Desde os primeiros títulos de fantasia até os mundos abertos modernos, os RPGs evoluíram em profundidade narrativa, liberdade de escolha e imersão visual."
  },
  {
    id: 102,
    tipo: "holofote",
    titulo: "Como os jogos indie estão moldando o futuro da indústria",
    tema: "Análise",
    data: "22 de Outubro de 2025",
    autor: amanda.nome,
    autorId: amanda.id,
    imagem: "https://cdn.cloudflare.steamstatic.com/steam/apps/504230/header.jpg",
    texto:
      "Os estúdios independentes desafiam as convenções da indústria..."
  },
  {
    id: 103,
    tipo: "holofote",
    titulo: "O impacto social dos jogos online na juventude moderna",
    tema: "Entrevista",
    data: "20 de Outubro de 2025",
    autor: rafael.nome,
    autorId: rafael.id,
    imagem: "https://cdn.cloudflare.steamstatic.com/steam/apps/570/header.jpg",
    texto:
      "Especialistas comentam como jogos moldam comportamento e carreiras."
  },
  {
    id: 104,
    tipo: "holofote",
    titulo: "Os bastidores da criação de um jogo AAA",
    tema: "Especial",
    data: "18 de Outubro de 2025",
    autor: carla.nome,
    autorId: carla.id,
    imagem: "https://cdn.cloudflare.steamstatic.com/steam/apps/812140/header.jpg",
    texto:
      "Mais de 500 profissionais e orçamentos milionários..."
  },
  {
    id: 105,
    tipo: "holofote",
    titulo: "O futuro dos jogos com inteligência artificial",
    tema: "Tecnologia",
    data: "15 de Outubro de 2025",
    autor: pedro.nome,
    autorId: pedro.id,
    imagem: "https://cdn.cloudflare.steamstatic.com/steam/apps/1938090/header.jpg",
    texto:
      "A IA promete revolucionar o design de jogos."
  },
  {
    id: 106,
    tipo: "holofote",
    titulo: "Como comunidades de fãs mantêm clássicos vivos",
    tema: "Cultura",
    data: "12 de Outubro de 2025",
    autor: amanda.nome,
    autorId: amanda.id,
    imagem: "https://cdn.cloudflare.steamstatic.com/steam/apps/359550/header.jpg",
    texto:
      "De mods a servidores dedicados, fãs preservam jogos clássicos."
  }
];

export default { noticias, holofote };
