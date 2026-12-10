export interface ChangeLogEntry {
  date: string;
  version: string;
  title: string;
  description: string;
  changes: string[];
}

export const changelogData: ChangeLogEntry[] = [
  {
    date: "07/12/2026",
    version: "v2.16.1",
    title: "Tema preservado ao trocar de página",
    description: "O tema escolhido deixava de valer assim que a navegação acontecia pelo menu; agora ele acompanha a troca de página.",
    changes: [
      "Guardar `data-theme` e `data-accent` em `astro:before-swap` e reaplicar em `astro:after-swap`: o ClientRouter substitui os atributos de `<html>` pelos da página nova, que é estática e não conhece a preferência salva.",
      "Vale para clique no menu, para o botão voltar e para a troca de tema feita depois de navegar.",
    ],
  },
  {
    date: "07/12/2026",
    version: "v2.16.0",
    title: "S.O.S. Mental no portfólio e capturas em carrossel",
    description: "O portfólio ganhou o projeto S.O.S. Mental, as capturas passaram a rolar em carrossel com zoom e o Teleprompter aponta para o sistema publicado.",
    changes: [
      "Projeto S.O.S. Mental (2025) na lista: protótipo do CrIE/UFPel para saúde mental de agentes de segurança, finalista do hackathon do MJSP, com link para o release da UFPel.",
      "Capturas em carrossel de rolagem nativa (scroll-snap): setas, contador e teclado; sem biblioteca de carrossel para três imagens.",
      "Clique na captura abre a imagem ampliada em diálogo; segundo clique mostra no tamanho real, com rolagem.",
      "Teleprompter agora tem URL pública: o nome do projeto virou link para teleprompter.fgscaglioni.dev.br.",
      "Links externos do projeto viraram dado (`links` no tipo Project) no lugar do bloco fixo do My Safe Back — o que o projeto tiver de artigo, release ou repositório aparece igual em qualquer entrada.",
    ],
  },
  {
    date: "07/12/2026",
    version: "v2.15.0",
    title: "Telas do Teleprompter no portfólio",
    description: "A entrada do Teleprompter passou a mostrar o sistema em uso, com três capturas do estúdio, do palco e da exportação.",
    changes: [
      "Capturas do Teleprompter em tema claro, WebP a 1600 px em public/images/portfolio, cada uma com texto alternativo e legenda.",
      "Campo opcional `images` no tipo Project: o projeto que tem captura renderiza a galeria, o que não tem continua igual.",
      "Galeria em duas colunas, com a primeira captura ocupando a largura toda e clique abrindo a imagem em tamanho cheio.",
    ],
  },
  {
    date: "07/12/2026",
    version: "v2.14.0",
    title: "Home sem stack fixo",
    description: "A home deixou de listar uma stack fixa: as habilidades descrevem o que entrego e com que critério a tecnologia é escolhida.",
    changes: [
      "Seção Stack removida da home: com IA no fluxo, a tecnologia é escolha por problema, não um conjunto fechado de ferramentas.",
      "Habilidades reescritas em três eixos de entrega: arquitetura pronta para produção, condução de ponta a ponta com a tecnologia que o caso exige e pesquisa em ML/IA com resultado publicado.",
      "Removidos o componente StackList e o array my_stack, que ficaram sem consumidor.",
    ],
  },
  {
    date: "07/12/2026",
    version: "v2.12.2",
    title: "Coautores com Lattes, cabeçalho do journal e texto do Teleprompter",
    description: "A página de pesquisa passa a linkar o Currículo Lattes de cada coautor, a página do journal ganha o rótulo acima do título como as demais, e o texto do Teleprompter perde o que não era para publicar.",
    changes: [
      "Autores das publicações passaram de string para lista de { name, lattes }: o nome com ID conferido vira link do Currículo Lattes, o próprio autor continua marcado no acento e quem não tem ID confirmado fica como texto.",
      "Páginas do journal (lista e tag) usam o PageHeader, com o rótulo Journal acima do título.",
      "Teleprompter: a stack correta é Cloudflare Workers (não Firebase Hosting); saíram o CTA de doação via Ko-fi e a linha de Analytics GA4.",
      "Novo teste garante que o ID do Lattes é só dígitos e que o próprio autor aparece em toda publicação.",
    ],
  },
  {
    date: "07/12/2026",
    version: "v2.12.1",
    title: "Design system 2.9.0 e menos contorno no CSS do site",
    description: "O site passa a consumir o design system 2.9.0, que corrige o ritmo do texto de leitura, a hierarquia dos subtítulos, a impressão a partir do tema escuro e o link de conteúdo. Com isso, três contornos locais saíram do CSS do site.",
    changes: [
      "Design system 2.9.0: ritmo do .prose corrigido (parágrafo, lista e código não colam mais no bloco anterior), h3 da leitura em 24 px e h4 em 18 px, impressão remapeando os tokens para as cores de sistema e .link-plain no lugar do link azul em título e nome de tecnologia.",
      "Saíram do global.css o remapeamento de tokens da impressão, o espaçamento manual do .prose e a classe .link-plain: os três agora vêm do pacote.",
      "A folha impressa não esconde mais o cabeçalho do artigo: o pacote esconde só a casca de fora (body > header, body > nav, body > footer).",
    ],
  },
  {
    date: "07/12/2026",
    version: "v2.12.0",
    title: "Site migrado para o design system",
    description: "O site deixou de ter paleta e componentes próprios: passa a consumir o pacote @fgscaglioni/design por tag do git, com tokens, tipografia, prose e casca de página vindos de lá.",
    changes: [
      "Dependência nova: @fgscaglioni/design (tag v2.8.1), importado por CSS (design, layout, tailwind, print) e pelo js/theme.js carregado de forma síncrona no head.",
      "Paleta local removida: src/styles/tokens.css saiu, e as classes passaram a usar os tokens do sistema (bg-bg, text-text-2, border-line, bg-surface, bg-sunken).",
      "Tipografia trocada para as fontes do sistema, self-hosted: Inter (400–600) e Inter Tight (600); Instrument Serif e Manrope deixaram public/fonts.",
      "Barra, menu e rodapé usam .appbar, .nav e .site-footer do layout de página; o monograma \"fg\" saiu da navbar e a marca é a palavra fgscaglioni.",
      "Componentes reinventados passaram a usar o sistema: TagPill virou .tag, ExternalButton virou .btn--ghost, os ícones da barra viraram .btn--quiet e a busca virou .input-group.",
      "Tema passa a ser data-theme no <html>, com as chaves fgscaglioni-theme e fgscaglioni-accent do sistema; o acento agora é tinta.",
      "O @tailwindcss/typography saiu: a tipografia de leitura é o .prose do sistema.",
      "Auditoria de paleta (check-tokens) e os cards Open Graph passam a ler os tokens do pacote.",
    ],
  },
  {
    date: "27/11/2026",
    version: "v2.11.0",
    title: "Teleprompter entra no portfólio",
    description: "A página de portfólio ganhou o Teleprompter, projeto pessoal de roteiros e gravação no navegador, com detalhes de stack e funcionamento.",
    changes: [
      "Novo projeto no portfólio: Teleprompter (Svelte, TypeScript, Vite, Firebase Hosting), com roteiros em localStorage, exportação em JSON/JSONL, gravação em MP4/WebM e CTA de doação via Ko-fi.",
    ],
  },
  {
    date: "27/11/2026",
    version: "v2.10.2",
    title: "Títulos de seção e busca do blog em componentes",
    description: "Os títulos de seção da home e da pesquisa passaram a usar o SectionHeader que já existia, e a barra de busca + filtros do blog virou um componente só.",
    changes: [
      "Dez títulos crus (Sobre mim, Habilidades, Linhas de Investigação, Publicações Acadêmicas etc.) trocados pelo SectionHeader: o espaçamento abaixo dos títulos passa a ser o mesmo em todas as seções.",
      "Novo BlogToolbar: a seção com busca e filtro de tags era repetida igualzinha nas páginas do blog e de tag; agora é um componente em src/components/BlogToolbar.astro.",
    ],
  },
  {
    date: "27/11/2026",
    version: "v2.10.1",
    title: "Blocos repetidos viraram três componentes",
    description: "Pílula de tag, botão externo e botão de ícone do cabeçalho agora vivem cada um num componente só: mesmo padrão visual em todas as páginas, sem cópia espalhada.",
    changes: [
      "Novo TagPill: a pílula de tag (link ou chip estático) aparece em 5 arquivos com a mesma classe copiada; agora é um componente em src/components/TagPill.astro, usado em PostCard, posts relacionados, home, pesquisa e portfólio.",
      "Novo ExternalButton: os três botões sociais da home (LinkedIn, GitHub, Medium) eram o mesmo bloco repetido três vezes.",
      "Novo IconButton: os botões de tema e o atalho de busca do cabeçalho (desktop e mobile) compartilham um componente com 44px e o mesmo hover.",
    ],
  },
  {
    date: "27/11/2026",
    version: "v2.10.0",
    title: "Leitura maior: corpo dos posts em 16px, metadados em 11px",
    description: "O texto dos posts saiu de 14px para 16px e os metadados (datas, tags, rótulos) de 10px para 11px. O contraste já passava em AA nos dois temas; o que faltava era tamanho de leitura.",
    changes: [
      "Corpo dos posts e descrição em text-base (16px), em vez de text-sm (14px): a base do site já era 17px, e o artigo ficava abaixo dela.",
      "Datas, tags e rótulos em text-[11px] em vez de text-[10px], em todas as páginas. Os tamanhos de 11px não mudam.",
    ],
  },
  {
    date: "27/11/2026",
    version: "v2.9.0",
    title: "Lote do conselho: portão de deploy, busca, privacidade e rótulos",
    description: "Sete frentes do conselho de produto aplicadas: deploy com teste bloqueante, atalho de busca no cabeçalho, página de privacidade, alvos de toque de 44px, rótulos desambiguados, schema apertado e baseline de performance.",
    changes: [
      "O workflow de deploy agora roda testes e tipos antes de publicar: um teste quebrado não entra mais no ar. O CI em dev/PR continua valendo.",
      "Atalho de busca no cabeçalho (lupa de 44px, levando aos Artigos), para quem chega procurando um tema não depender de achar o menu. Campo de busca global fica para depois, com métrica de uso.",
      "Nova página de privacidade explicando o Google Analytics e como optar por sair; o script do GA nem carrega quando o navegador envia Do Not Track. Link no rodapé.",
      "Pílulas de tag e filtros com altura mínima de 44px no celular, e botões do cabeçalho já estavam nesse tamanho.",
      "Rótulos desambiguados sem renomear rota: Journal virou Artigos, Social virou Perfis, Competências Chave virou Habilidades, e a home diz Disponível para colaboração. A frase que afastava quem vinha de fora saiu da introdução do Artigos.",
      "Schema do frontmatter apertado onde o teste já prometia: título com mínimo, descrição entre 10 e 300 caracteres, tags sem repetição. Post fora do limite reprova o build.",
      "A página de cada tag mostra sempre o mesmo rótulo, em ordem alfabética, em vez do primeiro post que o sistema lia.",
      "Portfólio sem o bloco de screenshots vazio (não havia imagens para os projetos); o TODO saiu junto.",
      "Versão única: o package.json agora acompanha o topo do changelog (2.9.0), com teste que reprova a divergência.",
      "Baseline de performance medido com Lighthouse mobile e registrado em agent_docs/performance-baseline.md: home 64, post 97, accessibility 100; o maior custo é o script do Google Analytics.",
    ],
  },
  {
    date: "27/11/2026",
    version: "v2.8.8",
    title: "Ícones sem Svelte: primeira página do dev em menos de 1s",
    description: "O componente de ícone virou Astro puro com SVG inline e o Svelte saiu do projeto: a primeira página do servidor de desenvolvimento deixou de custar cerca de 17 segundos.",
    changes: [
      "O Icon.svelte virou Icon.astro, com o mesmo markup SVG de antes (viewBox 24, traço 2, currentColor), gerado dos iconNode do pacote lucide-svelte; os ícones de marca já eram strings inline e continuam iguais.",
      "A integração @astrojs/svelte saiu do astro.config e as dependências svelte, @astrojs/svelte e lucide-svelte foram removidas do package.json: o plugin do Svelte queimava cerca de 17 segundos de CPU na primeira página após cada partida do dev, mesmo havendo um único componente Svelte no projeto. Medido antes e depois na mesma máquina: primeira página em 0,5s.",
      "O HTML construído foi comparado antes e depois: os 21 SVGs da home têm o mesmo desenho, tamanho e cor; saem apenas as classes lucide-icon que o pacote injetava (nenhum CSS do site as usa) e os comentários de hidratação do Svelte.",
    ],
  },
  {
    date: "26/11/2026",
    version: "v2.8.7",
    title: "Fonte mono com preload",
    description: "A fonte JetBrains Mono passou a ser pré-carregada junto com as outras duas: rótulos e datas não trocam mais de fonte à vista, depois que a página já abriu.",
    changes: [
      "Preload da jetbrains-mono-var-latin.woff2 no cabeçalho: a fonte mono aparece em rótulos e datas acima da dobra, mas entrava tarde na página, e o texto trocava de fonte depois de visível.",
    ],
  },
  {
    date: "26/11/2026",
    version: "v2.8.6",
    title: "Astro 7.4.13",
    description: "Atualização de dependências: Astro, sitemap e integração Svelte sobem para as versões atuais, sem nenhuma mudança visual.",
    changes: [
      "Astro 7.4.0 → 7.4.13, @astrojs/sitemap 3.7.4 → 3.7.6 e @astrojs/svelte 9.1.0 → 9.1.6, via @astrojs/upgrade.",
      "Build, os 146 testes, a verificação de tipos e a auditoria da paleta seguem verdes após a atualização.",
    ],
  },
  {
    date: "26/11/2026",
    version: "v2.8.5",
    title: "Refatoração interna e portão de CI",
    description: "Consolidação de código duplicado, tema escuro sem piscada e um workflow que roda build, testes, tipos e paleta antes do deploy.",
    changes: [
      "O tema escuro agora é aplicado no cabeçalho da página, antes da primeira pintura: quem salvou o tema escuro não vê mais o site claro piscar ao carregar.",
      "As datas dos posts passaram a ser formatadas por um único utilitário com fuso UTC fixo, e a listagem de posts (filtro de rascunho e ordenação) vive num lugar só: as páginas do journal, de tag, a home e o RSS compartilham as mesmas regras em vez de repetirem o filtro e a ordenação.",
      "O cartão de post das listas virou um componente único, e o frontmatter passou a ser lido por um parser compartilhado entre o sitemap, os cartões Open Graph e os testes, em vez de quatro leitores por expressão regular.",
      "Os cartões Open Graph leem as cores de src/styles/tokens.css em vez de copiá-las à mão, pulam posts em rascunho e sempre limpam o arquivo temporário.",
      "Novo workflow de CI: todo push para dev e todo pull request rodam build, testes, verificação de tipos (astro check) e a auditoria da paleta. Antes, só o deploy fazia build, e um teste quebrado publicava igual.",
      "Perfis sociais e acadêmicos viraram fonte única em siteData.ts: a página /social e o JSON-LD do site leem os mesmos arrays, e o link do GitHub passou a usar https.",
    ],
  },
  {
    date: "19/10/2026",
    version: "v2.8.4",
    title: "Dois resíduos cosméticos",
    description: "Remoção de uma classe repetida na navegação e do vão que o código inline abria antes da pontuação, com um teste que impede a repetição de classes.",
    changes: [
      "O NavLink repetia transition-colors duration-150 em toda renderização: a utilitária já é declarada pelo componente e as duas chamadas da navbar passavam de novo. Saiu das chamadas e ficou onde pertence.",
      "O código inline tinha a caixa terminando depois do glifo, o que abria um vão antes da pontuação seguinte: npm run build . lia como se houvesse um espaço antes do ponto. O padding horizontal passou a ser assimétrico, com respiro à esquerda e a caixa colada ao glifo à direita.",
      "Novo teste em tests/routes.test.ts: nenhum elemento do HTML construído pode repetir o mesmo token no atributo class.",
    ]
  },
  {
    date: "19/10/2026",
    version: "v2.8.3",
    title: "Deploy travado em runner e pnpm explícitos",
    description: "O workflow de deploy deixou de usar ponteiros móveis: runner e gerenciador de pacotes passam a ter versão fixa, e um teste impede que voltem a flutuar.",
    changes: [
      "O runner deixa de ser ubuntu-latest e passa a ubuntu-24.04 nos dois jobs. O ponteiro móvel hoje aponta para 24.04 e migra para 26.04 sem aviso no repositório, apenas com uma anotação no run, o que pode quebrar um build que não tocou em nada.",
      "package-manager: pnpm@latest passa a pnpm@11.9.0, a mesma versão declarada no novo campo packageManager do package.json.",
      "Novo teste tests/workflow.test.ts reprova runner com ponteiro móvel, gerenciador @latest e divergência entre a versão do workflow e a do package.json.",
      "O próprio workflow documenta, em comentário, por que as versões estão travadas e como subir de versão com segurança.",
    ]
  },
  {
    date: "19/10/2026",
    version: "v2.8.2",
    title: "Cards de compartilhamento na identidade nova",
    description: "O template dos cards Open Graph foi reescrito na linguagem de papel, tinta e fio, e passou a carregar a descrição do post. As fontes que o script referenciava não existiam mais.",
    changes: [
      "O card de compartilhamento deixa o cartão branco com raio, sombra e selo teal e passa a usar papel, tinta e fio, com título em serifa romana, rótulos em mono e um único acento oxblood.",
      "O card passa a exibir a descrição do post entre o título e a data, então quem vê o link compartilhado entende o assunto antes de clicar.",
      "Correção silenciosa: o script referenciava manrope-400-latin.woff2, manrope-700-latin.woff2 e jetbrains-mono-400-latin.woff2, arquivos que deixaram de existir quando as fontes foram consolidadas em variáveis. Os cards vinham sendo renderizados com a fonte do sistema, sem erro e sem aviso.",
      "Os 14 cards de Open Graph foram regerados.",
      "Novo teste tests/og.test.ts: exige que toda fonte citada exista em public/fonts e que o card não use raio, sombra, gradiente nem o acento antigo.",
    ]
  },
  {
    date: "19/10/2026",
    version: "v2.8.1",
    title: "Código inline sem crases e tag unificada",
    description: "Correção da exibição de código inline nos posts e unificação da tag de educação, que aparecia com duas grafias.",
    changes: [
      "O código inline dos posts deixou de exibir crases literais. O @tailwindcss/typography decora `code` com pseudo-elementos ::before e ::after, e o redesign removeu os utilitários prose-code que sobrescreviam essa decoração; a regra equivalente passou a existir explícita no global.css.",
      "A tag educacao, grafada sem cedilha em um dos posts, passa a educação, unificando com os demais. A URL não muda, porque o slug da tag já normalizava o acento.",
    ]
  },
  {
    date: "19/10/2026",
    version: "v2.8.0",
    title: "Fim da página de downloads",
    description: "A rota /downloads repetia as mesmas seis publicações da página de pesquisa. O conteúdo útil dela foi absorvido por /research e a página foi removida do site e do menu.",
    changes: [
      "A rota /downloads e o arquivo src/data/downloadsData.ts foram removidos. A página repetia as seis publicações de /research, com os títulos digitados uma segunda vez, e a única informação exclusiva era a dissertação de mestrado.",
      "Os quatro PDFs que só eram acessíveis em /downloads passam a ser linkados em /research, ao lado do resumo de cada artigo, pelo botão Baixar PDF.",
      "A dissertação de mestrado ganha a seção Trabalhos de Conclusão em /research, com ano, programa e link para o repositório Guaiaca.",
      "A distinção Autor/Coautor, que existia só em /downloads, passa a ser um selo Coautor na ficha de cada publicação coassinada.",
      "Corrige um rótulo que mentia: o artigo do ENPOS 2020 tinha um PDF de anais no campo DOI, e a página exibia Acessar DOI da Publicação apontando para o PDF. Agora é um link de anais com rótulo próprio.",
      "O item Downloads sai do menu de navegação. A URL deixa de existir: links externos para /downloads passam a responder 404.",
    ]
  },
  {
    date: "19/10/2026",
    version: "v2.7.2",
    title: "Acento com presença",
    description: "A cor de destaque deixa de ser o teal apagado e passa a um oxblood de tinta, e passa a marcar estado ativo, ações e links.",
    changes: [
      "Acento muda de #0F5F5A para #9C3A1E no tema claro e de #7FC2B9 para #E9957E no escuro. O teal, no nível de contraste exigido sobre papel creme, ficava cromaticamente fraco e virava cinza sob protanopia; o oxblood mantém 6,19:1 e continua distinguível da tinta nas três simulações de daltonismo.",
      "O acento deixa de aparecer uma única vez na home: o item ativo da navegação agora usa texto e fio na cor de destaque, e os links de ação (Ver todos, Acessar DOI, Acessar publicação) saem do cinza para o acento.",
    ]
  },
  {
    date: "19/10/2026",
    version: "v2.7.1",
    title: "Atualização do Astro",
    description: "Upgrade do Astro e das integrações para as versões atuais, com o portão de build e de testes verde antes e depois.",
    changes: [
      "Astro passa de 7.1.5 para 7.4.0 via pnpm dlx @astrojs/upgrade; @astrojs/svelte vai a 9.1.0 e @astrojs/sitemap a 3.7.4.",
      "Nenhuma mudança de conteúdo, de rota ou de CSS: as 49 páginas continuam iguais e a suíte de 109 testes passa sem alteração.",
    ]
  },
  {
    date: "19/10/2026",
    version: "v2.7.0",
    title: "Sistema visual à prova de envelhecimento",
    description: "Redesign do sistema visual: um acento só, sem sombra, gradiente ou blur, tipografia de três níveis, paleta validada para contraste e daltonismo e folha de impressão. A doutrina passa a ser verificada por testes.",
    changes: [
      "A paleta passa a viver em src/styles/tokens.css, com tema claro e escuro trocando os mesmos nomes semânticos; a escala gray invertida dentro de .dark e seus overrides com !important saem do global.css, e o tema escuro deixa de declarar cor.",
      "O acento deixa de ser #0D9488, que reprovava AA com 3,35:1 sobre o papel, e passa a #0F5F5A com 6,70:1. Todos os 24 pares texto por superfície passam AA no claro e no escuro.",
      "Sombra, gradiente, blur, raio de 16px e a animação do selo de disponibilidade são removidos: a hierarquia passa a vir de fio de 1px e espaço em branco. O componente PaperCard é aposentado em favor de seções separadas por fio.",
      "Títulos deixam o itálico e o tracking largo; rótulos de seção usam uma utility .label única no lugar de quatro combinações repetidas à mão.",
      "Cabeçalhos de seção perdem os 15 ícones decorativos e a barra de tecnologia da home passa de oito logos para lista de texto.",
      "A medida de leitura deixa de ser 896px fixos e passa a 68ch, então continua correta se a fonte mudar.",
      "Acessibilidade: anel de foco duplo visível em escala de cinza, item ativo de navegação com fio e aria-current, suporte a prefers-contrast e forced-colors, alvos de toque de 24px e rótulos acessíveis distintos para links de mesma instituição.",
      "Entra folha de impressão: fundo branco, menu oculto, URL do link externo entre parênteses e fios entre seções.",
      "A listagem do journal perde o CTA Ler Artigo repetido em cada post (o título já é o link) e os links externos param de exibir seta dupla.",
      "Novo portão de testes: tests/timeless.test.ts reprova sombra, blur, gradiente, animação, raio grande, cor fora do sistema e !important; tests/tokens.test.ts valida contraste AA e distinguibilidade sob protanopia, deuteranopia e tritanopia; tests/print.test.ts cobre a impressão.",
      "Decisão sobre gráficos registrada em agent_docs/graficos.md, com o componente DataFigure e uma paleta de quatro séries validada para daltonismo.",
    ]
  },
  {
    date: "07/10/2026",
    version: "v2.6.2",
    title: "Publicação no SBIE 2026",
    description: "Adição do artigo Evaluating SLMs for Predicting Tabular Data, publicado nos anais do SBIE 2026, à lista de publicações e à página de downloads, com DOI e link direto para os anais da SBC.",
    changes: [
      "Artigo \"Evaluating SLMs for Predicting Tabular Data: An Essay on Higher Education Dropout\" (SBIE 2026) entra nas publicações acadêmicas, com resumo e DOI.",
      "Publicações passam a exibir um segundo link de acesso, para os anais, quando ele existe além do DOI; o rótulo do link é configurável por publicação (a entrada do WTICIFES segue com o rótulo padrão).",
      "O PDF do artigo passa a ser servido localmente em /papers/ e listado na página de downloads, ao lado da entrada do WTICIFES.",
    ]
  },
  {
    date: "30/09/2026",
    version: "v2.6.1",
    title: "Menu Superior: saída do link Modificações",
    description: "O link \"Modificações\" deixa o menu de navegação, onde duplicava o rodapé; o menu ganha espaço e o changelog continua acessível pelo rodapé.",
    changes: [
      "Link \"Modificações\" removido do menu de navegação superior (desktop e mobile) — o mesmo destino já está no rodapé de todas as páginas. A página /changelog segue publicada, com canonical e no sitemap.",
    ]
  },
  {
    date: "30/09/2026",
    version: "v2.6.0",
    title: "Publicação no WTICIFES 2026",
    description: "Adição do artigo Commit2GemPress, publicado no WTICIFES 2026, à lista de publicações e à página de downloads, com suporte a publicações sem DOI.",
    changes: [
      "Artigo Commit2GemPress (WTICIFES 2026) entra nas publicações acadêmicas da página de pesquisa, com resumo e link para o repositório institucional.",
      "Publicações sem DOI passam a exibir o link do repositório de origem, em vez de rotular qualquer link de acesso como DOI.",
      "O PDF do artigo passa a ser servido localmente em /papers/ e listado na página de downloads.",
    ]
  },
  {
    date: "23/09/2026",
    version: "v2.5.0",
    title: "Auditoria de Design: Dark Mode, Acessibilidade & Contraste",
    description: "Correção dos defeitos encontrados na auditoria visual e de acessibilidade: dark mode controlado pelo toggle, código legível no escuro, busca do journal funcionando após navegação, contraste conforme WCAG 2.2 AA e limpeza de dependências mortas.",
    changes: [
      "Dark mode corrigido: os utilitários dark: eram compilados para @media (prefers-color-scheme) e ignoravam o botão do site — com o sistema em escuro e o site em claro, títulos ficavam em 1,24:1. Agora seguem a classe .dark do <html>, e os degraus gray-300/600/800 que faltavam na paleta escura foram definidos (links de formação estavam em 1,21:1).",
      "Código legível no tema escuro: o tema único do Shiki pintava o código #24292E sobre fundo escuro (1,18:1). Passa a usar tema duplo (github-light no claro, github-dark no escuro).",
      "Busca do journal volta a funcionar ao navegar pelo menu: o listener estava preso ao DOMContentLoaded e o ClientRouter não o dispara de novo (13/13 artigos chegavam pelo menu contra 1/13 em carga direta). Recebeu contagem de resultados, estado vazio, rótulo acessível e placeholder com contraste.",
      "Correção de dois defeitos de renderização: classes escritas com entidade HTML literal (class=&quot;...) nunca aplicavam o estilo, e um trecho em **negrito** aparecia como texto literal na página de pesquisa.",
      "Contraste conforme WCAG 2.2 AA: text-gray-400 (2,33:1 a 2,60:1) virou gray-600 e todo text-gray-500 (4,41:1, logo abaixo do mínimo de 4,5:1) virou gray-600 em 57 pontos; estados ativos, pílulas de tag e skip link passaram de teal-600 (3,66:1) para teal-700 (5,5:1); anel de foco padronizado em teal-700, com teal-300 no tema escuro.",
      "Tamanhos de texto: 33 usos entre 8px e 10px subiram para 10px e 11px.",
      "Alvos de toque: botões da navbar, tema e marca com 44px e menu mobile com 8 links de 44px; links de texto autônomos (rodapé, DOI, 'Ver todos', 'Voltar ao Journal', empresas) receberam área de toque de 24px. Não havia falha da WCAG 2.5.8, mas o alvo de 16px era desconfortável no dedo.",
      "Marcadores da Formação Acadêmica unificados em `circle-dot` (os dois registros da UniSenac estavam com `square`, sem relação com o nível do curso) e removidas as classes de tamanho de fonte aplicadas a ícones, que não tinham efeito: o componente fixa o SVG em 16px, e o tamanho de fonte não encolhe SVG com dimensão explícita. Efeito visual apenas nos marcadores, que agora são todos iguais.",
      "Rodapé com links (RSS e Modificações) e chamada 'Acessar repositório' da página de downloads sempre visível, em vez de só no hover.",
      "Fontes: 18 arquivos para 8 conteúdos distintos — Manrope e JetBrains Mono são variáveis e agora são declaradas por faixa de peso, eliminando ~74 KB redundantes por página.",
      "Ícones de ResearchGate e Medium com marcas próprias (antes um quadrado vazio e um globo).",
      "Higiene: dependências sem uso (@fortawesome/fontawesome-free, swiper) e assets legados (public/data.js, public/stack.json) removidos; utilitários prose-code/prose-ul que não compilavam no Tailwind 4 substituídos por CSS explícito.",
    ]
  },
  {
    date: "23/09/2026",
    version: "v2.4.0",
    title: "Auditoria Técnica: Canonical, Metadados & Performance",
    description: "Correção de canonical e dados estruturados, cards Open Graph por artigo, metadados únicos e ativos servidos localmente em vez de CDNs de terceiros.",
    changes: [
      "Canonical, og:url e twitter:url agora são auto-referentes em todas as páginas — 7 páginas de topo e 27 de tag apontavam para a home, fundindo-as no índice de busca.",
      "Dados estruturados: WebSite e Person (com Scholar, ORCID, Lattes, ResearchGate, Semantic Scholar, GitHub, LinkedIn e Medium) em todas as páginas; BlogPosting e BreadcrumbList nos artigos.",
      "Cards Open Graph 1200x630 gerados por artigo (pnpm og): o og:image de cada post respondia 404.",
      "Fontes, avatar e ícones da stack passam a ser servidos localmente — Google Fonts, Gravatar e CDNs de terceiros saíram do caminho crítico.",
      "Metadados únicos por página e título/descrição dentro do limite de exibição da busca; título editorial longo é preservado no texto visível via campo seoTitle.",
      "URLs de tag normalizadas (educação e educacao eram duas páginas para o mesmo assunto), com noindex, canonical e H1 próprios.",
      "Sitemap com lastmod real por artigo, em vez da data do build carimbada em todas as URLs.",
      "Prefetch restrito aos links de navegação: o prefetch global custava uma long task de ~1,1s no carregamento.",
      "Correção de dois PDFs de publicação que respondiam 404 na página de downloads.",
      "Página 404 personalizada e transições respeitando prefers-reduced-motion.",
      "Publicação do artigo sobre o levantamento de GPUs na pesquisa acadêmica brasileira (RNP).",
    ]
  },
  {
    date: "29/07/2026",
    version: "v2.3.0",
    title: "Unificação de Ícones, View Transitions & Pesquisa",
    description: "Remoção completa do FontAwesome CDN, navegação SPA-like com transições, correção e expansão da página de publicações acadêmicas.",
    changes: [
      "Substituição do FontAwesome 6.7 (CDN blocking) por Lucide Icons nativos — migração de 7 páginas e 2 arquivos de dados, 0 referências residuais.",
      "Adição de mapeamentos de ícones faltantes no componente Icon.svelte (user, code, book, award, certificate, clock-rotate-left, magnifying-glass-chart) + SVG inline da Google.",
      "Navegação SPA-like com Astro ClientRouter e fallback animate.",
      "Link skip-to-content para navegação por teclado (acessibilidade).",
      "Texto 'fgscaglioni' na navbar sincronizado com o breakpoint do menu desktop (lg:inline).",
      "Correção da página de pesquisa: venue movido para linha própria entre ano e título.",
      "Publicações acadêmicas revisadas: títulos corrigidos conforme DOI, autorias verificadas (BJPT, LACLO, Trials), publicações removidas/adicionadas, ordenação decrescente por ano.",
      "Remoção de dependência externa (CDN FontAwesome) — ~40KB economizados no carregamento crítico.",
    ]
  },
  {
    date: "26/06/2026",
    version: "v2.2.0",
    title: "Navbar Expandida & Container Mais Largo",
    description: "Navbar agora exibe todos os 8 links de navegação, container ampliado e componente extraído para eliminar duplicação.",
    changes: [
      "Navbar expandida de 6 para 8 links — Social e Changelog agora visíveis no menu.",
      "Criação do componente NavLink, eliminando duplicação da lógica de link ativo entre desktop e mobile.",
      "Container principal aumentado de max-w-3xl para max-w-4xl (768px → 896px).",
      "Fonte dos links da navbar aumentada de text-xs para text-sm.",
      "Breakpoint do menu ajustado de sm (640px) para lg (1024px) para acomodar os 8 itens."
    ]
  },
  {
    date: "25/06/2026",
    version: "v2.1.1",
    title: "Blog Engine, Testes Automatizados & Dark Mode",
    description: "Suite de testes com Vitest, novos posts, dark mode toggle, otimizações de performance e dark theme.",
    changes: [
      "Suite de testes automatizados com Vitest — 5 suites, 77 testes, incluindo teste de build.",
      "Implementação do Dark Mode Toggle com persistência em localStorage e fallback para preferência do sistema.",
      "Navbar responsiva para mobile com menu hamburger.",
      "Novos posts: Falácias Lógicas, Perceptron, Transformers (Attention Is All You Need).",
      "Campo updated opcional no frontmatter dos posts + tags exibidas no topo dos artigos.",
      "Campo ogImage opcional para personalizar Open Graph por post.",
      "Otimizações de performance: prefetch (hover), preconnect de CDNs, preload de fontes.",
      "Refatoração: PageHeader e dados extraídos em componentes, limpeza de assets mortos.",
      "Correção: navbar destaca Journal como ativo em sub-rotas do blog.",
      "Correção: formação i9 atualizada para 2024-2026 (concluída).",
      "CI/CD: atualização das GitHub Actions e fix da versão do Node para pnpm 11."
    ]
  },
  {
    date: "26/05/2026",
    version: "v2.1.0",
    title: "Ajuste na Formação & Limpeza de Hovers",
    description: "Inclusão da titulação em Direito Público e simplificação da responsividade de interações.",
    changes: [
      "Adição da Pós-Graduação em Direito Público pela i9 (2024) no fluxo de formação acadêmica.",
      "Remoção completa de transições tridimensionais (translateY) e efeitos hover ativos para garantir um design 100% minimalista e estático."
    ]
  },
  {
    date: "26/05/2026",
    version: "v2.0.0",
    title: "Redesign Dark Glassmorphism & Novo Blog Engine",
    description: "Transição completa do layout brutalista para uma experiência premium de coluna única focada em mobile-first.",
    changes: [
      "Substituição do antigo menu lateral por uma Navbar flutuante superior no topo da página.",
      "Implementação do Blog/Journal Engine integrado ao Content Layer (Astro v5+ Collections) com carregador de arquivos markdown globais.",
      "Criação da nova seção de Pesquisa Acadêmica (/research) com indexação de artigos publicados (BJPT, CBIE).",
      "Ocultação seletiva de proficiências linguísticas (Chinês) no ambiente público em aderência com o currículo privado do Obsidian."
    ]
  },
  {
    date: "25/05/2026",
    version: "v1.2.0",
    title: "Seção de Downloads & Repositório de Artigos",
    description: "Criação da página dedicada a disponibilização de PDFs científicos e dissertações.",
    changes: [
      "Criação da rota `/downloads` para centralizar materiais e PDFs.",
      "Correção de links quebrados integrados à base de dados do PubMed."
    ]
  },
  {
    date: "24/05/2026",
    version: "v1.1.0",
    title: "Portfólio & Estilização Inicial",
    description: "Lançamento da primeira versão do portfólio interativo de projetos mobile e web.",
    changes: [
      "Criação da estrutura de dados de projetos (Lookpest, My Safe Back).",
      "Padronização visual e estilização de badges de tecnologias e stacks."
    ]
  }
];
