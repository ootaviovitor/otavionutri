# Movimento da Home — "O Fio da Consulta"

Documento de referência do sistema de movimento da landing (`/`). O fio
condutor atravessa a página em quatro atos, e a **Pausa Zero** (`#orientacao-zero`)
é o único bloco sem pressa: um respiro deliberado entre progresso e decisão.

Tudo é feito com **CSS + IntersectionObserver + requestAnimationFrame**, sem
dependências novas, dentro da CSP atual. As regras de movimento são escopadas em
`[data-page="landing"]` e não alteram `/start-2027`, `/privacidade` ou
`/descadastro`.

## Princípios

- **Conteúdo visível no SSR.** A opacidade inicial dos reveals só existe depois
  da hidratação (`html[data-reveal-ready="true"]`); sem JS ou com
  `prefers-reduced-motion: reduce`, tudo aparece imediatamente.
- **Só o que compõe.** Anima-se apenas `transform`, `opacity`, `clip-path` e
  `stroke-dashoffset` (mais `grid-template-rows` exclusivamente no painel do
  FAQ). Nunca `filter`, `box-shadow`, `height` em loop, `top/left`, nem
  paralisar o scroll além do gesto da abertura.
- **Três verbos:** *desenhar* (hairlines e traços que se completam), *elevar*
  (o card sobe 2px no hover) e *aquecer* (bronze/champagne no foco, hover e
  linha ativa).
- **Orientação, não gamificação.** O fio lateral e os marcadores usam
  `aria-current="location"`, âncoras nativas e `aria-hidden` em tudo o que é
  decorativo. Nem confete, nem letra por letra, nem parallax em texto.
- **Um feixe por tela.** Cada seção tem um gesto dominante; microinterações
  (hover, foco, acordeão) são discretas e saem do caminho.

## Tokens (`app/tokens.css`)

| Token | Valor | Uso |
| --- | --- | --- |
| `--dur-fast` | `180ms` | hover, foco, ícones, trilhos |
| `--dur-base` | `280ms` | mudanças de estado (header, abas, tema) |
| `--dur-reveal` | `520ms` | revelação padrão de itens |
| `--dur-item` | `420ms` | entrada de cada item dentro de uma cena |
| `--dur-sheet` | `880ms` | descida da folha do Contexto (abertura) |
| `--dur-return` | `560ms` | retorno da folha ao herói |
| `--dur-marker` | `900ms` | desenho de hairlines longas (marcadores, fio) |
| `--stagger` | `55ms` | intervalo entre itens revelados |
| `--ease-out` | `cubic-bezier(0.16, 1, 0.3, 1)` | padrão, saída rápida |
| `--ease-inout` | `cubic-bezier(0.65, 0, 0.35, 1)` | transições simétricas |
| `--ease-sheet` | `cubic-bezier(0.22, 1, 0.36, 1)` | movimento longo da folha/hero |
| `--site-header-h` | `calc(4.75rem + 1px)` | altura de referência do header sticky |
| `--site-header-h-compact` | `calc(4.05rem + 1px)` | header compacto no scroll |

O header compacto (experimento P2) usa uma variável local `--header-h` no
`.site-header`; o token global `--site-header-h` permanece como referência de
offsets (`scroll-margin-top`, diagrama sticky).

## Estrutura em quatro atos

| Ato | Marcador | Seções |
| --- | --- | --- |
| I — Abertura | — | Hero + Contexto (folha do gate) |
| II — Método | `II — Método` | Proposta, Metodologia, Portal |
| III — Percurso | `III — Percurso` | Jornada, Orientação Zero, Sobre |
| IV — Decisão | `IV — Decisão` | Pré-consulta, Dúvidas (FAQ), CTA final, Newsletter |

Os marcadores (`components/ui/ActMarker.tsx`) são a única copy nova. São
`aria-hidden` e trazem apenas numeral + nome curto do ato (dados em
`actChapters` / `actBySection` em `lib/content/landing.ts`). No mobile, o header
exibe o ato atual (`II · Método`) como orientação discreta.

