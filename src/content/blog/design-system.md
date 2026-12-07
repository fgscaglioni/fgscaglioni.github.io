---
title: "Design system"
pubDate: 2026-12-07
description: "O que é um design system, quais peças o compõem e por que a verificação automática pesa mais que os componentes."
tags: ["design system", "css", "arquitetura"]
draft: true
---

> **TL;DR:** design system é o contrato de decisões visuais do produto, distribuído como código e verificado a cada build. Componente é só a parte que se vê.

Um design system reúne as decisões que se repetem em toda interface (cor, tipografia, espaço, foco, tema) e as transforma em algo que o código consome em vez de reescrever. Ele responde a uma pergunta prática: quando eu abrir a terceira tela amanhã, vou ter que decidir de novo o tamanho do título e o tom do cinza? Se a resposta é sim, o que existe ali é um arquivo de CSS, não um sistema.

Uso como exemplo o sistema que eu construí e que hoje sustenta dois produtos, e falo do que ele é por dentro, do que ficou de fora de propósito e da peça mais importante dele, que não aparece em nenhuma tela.

## O que ele não é

Não é uma biblioteca de componentes. Uma biblioteca começa no botão: instala, importa, usa. O sistema começa antes, na decisão de que existe **um** raio de canto, **um** acento e **uma** escala de espaço, e qualquer peça nova obedece a isso.

Também não é guia de estilo em PDF nem prancha no Figma. Documento descreve a intenção; o sistema entrega a intenção em algo que o build consome. A diferença aparece na terceira pessoa que mexe no projeto: ela não precisa ler a prancha, precisa importar o CSS certo.

E não é framework: o meu não tem dependência nenhuma, são onze arquivos de CSS e dois de JavaScript.

## As partes, e o que cada uma resolve

| Peça | Pergunta que responde | No projeto |
|---|---|---|
| Tokens | Qual é a cor, o tamanho, o espaço? | `tokens.css`, nomeados por papel (`--bg`, `--text-2`, `--line`), nunca por aparência |
| Base | Como o HTML cru se comporta? | reset, tipografia, link, foco visível |
| Componentes | Como um botão, uma etiqueta, um campo se parecem? | `componentes.css` |
| Casca | Como a página se monta? | barra, menu, rodapé em `layout.css` |
| Leitura longa | Como um texto de dez minutos se comporta? | `prose.css`, com ritmo próprio entre blocos |
| Comportamento | Tema, acento, máscara de campo | `theme.js`, `mascaras.js` |
| Verificação | Como eu sei que continua valendo? | `check-tokens.mjs`, `check-exports.mjs` |

A ordem importa mais que o conteúdo. Token antes de componente, componente antes de página. Quem começa pelo botão acaba com trinta botões que se parecem quase iguais.

Essa divisão vem de fora, adotada pela metade. "Token" é o vocabulário de *design tokens*: o Design Tokens Community Group publica uma especificação de formato em rascunho, que declara não ser padrão do W3C nem estar na trilha de padronização. Uso o conceito, não o formato, porque os meus tokens são custom properties de CSS.

A separação por especificidade vem do ITCSS, de Harry Roberts, que organiza o CSS em sete camadas. Fiquei com três: `tokens.css` como *settings*, `base.css` juntando *generic* e *elements*, e `componentes.css`. Deixei *objects* e *utilities* de fora, o que a própria documentação do método permite, desde que a ordem das camadas presentes se mantenha. Do SMACSS, de Jonathan Snook, veio tratar layout como categoria própria; *state* e *theme* não viraram arquivo, porque estado mora no seletor e tema mora nos tokens.

As quatro peças restantes são minhas: leitura longa, documento A4, gráficos e impressão. Os dois métodos tratam de interface, não de texto de dez minutos nem de folha impressa.

A tipografia segue a mesma lógica de contrato. Inter, Inter Tight e JetBrains Mono são escolha estética, mas o que as sustenta é técnico. Na Inter eu ligo três variantes OpenType: `cv05` dá cauda ao "l" minúsculo para não confundir com "I" e "1", `cv11` simplifica o "a", `ss01` abre os dígitos. Na JetBrains Mono a distinção é nativa: "1", "l" e "I" têm desenhos diferentes e o zero tem ponto. Rótulo, número e código usam mono por isso.

