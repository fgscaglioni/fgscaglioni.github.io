export type MediaKind = "citacao" | "entrevista" | "republicacao" | "institucional";

/**
 * Reprodução da mesma peça em outro veículo.
 *
 * `title` só existe quando o veículo publicou com manchete própria: o conteúdo
 * é o mesmo, o título não. Sem `title`, a página mostra só o nome do veículo.
 */
export interface MediaRepost {
  outlet: string;
  date: string;
  url: string;
  title?: string;
}

/**
 * Uma menção ao nome do autor na imprensa.
 *
 * Fonte única da seção /midia. `date` é ISO (AAAA-MM-DD) porque a ordenação é
 * lexicográfica e não passa por `Date` — data de calendário em fuso de build já
 * mostrou o dia anterior uma vez neste repositório.
 *
 * `kind` distingue reportagem própria, entrevista, republicação e release da
 * instituição. `reposts` guarda as reproduções da MESMA peça: o registro é um
 * só, e a página mostra onde ele mais apareceu — em vez de repetir a mesma
 * manchete em três linhas da lista.
 */
export interface MediaEntry {
  date: string;
  /** Veículo: jornal, site, rádio, TV ou o nome da instituição. */
  outlet: string;
  title: string;
  url: string;
  kind: MediaKind;
  /** Uma linha sobre o que a menção diz, quando o título não basta. */
  note?: string;
  /** Reproduções da mesma peça, em outros veículos. */
  reposts?: MediaRepost[];
}

/** Mais recente primeiro; a página renderiza na ordem em que está. */
export const mediaEntries: MediaEntry[] = [
  {
    date: "2025-02-14",
    outlet: "CCS/UFPel",
    title:
      "Pesquisadores da UFPel criam tecnologia inovadora para cuidar da saúde mental de profissionais da segurança",
    url: "https://ccs2.ufpel.edu.br/wp/2025/02/14/pesquisadores-da-ufpel-criam-tecnologia-inovadora-para-cuidar-da-saude-mental-de-profissionais-da-seguranca/",
    kind: "institucional",
    note: "Release da Coordenação de Comunicação Social sobre o S.O.S. Mental, projeto do CrIE/PPGC/UFPel, com a equipe citada nominalmente.",
    reposts: [
      {
        outlet: "Jornal Tradição",
        date: "2025-02-14",
        url: "https://www.jornaltradicao.com.br/pelotas/saude/pesquisadores-da-ufpel-criam-tecnologia-inovadora-para-cuidar-da-saude-mental-de-profissionais-da-seguranca",
      },
      {
        outlet: "Diário da Manhã",
        date: "2025-02-16",
        url: "https://diariodamanhapelotas.com.br/pesquisadores-da-ufpel-criam-tecnologia-inovadora-para-cuidar-da-saude-mental-de-profissionais-da-seguranca",
      },
      {
        outlet: "Agora RS",
        date: "2025-02-16",
        url: "https://agorars.com/sua-saude/app-saude-mental-seguranca",
        title: "UFPel cria app para saúde mental de agentes de segurança pública",
      },
    ],
  },
];