## Coreografia por seção

### 1. Abertura / Gate (desktop ≥ 60rem, ponteiro fino, sem reduced-motion)

- `OpeningGate` mantém o hero fixo abaixo do header e a folha do Contexto
  (`#contexto`) desce no primeiro gesto (wheel, toque, teclado ou clique em
  `[data-gate-forward]`).
- **Antecipação:** 70ms antes de a folha partir. O véu quente do hero
  (`::after`) acende em `300ms` com atraso de `140ms`; a folha sobe com
  `--dur-sheet` (`880ms`, `--ease-sheet`).
- O conteúdo do Contexto entra com `--dur-item` (`420ms`) e stagger
  `55ms`, começando em `470ms` (quando o easing já cumpriu ~95% do percurso).
- Uma hairline bronze (`#contexto::before`) se desenha em `--dur-marker`
  (`900ms`) a partir de `220ms`.
- O estado só fecha em `transitionend` de `transform` na folha, com timeout de
  segurança (`ENTER_FALLBACK_MS = 1020ms`, `RETURN_FALLBACK_MS = 640ms`). O
  retorno (wheel/toque para cima no topo) leva `--dur-return` (`560ms`).
- Pulo instantâneo (âncora, âncora do fio ou scroll programático) marca
  `data-gate-instant="true"` e encurta a entrada do conteúdo para `320ms` /
  `30ms` de stagger.
- Foco e `inert` são sincronizados a cada estado: no herói, `#contexto` fica
  inerte; assentado, o título do Contexto recebe foco; ao voltar, o cue do
  herói é focado quando o foco estava na folha.

### 2. Fio condutor (`ThreadRail`)

- Rail fixo de 1px na margem esquerda, apenas em telas `≥ 75rem`.
- Aparece depois que o Contexto passa (para não competir com a abertura),
  preenche com `scaleY(var(--thread-progress))` lido via rAF no scroll e marca
  o nó ativo com `data-active` + `aria-current="location"`.
- Nós concluídos ficam `data-passed="true"`; ao final (`progress ≥ 0.999`),
  `data-complete="true"`. Rótulos aparecem em hover/foco (`visibility` oculta
  o rail fora de uso, mantendo o foco por teclado previsível).

### 3. Contexto

- Lista com hairlines: cada item `context-item` tem uma linha bronze em
  `::after` que se desenha em `760ms` com atraso
  `calc(120ms + var(--reveal-index) * var(--stagger))`.

### 4. Proposta (verbo *elevar* + *desenhar*)

- `value-card` eleva 2px no hover (`translate: 0 -2px`) e a hairline inferior
  (`::after`) se desenha em `420ms` no hover/foco.

### 5. Metodologia (diagrama + linhas)

- O diagrama (orbit, core, nós, raios) se revela com stagger por pilar
  (`sono` → `hidratacao` → `atividade` → `alimentacao`), traços com
  `stroke-dashoffset` de `880ms`.
- `ScrollStoryEffects` observa cada `.pillar-row` numa banda de leitura
  (`-35% / -45%`) e define `data-active-pillar` no layout; a linha ativa e o
  nó/raio correspondente acendem. O vínculo é bidirecional também no hover
  (linha ↔ nó ↔ raio).

### 6. Portal do Paciente (abas direcionais)

- Abas `role="tablist"` com indicador deslizante de 2px
  (`--tab-x`/`--tab-w` medidos e acompanhados por `ResizeObserver`).
- O painel remonta com `key={activeTab.id}` e `data-direction="forward" |
  "backward"`: avançar entra pela direita (`translateX(22px)`), voltar entra
  pela esquerda (`translateX(-22px)`), ambos em `340ms`. No mobile as abas
  quebram linha e o indicador fica oculto.
- Navegação por setas/Home/End mantém o foco na aba.

### 7. Jornada (trilho de progresso)

- No mobile (`< 44rem`), um trilho vertical de 1px atravessa a coluna e
  preenche com `scaleY(var(--journey-progress))` (transição `700ms`) conforme
  os passos são alcançados. Cada card recebe `data-reached="true"` (número e
  borda aquecem) via IntersectionObserver, uma vez por passo.