O nome do token também é decisão. `--paper` e `--ink` descrevem a aparência e envelhecem na primeira troca de paleta; `--bg` e `--text` descrevem o papel e sobrevivem. Na última renomeação, o site inteiro trocou de cor sem nenhum componente saber.

## A verificação é a parte que ninguém pede

Aqui está o que separa um sistema de um conjunto de arquivos bonitos: um script que mede e reprova.

O meu recalcula, a cada execução, a razão de contraste de cada par de cores nos dois temas: piso de 4,5:1 para texto e 3:1 para borda de controle, critérios 1.4.3 e 1.4.11 da WCAG 2.1. Mede a distância em CIE Lab entre o acento e as cores de estado, com piso de ΔE 15, e simula protanopia, deuteranopia e tritanopia para garantir que os quatro tons de série continuem distinguíveis. A simulação projeta as cores no espaço LMS, que é onde a confusão de cada tipo de dicromacia acontece. São 46 verificações na última execução.

Parece exagero até o dia em que um ajuste no cinza secundário derruba o par para 4,3:1. A olho nu passa; na medição, não.

Da WCAG 2.2 o sistema herda outro critério, o 2.5.8, tamanho de alvo: 24 px é o mínimo, e o meu usa 36 px em botão e ícone e 40 px em campo. Esse o script não mede. O alvo vem de token, com valor fixo, e a conferência é manual, o que é a diferença entre o que a verificação garante e o que o projeto decide e documenta.

Do lado do site existe um segundo arquivo de teste, que reprova sombra, gradiente, desfoque, raio acima de 2 px e cor fora do sistema. A doutrina visual (papel, tinta e fio) não depende da minha disciplina no dia em que estou com pressa. Ela é teste.

Essa mesma verificação pegou um erro que eu não teria visto: impressão a partir do tema escuro levava texto cinza-claro para a folha branca. No papel não existe tema escuro. A correção foi remapear os tokens dentro de `@media print` para as cores de sistema (`Canvas`, `CanvasText`, `GrayText`).

## Consistência entre site e aplicativo

Ter o sistema em um repositório separado resolve o problema que mais custa caro: a cópia. O site e o aplicativo de teleprompter consomem o mesmo pacote, cada um fixado numa versão por tag do git.

Não é burocracia, é o que permite divergir de propósito. Cada consumidor atualiza quando precisa, com um `pnpm install` e uma linha no `package.json`. O que não pode divergir (cor, tipografia, foco, contraste) vem do mesmo lugar.

O caso que me ensinou o valor do contrato foi o tema. O visitante escolhe escuro, clica no menu, e a página seguinte abre clara. O roteador de transição do Astro substitui os atributos do `<html>` pelos da página nova, que é estática e não conhece a preferência salva. O sistema não podia resolver isso sozinho: ele não sabe se o consumidor navega por troca de documento. A solução ficou no consumidor, que guarda `data-theme` e `data-accent` antes da troca e reaplica depois.

Ficam duas lições. Toda conveniência de navegação moderna cria um estado que precisa ser reidratado, então trate o atributo como dado, não como decoração. E contrato sem dono não se cumpre sozinho: o sistema define o formato do estado, quem troca a página preserva.

## A fronteira: o que fica de fora

Um sistema morre de duas formas: por rigidez e por inchaço. A rigidez expulsa o time; o inchaço quebra a regra de não ter dependência.

Quando levei um mapa com tiles para o site, o mapa ficou fora do pacote. O Leaflet é dependência externa e o sistema não tem nenhuma. O que ele já oferecia para geografia era uma receita de mapa em SVG com classes próprias, para quem desenha dado em vez de consultar serviço.

O carrossel de capturas quase entrou. A parte de CSS é genérica, mas o comportamento de teclado, o diálogo de zoom e a sincronização entre os dois ainda estavam em movimento. Peça que muda toda semana no sistema obriga consumidor a atualizar toda semana.

A regra que uso: entra no pacote o que dois consumidores vão querer e o que já parou de mudar. O resto é decisão de produto.

## Referências, e o que é decisão minha

O repositório guarda um arquivo de proveniência que separa quatro tipos, e a distinção entre os dois primeiros é a que quase todo projeto borra.

