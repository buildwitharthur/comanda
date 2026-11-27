---
name: design-tokens
description: Design tokens da plataforma Comanda (identidade visual, cores, fontes, espaçamento, arredondamentos, bordas, sombras, animações e tokens de componentes) para os módulos web e mobile. Use sempre que for criar ou alterar interface, estilizar componentes, escolher cores de status do pedido, de ocupação de mesa ou de role, configurar tema claro/escuro, ou gerar os arquivos de tema do web e do mobile.
---

# Design tokens: Comanda

**Comanda**: _"Do salão à cozinha, sem papel."_ Logo, favicons, ícones e demais assets ficam em [`assets/brand/`](assets/brand/README.md).

Este documento descreve a linguagem visual compartilhada entre **web** e **mobile** e é a **fonte de verdade** dos tokens. Os arquivos de tema de cada cliente (variáveis CSS no web, objeto de tema no mobile) são gerados a partir dele, mantendo os mesmos nomes de token. Ao mudar um valor, mude aqui primeiro e depois propague para os clientes.

## Regras de uso

- O código dos clientes consome **tokens semânticos** (`theme.*`) e **de componentes** (`component.*`). Primitivos (`color.brasa.600`) só aparecem na definição dos tokens semânticos, nunca direto nos componentes.
- Nada de cor, tamanho, sombra ou duração "solta" no código. Se faltar um token, ele é adicionado a este documento primeiro.
- Status do pedido, ocupação de mesa e role **nunca são comunicados só por cor**: sempre há rótulo de texto (e, se possível, ícone).
- Texto respeita WCAG AA (4.5:1 para texto normal). Os pares abaixo já foram escolhidos para isso.
- Animações respeitam `prefers-reduced-motion` (web) e Reduce Motion (mobile). Ver [Movimento](#movimento).

## Camadas

```
Primitivos ──────────> Semânticos (theme.light / theme.dark) ──────────> Componentes
color.brasa.600        theme.light.action.primary.bg                     component.button.*
space.4, radius.md     theme.*.status.PENDING.bg                        component.ticket.*
```

## Temas

| Tema    | Onde usar                                                                                     |
| ------- | --------------------------------------------------------------------------------------------- |
| `light` | Padrão do **web** (admin) e do **painel do garçom**.                                          |
| `dark`  | Recomendado para o **painel da cozinha**: menos reflexo, leitura à distância e turnos longos. |

Os dois temas têm exatamente as mesmas chaves. Componentes referenciam a chave semântica, e trocar de tema é só trocar o conjunto de valores.

## Cores primitivas

| Paleta       | Papel                                                                         |
| ------------ | ----------------------------------------------------------------------------- |
| `brasa`      | Marca. Ações primárias, destaque, mesa ocupada, role KITCHEN.                 |
| `sal`        | Neutros quentes: superfícies, textos, bordas, status SENT.                    |
| `manjericao` | Sucesso, mesa livre, status FINISHED.                                         |
| `acafrao`    | Atenção, status PENDING.                                                      |
| `anil`       | Informação, status IN_PREPARATION, role WAITER.                               |
| `pimenta`    | Erro, ação destrutiva, status CANCELED. Carmim, distinto do laranja da marca. |
| `berinjela`  | Só para a role ADMIN.                                                         |

| Tom | brasa     | sal       | manjericao | acafrao   | anil      | pimenta   | berinjela |
| --- | --------- | --------- | ---------- | --------- | --------- | --------- | --------- |
| 0   | —         | `#FFFFFF` | —          | —         | —         | —         | —         |
| 25  | —         | `#FCFBF9` | —          | —         | —         | —         | —         |
| 50  | `#FFF4ED` | `#F8F6F3` | `#EFFAF3`  | `#FFFBEB` | `#EEF4FF` | `#FEF2F3` | `#F6F3FF` |
| 100 | `#FFE6D5` | `#F0EDE8` | `#D8F3E1`  | `#FEF3C7` | `#DCE7FE` | `#FDE3E5` | `#ECE6FE` |
| 200 | `#FECCAA` | `#E2DDD5` | `#B3E5C6`  | `#FDE68A` | `#BFD3FE` | `#FBCCD1` | `#DACFFD` |
| 300 | `#FDAC74` | `#CCC5BA` | `#80D0A3`  | `#FCD34D` | `#93B4FD` | `#F7A1AA` | `#BFAAFA` |
| 400 | `#FB8A3C` | `#A69D90` | `#4BB57D`  | `#FBBF24` | `#6090FA` | `#F06D7C` | `#A07EF4` |
| 500 | `#EA6417` | `#7D746A` | `#2A9A62`  | `#F59E0B` | `#3B6EF5` | `#E43F55` | `#8459E8` |
| 600 | `#C94A0C` | `#5F574E` | `#1C7D4F`  | `#D97706` | `#2553E0` | `#C9253D` | `#6E40D1` |
| 700 | `#A63A0B` | `#48423B` | `#186442`  | `#B45309` | `#1D42B8` | `#A81C33` | `#5B33AE` |
| 800 | `#84300F` | `#2F2B27` | `#164F37`  | `#92400E` | `#1E3A8F` | `#8C1A2F` | `#4B2C8C` |
| 900 | `#6B2810` | `#1E1B18` | `#13412E`  | `#78350F` | `#1E3371` | `#78192C` | `#3F2872` |
| 950 | `#3F1306` | `#12100E` | `#0A2619`  | `#451A03` | `#141F4A` | `#42091A` | `#23164D` |
| 975 | —         | `#0B0A09` | —          | —         | —         | —         | —         |

- `brasa.600` é o fundo do botão primário. Texto branco sobre ele dá 4.7:1.
- `sal.500` é o tom mais claro aceito para texto sobre branco (4.6:1). `sal.400` só serve para placeholder e estado desabilitado.

**Cores com transparência (`color.alpha`)**

| Token           | Valor       | Uso                                          |
| --------------- | ----------- | -------------------------------------------- |
| `overlay-light` | `#12100E8F` | sal.950 a 56%: fundo de modal/sheet (claro). |
| `overlay-dark`  | `#000000B3` | Preto a 70%: fundo de modal/sheet (escuro).  |
| `focus-ring`    | `#EA641766` | brasa.500 a 40%: anel de foco.               |

## Cores semânticas

Valores no formato `paleta.tom`.

### Fundo, texto e borda

| Token               | light               | dark               | Uso                         |
| ------------------- | ------------------- | ------------------ | --------------------------- |
| `bg.canvas`         | sal.50              | sal.950            | Fundo da aplicação.         |
| `bg.surface`        | sal.0               | sal.900            | Cards, tabelas, tiles.      |
| `bg.surface-raised` | sal.0               | sal.800            | Menus, modais, sheets.      |
| `bg.surface-sunken` | sal.100             | sal.975            | Áreas recuadas, trilhos.    |
| `bg.surface-hover`  | sal.100             | sal.800            | Hover em linhas e itens.    |
| `bg.inverse`        | sal.900             | sal.50             | Toasts e tooltips.          |
| `bg.overlay`        | alpha.overlay-light | alpha.overlay-dark | Fundo atrás de modal/sheet. |
| `text.primary`      | sal.900             | sal.50             | Texto principal.            |
| `text.secondary`    | sal.600             | sal.300            | Texto de apoio.             |
| `text.muted`        | sal.500             | sal.400            | Metadados, legendas.        |
| `text.disabled`     | sal.400             | sal.600            | Desabilitado.               |
| `text.inverse`      | sal.0               | sal.900            | Sobre `bg.inverse`.         |
| `text.on-primary`   | sal.0               | sal.0              | Sobre `action.primary.bg`.  |
| `text.brand`        | brasa.600           | brasa.400          | Logotipo, destaques.        |
| `text.link`         | brasa.700           | brasa.300          | Links.                      |
| `border.subtle`     | sal.200             | sal.800            | Divisores.                  |
| `border.default`    | sal.300             | sal.700            | Inputs, cards.              |
| `border.strong`     | sal.500             | sal.500            | Ênfase.                     |
| `border.focus`      | brasa.500           | brasa.400          | Borda de campo em foco.     |

### Ações

| Variante    | Estado       | light        | dark         |
| ----------- | ------------ | ------------ | ------------ |
| `primary`   | `bg`         | brasa.600    | brasa.600    |
|             | `bg-hover`   | brasa.700    | brasa.700    |
|             | `bg-pressed` | brasa.800    | brasa.800    |
|             | `fg`         | sal.0        | sal.0        |
| `secondary` | `bg`         | sal.100      | sal.800      |
|             | `bg-hover`   | sal.200      | sal.700      |
|             | `bg-pressed` | sal.300      | sal.600      |
|             | `fg`         | sal.900      | sal.50       |
| `ghost`     | `bg`         | transparente | transparente |
|             | `bg-hover`   | sal.100      | sal.800      |
|             | `bg-pressed` | sal.200      | sal.700      |
|             | `fg`         | sal.800      | sal.100      |
| `danger`    | `bg`         | pimenta.600  | pimenta.600  |
|             | `bg-hover`   | pimenta.700  | pimenta.700  |
|             | `bg-pressed` | pimenta.800  | pimenta.800  |
|             | `fg`         | sal.0        | sal.0        |
| `disabled`  | `bg`         | sal.100      | sal.800      |
|             | `fg`         | sal.400      | sal.600      |

`danger` é usado em cancelar pedido, desativar e excluir (inclusive na confirmação de exclusão em cascata).

### Feedback

Cada grupo tem `bg`, `fg`, `border` e `solid` (ícones, barras, pontos).

| Grupo     | light (bg / fg / border / solid) | dark (bg / fg / border / solid)  |
| --------- | -------------------------------- | -------------------------------- |
| `success` | manjericao 50 / 700 / 200 / 600  | manjericao 950 / 300 / 800 / 500 |
| `warning` | acafrao 50 / 800 / 200 / 500     | acafrao 950 / 300 / 800 / 400    |
| `danger`  | pimenta 50 / 700 / 200 / 600     | pimenta 950 / 300 / 800 / 500    |
| `info`    | anil 50 / 700 / 200 / 600        | anil 950 / 300 / 800 / 400       |

### Status do pedido (`theme.*.status.<STATUS>`)

Segue a [máquina de status](overview.md#máquina-de-status-do-pedido). `solid` é a faixa lateral do ticket da cozinha e o ponto do badge.

| Status           | Paleta     | light (bg / fg / border / solid) | dark (bg / fg / border / solid) |
| ---------------- | ---------- | -------------------------------- | ------------------------------- |
| `PENDING`        | acafrao    | 100 / 800 / 300 / 500            | 950 / 300 / 700 / 400           |
| `IN_PREPARATION` | anil       | 100 / 800 / 300 / 600            | 950 / 300 / 700 / 400           |
| `FINISHED`       | manjericao | 100 / 800 / 300 / 600            | 950 / 300 / 700 / 400           |
| `SENT`           | sal        | 100 / 700 / 300 / 500            | 800 / 300 / 700 / 400           |
| `CANCELED`       | pimenta    | 50 / 700 / 200 / 500             | 950 / 300 / 800 / 400           |

Lógica das cores: âmbar = esperando, azul = em andamento, verde = pronto para o garçom buscar, neutro = encerrado sem pendência, vermelho = cancelado.

### Ocupação de mesa (`theme.*.mesa.<estado>`)

A ocupação é calculada pela api (ver [Ocupação de mesas](overview.md#ocupação-de-mesas)). O cliente só pinta.

| Estado    | Paleta     | light (bg / fg / border / indicator) | dark (bg / fg / border / indicator) |
| --------- | ---------- | ------------------------------------ | ----------------------------------- |
| `livre`   | manjericao | 50 / 700 / 300 / 500                 | 950 / 300 / 700 / 400               |
| `ocupada` | brasa      | 50 / 700 / 300 / 500                 | 950 / 300 / 700 / 400               |

### Role do usuário (`theme.*.role.<ROLE>`)

| Role      | Paleta    | light (bg / fg) | dark (bg / fg) |
| --------- | --------- | --------------- | -------------- |
| `ADMIN`   | berinjela | 100 / 700       | 950 / 300      |
| `WAITER`  | anil      | 100 / 700       | 950 / 300      |
| `KITCHEN` | brasa     | 100 / 800       | 950 / 300      |

Badges de role e de status aparecem em contextos diferentes (gestão de usuários vs. pedidos), então a repetição de paletas entre eles não causa confusão.

## Tipografia

### Famílias

| Token     | Fonte          | Fallback                                               | Uso                                                             |
| --------- | -------------- | ------------------------------------------------------ | --------------------------------------------------------------- |
| `display` | Fraunces       | Georgia, serif                                         | Só marca e títulos grandes do web (cara de cardápio de bistrô). |
| `sans`    | Manrope        | system-ui, -apple-system, Segoe UI, Roboto, sans-serif | Toda a interface, web e mobile.                                 |
| `mono`    | JetBrains Mono | ui-monospace, SFMono-Regular, Menlo, monospace         | Número da mesa, código do pedido, horários, quantidades.        |

As três são gratuitas (Google Fonts).

### Escalas

| Tamanho (`font.size`) | 2xs | xs  | sm  | md  | lg  | xl  | 2xl | 3xl | 4xl | 5xl | 6xl |
| --------------------- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| px                    | 11  | 12  | 14  | 16  | 18  | 20  | 24  | 30  | 36  | 48  | 60  |

| Peso (`font.weight`) | regular | medium | semibold | bold | extrabold |
| -------------------- | ------- | ------ | -------- | ---- | --------- |
|                      | 400     | 500    | 600      | 700  | 800       |

| Entrelinha (`font.lineHeight`) | none | tight | snug | normal | relaxed |
| ------------------------------ | ---- | ----- | ---- | ------ | ------- |
|                                | 1    | 1.15  | 1.3  | 1.5    | 1.65    |

| Espaçamento entre letras (`font.letterSpacing`) | tighter | tight   | normal | wide  | wider |
| ----------------------------------------------- | ------- | ------- | ------ | ----- | ----- |
|                                                 | -0.5px  | -0.25px | 0px    | 0.4px | 0.8px |

### Estilos compostos (`typography.*`)

| Estilo               | Família | Tamanho | Peso     | Entrelinha | Letras  | Uso                                              |
| -------------------- | ------- | ------- | -------- | ---------- | ------- | ------------------------------------------------ |
| `display.lg`         | display | 48      | semibold | tight      | tighter | Logotipo, tela de login.                         |
| `display.md`         | display | 36      | semibold | tight      | tight   | Títulos de destaque do web.                      |
| `heading.h1`         | sans    | 30      | bold     | tight      | tight   | Título de página.                                |
| `heading.h2`         | sans    | 24      | bold     | snug       | tight   | Seções.                                          |
| `heading.h3`         | sans    | 20      | semibold | snug       | normal  | Subseções, título de card.                       |
| `heading.h4`         | sans    | 18      | semibold | snug       | normal  | Títulos menores.                                 |
| `body.lg`            | sans    | 18      | regular  | normal     | normal  | Texto de destaque.                               |
| `body.md`            | sans    | 16      | regular  | normal     | normal  | Texto padrão, inputs.                            |
| `body.sm`            | sans    | 14      | regular  | normal     | normal  | Texto secundário.                                |
| `label.lg`           | sans    | 16      | semibold | snug       | normal  | Botões grandes, abas.                            |
| `label.md`           | sans    | 14      | semibold | snug       | normal  | Botões, rótulos de campo.                        |
| `label.sm`           | sans    | 12      | bold     | none       | wider   | Badges de status e role, **em caixa alta**.      |
| `caption`            | sans    | 12      | medium   | snug       | wide    | Legendas, cabeçalho de tabela.                   |
| `numeric.mesa`       | mono    | 30      | bold     | none       | tight   | Número da mesa no tile e no ticket.              |
| `numeric.pedido`     | mono    | 14      | medium   | snug       | normal  | Código do pedido, horário, tempo decorrido.      |
| `numeric.quantidade` | mono    | 18      | bold     | none       | normal  | Quantidade do item (ex.: `2×`).                  |
| `ticket.item`        | sans    | 20      | semibold | snug       | normal  | Itens no ticket da cozinha, para leitura a ~1 m. |

## Espaçamento (`space`)

Base de 4px.

| Token | 0   | 0_5 | 1   | 1_5 | 2   | 3   | 4   | 5   | 6   | 8   | 10  | 12  | 16  | 20  | 24  |
| ----- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| px    | 0   | 2   | 4   | 6   | 8   | 12  | 16  | 20  | 24  | 32  | 40  | 48  | 64  | 80  | 96  |

## Tamanhos (`size`)

| Token                   | Valor                     | Uso                                                        |
| ----------------------- | ------------------------- | ---------------------------------------------------------- |
| `touch.min`             | 48px                      | Área mínima de toque no mobile.                            |
| `touch.cozinha`         | 56px                      | Área de toque no painel da cozinha (mãos ocupadas, luvas). |
| `icon.xs/sm/md/lg/xl`   | 14 / 16 / 20 / 24 / 32px  | Ícones.                                                    |
| `avatar.sm/md/lg`       | 24 / 32 / 40px            | Avatares de usuário.                                       |
| `container.sm/md/lg/xl` | 640 / 768 / 1024 / 1280px | Largura máxima de conteúdo (web).                          |
| `sidebar`               | 264px                     | Menu lateral do web.                                       |

**Breakpoints (`breakpoint`)**: sm 640px · md 768px · lg 1024px · xl 1280px · 2xl 1536px.

## Arredondamento (`radius`)

| Token | none | xs  | sm  | md  | lg  | xl  | 2xl | full |
| ----- | ---- | --- | --- | --- | --- | --- | --- | ---- |
| px    | 0    | 4   | 6   | 10  | 14  | 20  | 28  | 9999 |

Padrão: botões e inputs `md`, cards/tiles/tickets `lg`, modais `xl`, bottom sheet `2xl` (só nos cantos de cima), badges `full`.

## Bordas (`borderWidth`)

| Token  | Valor | Uso                                           |
| ------ | ----- | --------------------------------------------- |
| `none` | 0px   | —                                             |
| `sm`   | 1px   | Inputs, cards, divisores.                     |
| `md`   | 2px   | Tile de mesa (borda colorida pelo estado).    |
| `lg`   | 4px   | Faixa lateral de status no ticket da cozinha. |

## Sombras (`shadow`)

O tema claro usa sombras com tom quente (`sal.950`); o escuro usa preto mais denso. Formato: `offsetX offsetY blur spread cor`.

| Token   | light                                         | dark                                          |
| ------- | --------------------------------------------- | --------------------------------------------- |
| `none`  | nenhuma                                       | nenhuma                                       |
| `xs`    | `0 1 2 0 #12100E0F`                           | `0 1 2 0 #0000004D`                           |
| `sm`    | `0 1 2 0 #12100E0F`, `0 1 3 0 #12100E14`      | `0 1 2 0 #0000004D`, `0 1 3 0 #00000033`      |
| `md`    | `0 2 4 -1 #12100E0F`, `0 4 8 -2 #12100E1A`    | `0 2 4 -1 #0000004D`, `0 4 10 -2 #00000059`   |
| `lg`    | `0 4 6 -2 #12100E0F`, `0 12 20 -4 #12100E1F`  | `0 4 6 -2 #0000004D`, `0 12 24 -4 #00000066`  |
| `xl`    | `0 8 10 -6 #12100E14`, `0 24 40 -8 #12100E29` | `0 8 10 -6 #00000059`, `0 24 48 -8 #00000080` |
| `inner` | `inset 0 1 2 0 #12100E0F`                     | `inset 0 1 2 0 #00000066`                     |

`shadow.focus`: `0 0 0 3px` em `alpha.focus-ring`. Obrigatório em todo elemento focável no web.

**Elevação semântica (`theme.*.elevation`)**

| Token        | Sombra |
| ------------ | ------ |
| `flat`       | none   |
| `card`       | sm     |
| `card-hover` | md     |
| `dropdown`   | lg     |
| `toast`      | lg     |
| `modal`      | xl     |
| `sheet`      | xl     |

## Opacidade e camadas

| `opacity` | disabled | muted | hover | pressed | drag |
| --------- | -------- | ----- | ----- | ------- | ---- |
|           | 0.4      | 0.64  | 0.08  | 0.12    | 0.16 |

`hover`, `pressed` e `drag` são camadas de estado aplicadas sobre a superfície.

| `zIndex` | base | raised | sticky | dropdown | overlay | modal | toast | tooltip |
| -------- | ---- | ------ | ------ | -------- | ------- | ----- | ----- | ------- |
|          | 0    | 10     | 100    | 200      | 300     | 400   | 500   | 600     |

## Movimento

### Durações (`motion.duration`)

| Token     | Valor  | Uso                                               |
| --------- | ------ | ------------------------------------------------- |
| `instant` | 75ms   | Feedback de toque/press.                          |
| `fast`    | 120ms  | Hover, troca de cor, checkbox.                    |
| `base`    | 200ms  | Padrão: fade, dropdown, mudança de status.        |
| `slow`    | 320ms  | Bottom sheet, modal, entrada de ticket.           |
| `slower`  | 480ms  | Transição entre telas.                            |
| `pulse`   | 1600ms | Ciclo do pulso de pedido novo na fila da cozinha. |

### Curvas (`motion.easing`, cubic-bezier)

| Token        | Valor               | Uso                                                       |
| ------------ | ------------------- | --------------------------------------------------------- |
| `linear`     | 0, 0, 1, 1          | Pulso, progresso.                                         |
| `standard`   | 0.2, 0, 0, 1        | Movimento dentro da tela.                                 |
| `decelerate` | 0, 0, 0, 1          | Elementos entrando.                                       |
| `accelerate` | 0.3, 0, 1, 1        | Elementos saindo.                                         |
| `emphasized` | 0.05, 0.7, 0.1, 1   | Sheets e modais.                                          |
| `spring`     | 0.34, 1.56, 0.64, 1 | Leve overshoot: badge mudando de status, item adicionado. |

**Escala (`motion.scale`)**: `press` 0.97 (botões e tiles ao pressionar) · `pop` 1.06 (pico da animação spring).
**Deslocamento (`motion.distance`)**: sm 4px · md 8px · lg 16px · xl 32px.

### Transições prontas (`motion.transition`)

| Token           | Duração | Curva      | Uso                                                                      |
| --------------- | ------- | ---------- | ------------------------------------------------------------------------ |
| `press`         | instant | standard   | Botões e tiles (com `scale.press`).                                      |
| `hover`         | fast    | standard   | Hover de cor/fundo.                                                      |
| `fade-in`       | base    | decelerate | Entrada por fade, toasts.                                                |
| `fade-out`      | fast    | accelerate | Saída por fade.                                                          |
| `sheet-enter`   | slow    | emphasized | Bottom sheet subindo.                                                    |
| `sheet-exit`    | base    | accelerate | Bottom sheet descendo.                                                   |
| `status-change` | base    | spring     | Troca de cor e pop do badge quando o pedido muda de status.              |
| `ticket-enter`  | slow    | decelerate | Pedido novo entrando na fila da cozinha (slide de `distance.lg` + fade). |
| `ticket-exit`   | base    | accelerate | Ticket saindo da fila ao ser `FINISHED` ou `CANCELED`.                   |
| `page`          | slower  | standard   | Navegação entre telas.                                                   |

Todas com `delay` 0ms.

### Movimento reduzido

Com `prefers-reduced-motion` (web) ou Reduce Motion (mobile) ativo: trocar slides e escala por fade de `duration.fast` e desligar o pulso.

## Componentes (`component.*`)

| Componente  | Token                          | Valor                                                |
| ----------- | ------------------------------ | ---------------------------------------------------- |
| `button`    | `height`                       | sm 36px · md 44px · lg 56px (`touch.cozinha`)        |
|             | `paddingX`                     | sm `space.3` · md `space.4` · lg `space.6`           |
|             | `gap`                          | `space.2`                                            |
|             | `radius`                       | `radius.md`                                          |
|             | `typography`                   | `label.md`                                           |
|             | `transition`                   | `transition.press`                                   |
| `input`     | `height`                       | 44px                                                 |
|             | `paddingX`                     | `space.3`                                            |
|             | `radius`                       | `radius.md`                                          |
|             | `borderWidth`                  | `borderWidth.sm`                                     |
|             | `typography`                   | `body.md`                                            |
| `card`      | `padding`                      | `space.5`                                            |
|             | `radius`                       | `radius.lg`                                          |
|             | `borderWidth`                  | `borderWidth.sm`                                     |
| `badge`     | `height`                       | 24px                                                 |
|             | `paddingX`                     | `space.2`                                            |
|             | `dotSize`                      | 8px                                                  |
|             | `radius`                       | `radius.full`                                        |
|             | `typography`                   | `label.sm`                                           |
|             | `transition`                   | `transition.status-change`                           |
| `mesa-tile` | `minSize`                      | 96px                                                 |
|             | `padding`                      | `space.3`                                            |
|             | `radius`                       | `radius.lg`                                          |
|             | `borderWidth`                  | `borderWidth.md`                                     |
|             | `indicatorSize`                | 10px                                                 |
|             | `typography`                   | `numeric.mesa`                                       |
|             | `gap`                          | `space.3` (entre tiles na grade)                     |
| `ticket`    | `padding`                      | `space.4`                                            |
|             | `radius`                       | `radius.lg`                                          |
|             | `stripeWidth`                  | `borderWidth.lg`                                     |
|             | `gap`                          | `space.3`                                            |
|             | `itemTypography`               | `ticket.item`                                        |
|             | `enter` / `exit`               | `transition.ticket-enter` / `transition.ticket-exit` |
| `sheet`     | `radius`                       | `radius.2xl` (cantos de cima)                        |
|             | `handleWidth` × `handleHeight` | 40px × 4px                                           |
|             | `padding`                      | `space.5`                                            |
|             | `enter` / `exit`               | `transition.sheet-enter` / `transition.sheet-exit`   |
| `modal`     | `maxWidth`                     | 480px                                                |
|             | `padding`                      | `space.6`                                            |
|             | `radius`                       | `radius.xl`                                          |
| `toast`     | `radius`                       | `radius.md`                                          |
|             | `padding`                      | `space.3`                                            |
|             | `enter`                        | `transition.fade-in`                                 |
| `table`     | `rowHeight`                    | 52px                                                 |
|             | `cellPaddingX`                 | `space.4`                                            |
|             | `headerTypography`             | `caption`                                            |

### Como os componentes de domínio usam as cores

- **Badge de status**: fundo `status.<STATUS>.bg`, texto `status.<STATUS>.fg`, ponto `status.<STATUS>.solid`, rótulo em caixa alta (`PENDING`, `EM PREPARO`...).
- **Tile de mesa**: fundo `mesa.<estado>.bg`, borda `mesa.<estado>.border`, número em `mesa.<estado>.fg`, indicador circular em `mesa.<estado>.indicator` e o texto "Livre"/"Ocupada".
- **Ticket da cozinha**: fundo `bg.surface`, faixa lateral esquerda de `stripeWidth` em `status.<STATUS>.solid`, número da mesa em `numeric.mesa`, itens em `ticket.item` com quantidade em `numeric.quantidade`, tempo desde a criação em `numeric.pedido`. Pedido `PENDING` recém-chegado pode pulsar (`duration.pulse`, `easing.linear`).
- **Badge de role**: fundo `role.<ROLE>.bg`, texto `role.<ROLE>.fg`.
- **Confirmação de exclusão** (web): `modal` com botão `action.danger` e a contagem de registros que serão removidos (ver [Regras de exclusão](overview.md#regras-de-exclusão)).
