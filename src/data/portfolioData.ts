export interface ProjectImage {
  /** Caminho servido na raiz do site (`/images/...`), nunca `/public/...`. */
  src: string;
  /** Descrição para leitor de tela e para quem abriu a página com imagem bloqueada. */
  alt: string;
  caption: string;
}

export interface ProjectLink {
  label: string;
  href: string;
  /** Nome de ícone do Icon.astro. */
  icon?: string;
}

export interface Project {
  year: string;
  client: string;
  name: string;
  /** URL do projeto em produção. `null` quando não há sistema publicado. */
  url: string | null;
  stack: string[];
  summary: string;
  bullets: string[];
  /** Telas do sistema em uso. Opcional: projeto sem captura não renderiza galeria. */
  images?: ProjectImage[];
  /** Links externos do projeto (artigo, release, repositório). */
  links?: ProjectLink[];
}

export const projects: Project[] = [
  {
    year: "2026",
    client: "Projeto pessoal",
    name: "Teleprompter",
    url: "https://teleprompter.fgscaglioni.dev.br/",
    stack: ["Svelte", "TypeScript", "Vite", "Cloudflare Workers"],
    summary:
      "Teleprompter gratuito no navegador: roteiros salvos localmente, leitura com rolagem automática e gravação com a câmera. Sem cadastro e sem retenção: o texto não sai do navegador.",
    bullets: [
      "Roteiros em localStorage, com exportação e importação em JSON e JSONL",
      "Rolagem automática com velocidade e tamanho de fonte ajustáveis, modo espelho e cronômetro",
      "Gravação com MediaRecorder (MP4 quando o navegador suporta, WebM como alternativa) e download do vídeo",
      "Leitura controlada por teclado e por voz, com pausa automática em marcadores do roteiro",
    ],
    images: [
      {
        src: "/images/portfolio/teleprompter-studio.webp",
        alt: "Tela do Teleprompter com a lista de roteiros à esquerda e o editor à direita, mostrando o roteiro aberto, a contagem de palavras e o tempo estimado de leitura.",
        caption:
          "Estúdio: lista de roteiros, editor com contagem de palavras e tempo estimado, e abertura direta no palco.",
      },
      {
        src: "/images/portfolio/teleprompter-stage.webp",
        alt: "Palco do Teleprompter em tema papel, com a linha de leitura destacada em cinza, marcador de pausa entre os blocos e controles de rolagem no rodapé.",
        caption:
          "Palco: linha de leitura destacada, pausas marcadas no próprio roteiro e controles de velocidade.",
      },
      {
        src: "/images/portfolio/teleprompter-menu.webp",
        alt: "Menu do estúdio aberto sobre a lista de roteiros, com as opções de exportação em JSON, JSONL, TXT e SRT, além de importar arquivo.",
        caption:
          "Exportação: o roteiro sai em JSON, JSONL, TXT ou SRT e volta pelo mesmo menu, sem servidor no meio.",
      },
    ],
  },
  {
    year: "2025",
    client: "UFPel · CrIE/PPGC",
    name: "S.O.S. Mental",
    // Sem URL: o projeto ficou em protótipo e não tem sistema publicado.
    url: null,
    // Sem stack declarada: o release institucional não descreve a pilha e o
    // protótipo não está público — inventar tecnologia aqui seria chute.
    stack: [],
    summary:
      "Protótipo de plataforma para acompanhar a saúde mental de agentes de segurança: autoavaliação com instrumentos validados, mapa de risco da corporação e encaminhamento para atendimento especializado. Desenvolvido no CrIE/UFPel com especialistas da Polícia Rodoviária Federal.",
    bullets: [
      "Autoavaliação científica respondida pelo próprio agente, com histórico para enxergar a piora antes do afastamento",
      "Mapa de risco mental por unidade, para a corporação ver onde a vulnerabilidade se concentra",
      "Conteúdo educativo, atendimento remoto por videochamada e encaminhamento para a rede especializada",
      "Gamificação desenhada para sustentar a adesão ao uso contínuo da ferramenta",
      "Finalista do Hackathon de Tecnologias Disruptivas para Segurança Pública (MJSP), com 2º lugar na fase inicial",
    ],
    links: [
      {
        label: "Release da UFPel",
        href: "https://ccs2.ufpel.edu.br/wp/2025/02/14/pesquisadores-da-ufpel-criam-tecnologia-inovadora-para-cuidar-da-saude-mental-de-profissionais-da-seguranca",
        icon: "file-text",
      },
    ],
  },
  {
    year: "2018",
    client: "Partamon",
    name: "Lookpest",
    url: null,
    stack: ["Ionic", "Angular", "TypeScript", "Apache Cordova"],
    summary:
      "App mobile para agrônomos e técnicos de campo: monitoramento de pragas, coleta de dados de lavoura e consulta climática — tudo funcionando offline.",
    bullets: [
      "Banco de imagens offline para comparação de condições de campo sem internet",
      "Dados meteorológicos em tempo real para apoiar decisões de plantio, irrigação e aplicação de defensivos",
      "Coleta estruturada de dados: estágio das plantas, presença de pragas e doenças",
      "Pluviômetro integrado para registrar precipitação por área",
      "Cadastro de profissionais e equipes com controle de acesso",
      "Geração de relatórios detalhados por período e cultura",
    ],
  },
  {
    year: "2022",
    client: "Pesquisa UFPel",
    name: "My Safe Back",
    url: "https://www.youtube.com/watch?v=Cq1upMVIt3g",
    stack: ["Ionic", "Angular", "TypeScript"],
    summary:
      "Aplicativo de saúde para trabalhadores da segurança pública com dor lombar crônica, desenvolvido como suporte a um ensaio clínico randomizado publicado em revista indexada.",
    bullets: [
      "Protocolo de exercícios para fortalecimento e flexibilidade lombar — guiado por vídeo",
      "Cartilha educacional sobre postura e hábitos saudáveis para a coluna",
      "Seção informativa sobre tipos de dor lombar, causas e cuidados específicos",
      "Integrado a um RCT (Randomized Controlled Trial) publicado em periódico internacional",
    ],
    links: [
      {
        label: "Acessar artigo publicado (BJPT)",
        href: "https://doi.org/10.1016/j.bjpt.2025.101232",
        icon: "file-text",
      },
    ],
  },
  {
    year: "2023",
    client: "Daily Travelling News",
    name: "Daily Travelling News",
    url: "https://dailyweb.com.ar/",
    stack: ["PHP", "WordPress", "JavaScript"],
    summary:
      "Melhorias pontuais no site de notícias de viagens argentino: correções de bugs, ajustes de performance e implementação de códigos de rastreamento.",
    bullets: [
      "Implementação de pixels de tracking e Google Tag Manager",
      "Correções de bugs e inconsistências visuais no frontend",
      "Ajustes de performance e carregamento de página",
    ],
  },
];