Norma é o que uma autoridade publica e se pode auditar: a WCAG 2.1 e a 2.2 são recomendações do W3C, com critérios de sucesso testáveis e respaldo legal em vários países. Convenção de engenharia é o que vale porque o projeto adotou: o SemVer é um contrato para versionar API pública, e o Keep a Changelog se apresenta como opinião do autor, não como verdade.

Depois vêm plataforma, que é o que o navegador oferece, como `color-mix()`, `<dialog>` nativo e `prefers-color-scheme`; e decisão de autor, que é o que não tem fonte externa: paleta acromática com um acento, raio de 2 px, zero sombra, marca como palavra em minúsculas.

Nada ali é citação inventada, e o que não tem referência primária fica marcado como pendência. A mais honesta do meu arquivo é a das matrizes de dicromacia. O método de projeção no espaço LMS é o de Brettel, Viénot e Mollon (1997). O script usa matrizes de RGB para RGB, e o artigo não as publica nessa forma: elas derivam da projeção, mas a conferência dos coeficientes segue aberta. Publicar como citação fechada seria pior que admitir o buraco.

Essa separação tem função prática: quando alguém discorda de uma decisão, fica claro sobre o que se discute. Contraste mínimo não está em negociação. O raio de 2 px está.

## Versão, e o imposto que ela cobra

Sistema distribuído por tag do git tem uma tentação: repetir o número da versão em todo arquivo. Fiz isso por meses. O resultado foi uma dúzia de cabeçalhos afirmando versões diferentes, dois deles três releases atrás, e um release que exigia editar treze arquivos para não mudar nenhuma regra.

Hoje a versão vive em quatro lugares checados pelo script, mais o changelog. E aqui está a parte que eu deixei pela metade: o script confere `package.json`, README, especificação e índice, e o `CHANGELOG.md` entra por disciplina, não por verificação. O Keep a Changelog recomenda uma seção do que ainda não foi lançado e data em ISO 8601; sigo a data, sem a seção. É o próximo item a automatizar, porque documentação que se diz fonte única e diverge em silêncio é pior que documentação assumidamente parcial.

Publicar virou: mesclar, criar tag, instalar no consumidor, provar o build num diretório limpo. Esse último passo separa "funciona aqui" de "funciona": copio a árvore para um diretório sem `node_modules` e com store de pacotes vazio, e rodo a instalação como o CI roda. Foi esse teste que revelou uma dependência apontando para o diretório vizinho, que derrubaria o deploy.

## O que fica

Design system é o que sobra quando você tira a interface: um conjunto pequeno de decisões com nome, um jeito de distribuí-las e uma prova de que continuam valendo. O componente é a superfície; o contrato é a estrutura.

Se você mantém um site e um aplicativo com a mesma cara, a pergunta que decide o investimento não é "quantos componentes eu tenho", e sim "quantas decisões eu tomo duas vezes". Comece pelas que doem: cor, espaçamento, foco e tema. Escreva a verificação antes do terceiro componente. E deixe de fora, sem culpa, tudo que ainda está mudando toda semana.

## Fontes

Normas de acessibilidade, do W3C:

- WCAG 2.1, W3C Recommendation, 2018. https://www.w3.org/TR/WCAG21/
- WCAG 2.2, W3C Recommendation, 2023. https://www.w3.org/TR/WCAG22/

Convenções de engenharia, adotadas por escolha, não por autoridade:

- Semantic Versioning 2.0.0. https://semver.org/lang/pt-BR/
- Keep a Changelog 1.1.0. https://keepachangelog.com/pt-BR/1.1.0/

Métodos de arquitetura de CSS e vocabulário de tokens:

- ITCSS, Harry Roberts. https://www.xfive.co/blog/itcss-scalable-maintainable-css-architecture/
- SMACSS, Jonathan Snook. http://smacss.com/book/categorizing
- Design Tokens Format Module, Design Tokens Community Group (rascunho, não é padrão do W3C). https://www.designtokens.org/tr/drafts/format/

Tipografia:

- Inter e Inter Tight (Rasmus Andersson), SIL Open Font License 1.1. https://rsms.me/inter/
- JetBrains Mono (JetBrains), SIL Open Font License 1.1. https://www.jetbrains.com/lp/mono/

Simulação de dicromacia:

- Brettel, Viénot e Mollon (1997), simulação no espaço LMS. As matrizes RGB→RGB do script derivam dela e seguem como pendência de conferência no repositório do sistema.
