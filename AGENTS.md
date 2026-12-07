# AGENTS.md — fgscaglioni.dev.br

Regras para trabalhar neste repositório. Narrativa do projeto em `README.md`; detalhe por assunto em
`agent_docs/`, lido só quando a tarefa pede.

## Antes de começar

- `pnpm` é o gerenciador (npm e yarn não). Portão: `pnpm build && pnpm test` saem 0; o teste lê
  `dist/`, então rode `build` antes de testar depois de mexer em `src/`.
- Toda atualização do site entra no changelog na mesma alteração, no topo de
  `src/data/changelogData.ts`.
- Push para `main` é deploy: nunca merge nem PR para `main` sem ordem explícita.
- Cor e tamanho de fonte vêm de `@fgscaglioni/design`; hex e `font-size` literal não entram em
  componente — valor novo vai para o pacote, não para a página.
- O CSS do sistema é unlayered: utilitário do Tailwind não vence a classe do sistema na mesma
  propriedade. Para fugir de um componente, escreva regra no CSS do site.
- Texto visível em português; nome de arquivo, tipo, função e comentário em inglês.

## Como se constrói

- Toda página passa `title` e `description` ao `BaseLayout`; canonical, OG e JSON-LD saem dele, não
  da página.
- Post novo, renomeado ou com título ou tags alterados exige `pnpm og` antes do build.
- Asset novo é local: `public/` (servido na raiz) ou `src/assets/` (processado pelo Astro). CDN de
  terceiro não.
- Nunca escrever `/public/...` em URL — em Astro o `public/` é a raiz do site — e nunca usar
  entidade HTML em prop de componente (`title="A &amp; B"` renderiza literal, porque atributo
  estático não é decodificado). Escreva `&`.
- Commit com prefixo `feat:` / `fix:` / `refactor:` em inglês, específico. Não reescrever histórico
  publicado (`--amend`, `rebase`, `push --force`) e nunca commitar `dist/` ou `.astro/`.
- Nada se corrige no HTML de `dist/`: a correção é na fonte, e o build é descartável.
