/**
 * Um autor da publicação. `name` é a forma abreviada da citação (é ela que
 * aparece na página) e `lattes` é o ID do Currículo Lattes, quando conhecido —
 * sem ID, o nome sai como texto. IDs foram conferidos em página institucional
 * ou no próprio artigo, nunca por homônimo.
 */
export interface Author {
  name: string;
  lattes?: string;
}

export interface Publication {
  title: string;
  authors: Author[];
  venue: string;
  year: string;
  /** "autor" quando o Fabrício é um dos primeiros autores; "coautor" caso contrário. */
  role?: "autor" | "coautor";
  doi?: string;
  /** Link de acesso alternativo: repositório institucional, anais. Aparece também quando há DOI. */
  url?: string;
  /** Rótulo do link de `url`. Padrão: "Acessar Publicação no Repositório". */
  urlLabel?: string;
  /** Arquivo local em `public/papers/`. É o único campo que aponta para um PDF nosso. */
  pdfUrl?: string;
  abstract: string;
}

/**
 * Fonte única das publicações. A antiga página /downloads repetia esta lista à
 * mão, com os títulos duplicados como string literal; foi removida, e os PDFs
 * passaram a ser linkados aqui, ao lado do resumo que explica o artigo.
 */
export const publications: Publication[] = [
  {
    title: "Evaluating SLMs for Predicting Tabular Data: An Essay on Higher Education Dropout",
    authors: [
      { name: "Scaglioni, F. G.", lattes: "0870115674210417" },
      { name: "Aguiar, M.", lattes: "3499616508280892" },
      { name: "Mattos, J. C. B.", lattes: "5546692436888264" },
    ],
    venue: "XXXVII Simpósio Brasileiro de Informática na Educação (SBIE 2026)",
    year: "2026",
    role: "autor",
    doi: "https://doi.org/10.5753/sbie.2026.27434",
    url: "https://sol.sbc.org.br/index.php/sbie/article/view/45670",
    urlLabel: "Acessar nos Anais da SBC (SOL)",
    pdfUrl: "/papers/sbie-2026-slm-evasao.pdf",
    abstract: "Avalia Small Language Models (SLMs) de 7 a 14 bilhões de parâmetros, ajustados por Parameter-Efficient Fine-Tuning (PEFT), na predição de evasão no ensino superior, em comparação com modelos especializados em dados tabulares. Com um conjunto de 6.011 registros da UFPel, foram testadas três representações dos dados (numérica, discretizada e narrativa) inferidas pelos modelos Phi-4, Qwen2.5-7B e Mitra. O modelo tabular especializado superou os modelos de linguagem (80,30% de acurácia e F1 de 0,8203, contra 72,07% e 0,7176 do melhor SLM), e as representações narrativas não trouxeram ganho preditivo: sob restrição computacional, classificadores baseados em árvores e modelos tabulares seguem sendo a arquitetura mais eficaz."
  },
  {
    title: "Commit2GemPress: Automatização da Comunicação de Engenharia de Software para a Comunidade Acadêmica via Large Language Models",
    authors: [
      { name: "Scaglioni, F. G.", lattes: "0870115674210417" },
      { name: "Noguez, J. H. S.", lattes: "6671455019025942" },
      { name: "Ávila, C. M. O." },
      { name: "Roque, P. T. N. M." },
    ],
    venue: "Workshop de Tecnologia de Informação e Comunicação das Instituições Federais de Ensino Superior do Brasil (WTICIFES 2026)",
    year: "2026",
    role: "autor",
    url: "https://repositorio.wticifes.com.br/items/f099b0be-692d-47b3-bc04-78604818dda7",
    urlLabel: "Acessar no Repositório do WTICIFES",
    pdfUrl: "/papers/commit2gempress-wticifes-2026.pdf",
    abstract: "Apresenta o Commit2GemPress, ferramenta que integra a API do GitLab, o modelo Gemini 2.0 Flash e o WordPress para converter mensagens de commits em publicações acessíveis a públicos não-técnicos. O estudo de caso indica que o uso de LLMs reduz silos de comunicação e amplia a transparência institucional sem onerar o fluxo de trabalho dos desenvolvedores."
  },
  {
    title: "Effectiveness of an app-delivered, self-management exercise program in public safety workers with chronic low back pain: a randomized controlled trial",
    authors: [
      { name: "Marins, E. F." },
      { name: "Primo, T. T.", lattes: "5641514282351546" },
      { name: "Vasconcelos, B. B." },
      { name: "Carvalho, M. T. X." },
      { name: "Oppelt, L. L." },
      { name: "Pinheiro, V. H. G." },
      { name: "Scaglioni, F. G.", lattes: "0870115674210417" },
      { name: "Maraschin Junior, D. A." },
      { name: "Rocha Junior, V. A." },
      { name: "Caputo, E. L.", lattes: "3370367168725150" },
      { name: "Del Vecchio, F. B.", lattes: "4479595583234972" },
      { name: "Alberton, C. L.", lattes: "2775060719288282" },
    ],
    venue: "Brazilian Journal of Physical Therapy (BJPT)",
    year: "2025",
    role: "coautor",
    doi: "https://doi.org/10.1016/j.bjpt.2025.101232",
    pdfUrl: "/papers/1-s2.0-S1413355525000619-main.pdf",
    abstract: "Investiga a eficácia de uma intervenção de saúde móvel (m-health) no tratamento de trabalhadores da segurança pública com dor lombar crônica. O aplicativo desenvolvido (My Safe Back) serviu como suporte clínico para o protocolo de exercícios e educação em dor estruturado."
  },
  {
    title: "Enrollment Recommendation System based on Student Profile and Progress",
    authors: [
      { name: "Scaglioni, F.", lattes: "0870115674210417" },
      { name: "Aguiar, M.", lattes: "3499616508280892" },
      { name: "Mattos, J. C. B.", lattes: "5546692436888264" },
    ],
    venue: "2022 XVII Latin American Conference on Learning Technologies (LACLO)",
    year: "2023",
    role: "autor",
    doi: "https://doi.org/10.1109/LACLO56648.2022.10013424",
    abstract: "Sistema de recomendação de matrículas baseado no perfil e progresso do estudante, utilizando técnicas de inteligência artificial para sugerir disciplinas alinhadas ao histórico acadêmico, ritmo de aprendizado e trajetória curricular no contexto de Campus Inteligente."
  },
  {
    title: "Effectiveness of m-health-based core strengthening exercise and health education for public safety workers with chronic non-specific low back pain: study protocol for a superiority randomized controlled trial (SAFEBACK)",
    authors: [
      { name: "Marins, E. F." },
      { name: "Caputo, E. L.", lattes: "3370367168725150" },
      { name: "Krüger, V. L." },
      { name: "Maraschin Junior, D. A." },
      { name: "Scaglioni, F. G.", lattes: "0870115674210417" },
      { name: "Del Vecchio, F. B.", lattes: "4479595583234972" },
      { name: "Primo, T. T.", lattes: "5641514282351546" },
      { name: "Alberton, C. L.", lattes: "2775060719288282" },
    ],
    venue: "Trials",
    year: "2023",
    role: "coautor",
    doi: "https://doi.org/10.1186/s13063-023-07833-9",
    pdfUrl: "/papers/s13063-023-07833-9.pdf",
    abstract: "Protocolo de ensaio clínico randomizado controlado que investiga a efetividade de um programa de exercícios de fortalecimento do core baseado em m-health combinado com educação em saúde, comparado à educação em saúde isolada, em trabalhadores da segurança pública com dor lombar crônica inespecífica."
  },
  {
    title: "Plataforma de Interação Digital no Contexto de Campus Inteligente",
    authors: [
      { name: "Scaglioni, F. G.", lattes: "0870115674210417" },
      { name: "Aguiar, M.", lattes: "3499616508280892" },
      { name: "Mattos, J. C. B.", lattes: "5546692436888264" },
    ],
    venue: "Anais do XXII Encontro de Pós-Graduação (ENPOS)",
    year: "2020",
    role: "autor",
    // Antes este PDF estava no campo `doi`, e a página rotulava o link como
    // "Acessar DOI da Publicação": o rótulo mentia sobre o destino.
    url: "https://anais-siiepe.ufpel.edu.br/2020/CE_03692.pdf",
    urlLabel: "Acessar nos Anais do ENPOS",
    abstract: "Este trabalho propõe uma plataforma de interação digital baseada no conceito de Campus Inteligente para otimizar o atendimento à comunidade acadêmica da UFPel. A solução utiliza recursos de Inteligência Artificial e Processamento de Linguagem Natural (PLN), como chatbots e assistentes virtuais, para fornecer serviços escaláveis e modulares, incluindo recomendações de matrícula e consultas frequentes (FAQ), visando melhorar a eficiência dos processos acadêmicos e a experiência do usuário institucional."
  },
];

export interface Thesis {
  title: string;
  type: string;
  institution: string;
  year: string;
  url: string;
}

/**
 * Trabalhos de conclusão. Viviam na página /downloads, que existia quase só
 * para hospedá-los; com a página removida, ficam aqui.
 */
export const theses: Thesis[] = [
  {
    title: "Sistema de Recomendação de Matrículas a partir do Perfil e do Progresso dos Estudantes no Contexto de Campus Inteligente",
    type: "Dissertação de Mestrado",
    institution: "Programa de Pós-Graduação em Computação, UFPel",
    year: "2021",
    url: "https://guaiaca.ufpel.edu.br/handle/prefix/12891",
  },
];