### 8. Orientação Zero — a pausa

- Único bloco full-bleed sem cards: tipografia display grande, duas colunas
  (texto + lista de princípios com hairlines), gradiente radial bronze muito
  discreto no topo.
- Stagger próprio de `90ms` e revelação mais lenta (`640ms`) para criar
  respiro entre a Jornada e o Sobre.

### 9. Sobre

- Credenciais (`credential-row`) desenham a hairline em `::after` (780ms,
  atraso pelo `--reveal-index`) e a hairline do retrato se completa.
- Foco/realce em champagne.

### 10. Pré-consulta, FAQ e CTA final

- Pré-consulta mantém a caixa com hairline superior desenhada na revelação.
- FAQ: painel com `grid-template-rows: 0fr → 1fr` (única exceção permitida) e
  `inert` quando fechado; o item aberto aquece a borda inferior.
- CTA final: ao entrar em vista, um feixe de luz atravessa o cartão uma única
  vez (`landing-cta-sweep`, `1500ms`, atraso `180ms`), o fio do ícone se desenha
  (`stroke-dashoffset`, `620ms`, atraso `320ms`) e o hover/foco desloca o
  ícone 2px.
- Newsletter e rodapé: rodapé tem `data-reveal`; o símbolo da marca
  (`footer-symbol`, só na home) completa o fio com `clip-path` + opacidade
  (`1100ms`/`900ms` com atrasos escalonados). Em outras páginas fica
  `display: none`.

### 11. Header no scroll (P2)

- Com `data-scrolled="true"` (após 24px), o header reduz a altura interna de
  `4.75rem` para `4.05rem` em `280ms`, encolhe a marca de 34px para 28px e o
  CTA desktop para 40px. O progresso de leitura fica exclusivamente no fio
  lateral — o header não tem barra de progresso própria.
- Em `< 56rem`, o ato atual aparece como rótulo discreto em champagne
  (`II · Método`), oculto em telas `≤ 399px` para não disputar espaço com a
  marca. O scrollspy cobre todas as seções de `actBySection`.

## Eventos de analytics (`lib/analytics/track.ts`)

| Evento | Quando |
| --- | --- |
| `gate_complete` | folha do Contexto assentou (ou `transitionend`) |
| `gate_return` | folha voltou ao herói |
| `section_reach { section }` | primeira entrada de uma seção (ou do rodapé como `footer`) |
| `scroll_depth { percent: 25 \| 50 \| 75 \| 100 }` | marcos de profundidade de leitura, uma vez cada |
| `thread_complete` | profundidade 100% (fio concluído) |
| `journey_reach { step }` | passo da Jornada entra na banda de leitura |
| `portal_tab_change { tab }` | troca de aba no Portal do Paciente |
| `faq_open { item }` | abertura de uma pergunta do FAQ animado (home) |

## Reduced motion

- O gate e as revelações progressivas são desligados via
  `prefers-reduced-motion: reduce` (o gate também sai por `matchMedia` em
  runtime; o `RevealObserver` re-executa o setup ao mudar a preferência).
- No CSS, um bloco final zera `animation-delay`/`transition-delay` de tudo em
  `[data-page="landing"]`; `base.css` neutraliza animações e transições, e o
  bloco de reveal força `opacity: 1; transform: none`.
- Indicadores de estado (rail, diagrama, jornada, abas) continuam funcionando
  por troca de atributo/classe, sem transição.

## O que não animar

- `filter`, `box-shadow`, `height`, `top/left`, `background-position` em loops.
- Texto letra por letra, parallax em texto, confete, gamificação, scroll
  hijacking (exceto o gesto único do gate no herói).
- Novas dependências (GSAP, Framer Motion etc.) — a CSP não permite e o custo
  não se justifica.
- Propriedades fora do escopo da home: não editar regras globais que afetem
  `/start-2027`, `/privacidade` ou `/descadastro`.
