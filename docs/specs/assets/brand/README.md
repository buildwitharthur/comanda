---
name: brand
description: Assets de marca da Comanda (logo, símbolo, favicons, ícones de app mobile, splash e og image). Use sempre que for colocar o logo, configurar favicon/manifest no web, configurar ícone e splash no mobile, montar metatags de compartilhamento ou escolher na lib de ícones os ícones de status, roles e ações.
---

# Marca: Comanda

_"Do salão à cozinha, sem papel."_

O símbolo é uma **comanda**: o papel em que o garçom anota o pedido, com o picote em zigue-zague na base, um "C" e duas linhas de itens. As cores e fontes vêm de [design-tokens.md](../../design-tokens.md): fundo `brasa.600` (`#C94A0C`), papel branco, nome em Fraunces 600.

Todo texto dos SVGs foi convertido em path, então os arquivos não dependem de fonte instalada.

## Estrutura

```
brand/
├── logo/      logo horizontal, empilhado, wordmark e símbolo (cor, escuro e mono)
├── favicon/   favicon.svg/.ico, PNGs, ícones PWA e site.webmanifest  → pasta public/ do web
├── app/       ícone do app, adaptive icon Android, splash             → assets/ do mobile
└── social/    og-image (1200×630)
```

Os ícones de interface vêm de uma lib de ícones, não deste diretório (ver [Ícones](#ícones)).

## Logo

| Arquivo                         | Uso                                                                      |
| ------------------------------- | ------------------------------------------------------------------------ |
| `comanda-logo.svg`              | Padrão: símbolo + nome em `sal.900`, sobre fundos claros.                |
| `comanda-logo-dark.svg`         | Nome em `sal.50`, sobre fundos escuros (tema escuro, painel da cozinha). |
| `comanda-logo-mono.svg`         | Uma cor só (`currentColor`): impressão, marca-d'água, fundos coloridos.  |
| `comanda-logo-stacked.svg`      | Símbolo, nome e tagline empilhados: tela de login, estados vazios.       |
| `comanda-logo-stacked-dark.svg` | Versão empilhada para fundo escuro.                                      |
| `comanda-wordmark.svg`          | Só o nome, quando o símbolo já aparece por perto.                        |
| `comanda-wordmark-mono.svg`     | Nome em `currentColor`.                                                  |
| `comanda-mark.svg`              | Só o símbolo (avatar, cabeçalho compacto, menu recolhido).               |
| `comanda-mark-dark.svg`         | Símbolo com papel `sal.50`, para fundo escuro.                           |
| `comanda-mark-mono.svg`         | Comanda vazada em `currentColor`, sem o quadrado de fundo.               |

**Regras**

- Área de respiro em volta do logo: no mínimo metade da altura do símbolo.
- Tamanho mínimo: logo horizontal com 24px de altura; símbolo com 16px (abaixo de 32px, use o `favicon.svg`, que tem desenho simplificado).
- Não mudar as cores fora das variações acima, não esticar, não rotacionar e não aplicar sombra no logo.
- Sobre fotos ou fundos coloridos, use a versão mono em branco.

## Favicon e PWA (web)

Copie o conteúdo de `favicon/` para a pasta pública do web e adicione no `<head>`:

```html
<link rel="icon" href="/favicon.ico" sizes="48x48" />
<link rel="icon" href="/favicon.svg" type="image/svg+xml" />
<link rel="apple-touch-icon" href="/apple-touch-icon.png" />
<link rel="manifest" href="/site.webmanifest" />
<meta name="theme-color" content="#C94A0C" />
```

| Arquivo                                  | Tamanho    | Observação                                                 |
| ---------------------------------------- | ---------- | ---------------------------------------------------------- |
| `favicon.svg`                            | vetor      | Desenho simplificado (só o "C"), legível em 16px.          |
| `favicon.ico`                            | 16, 32, 48 | Navegadores antigos.                                       |
| `favicon-16x16.png`, `favicon-32x32.png` | 16, 32     | Fallback em PNG.                                           |
| `apple-touch-icon.png`                   | 180        | Fundo sólido; o iOS arredonda os cantos.                   |
| `icon-192.png`, `icon-512.png`           | 192, 512   | Ícones do manifest.                                        |
| `icon-maskable-512.png` (+ `.svg`)       | 512        | `purpose: maskable`: símbolo menor, dentro da zona segura. |
| `site.webmanifest`                       | —          | Nome, cores (`brasa.600` / `sal.50`) e ícones.             |

## App mobile

| Arquivo                                   | Uso                                                                                     |
| ----------------------------------------- | --------------------------------------------------------------------------------------- |
| `app-icon-1024.png` (+ `.svg`)            | Ícone do app (iOS e Android). Quadrado sem cantos: a loja/sistema aplica a máscara.     |
| `adaptive-icon-foreground.png` (+ `.svg`) | Android: camada da frente, fundo transparente, símbolo dentro do círculo seguro de 66%. |
| `adaptive-icon-background.png` (+ `.svg`) | Android: camada de fundo, `brasa.600` sólido.                                           |
| `adaptive-icon-monochrome.png` (+ `.svg`) | Android 13+: ícone temático (uma cor).                                                  |
| `splash-icon-1024.png` (+ `.svg`)         | Ícone da splash, fundo transparente (usar com fundo `#C94A0C`).                         |
| `splash-1284x2778.png` (+ `.svg`)         | Splash de tela cheia, para quem precisa da imagem inteira.                              |

Exemplo com Expo (`app.json`), se o mobile usar Expo:

```json
{
  "expo": {
    "name": "Comanda",
    "icon": "./assets/app-icon-1024.png",
    "splash": {
      "image": "./assets/splash-icon-1024.png",
      "resizeMode": "contain",
      "backgroundColor": "#C94A0C"
    },
    "android": {
      "adaptiveIcon": {
        "foregroundImage": "./assets/adaptive-icon-foreground.png",
        "monochromeImage": "./assets/adaptive-icon-monochrome.png",
        "backgroundColor": "#C94A0C"
      }
    }
  }
}
```

## Imagem de compartilhamento

`social/og-image.png` (1200×630, + `.svg` editável): logo, tagline, chips de status e uma comanda da cozinha. Serve para Open Graph e Twitter/X.

```html
<meta property="og:title" content="Comanda" />
<meta property="og:description" content="Do salão à cozinha, sem papel." />
<meta property="og:image" content="/og-image.png" />
<meta property="og:image:width" content="1200" />
<meta property="og:image:height" content="630" />
<meta name="twitter:card" content="summary_large_image" />
```

## Ícones

Os ícones de interface vêm de uma lib de ícones, a mesma no web e no mobile. Para combinar com o símbolo, prefira um estilo de **traço** (não preenchido) com pontas arredondadas, cor herdada do texto (`currentColor`) e tamanhos `size.icon.*` dos tokens (16, 20, 24...).

Use sempre o mesmo ícone para o mesmo conceito (ver [overview.md](../../overview.md)):

| Conceito                              | Ícone sugerido                  | Cor (token)                   |
| ------------------------------------- | ------------------------------- | ----------------------------- |
| `PENDING`                             | relógio                         | `status.PENDING.solid`        |
| `IN_PREPARATION`                      | chama                           | `status.IN_PREPARATION.solid` |
| `FINISHED`                            | sino de balcão ("pronto!")      | `status.FINISHED.solid`       |
| `SENT`                                | check em círculo                | `status.SENT.solid`           |
| `CANCELED`                            | x em círculo                    | `status.CANCELED.solid`       |
| Role ADMIN                            | escudo                          | `role.ADMIN.fg`               |
| Role WAITER                           | pessoa / bandeja                | `role.WAITER.fg`              |
| Role KITCHEN                          | chapéu de chef                  | `role.KITCHEN.fg`             |
| Mesa                                  | mesa (vista de cima ou de lado) | `mesa.<estado>.fg`            |
| Pedido                                | recibo / comanda                | —                             |
| Enviar pedido para a cozinha          | avião de papel                  | `action.primary.fg`           |
| Consultar status (não há notificação) | atualizar (setas em círculo)    | —                             |
| Desativar usuário                     | usuário com sinal de bloqueio   | `action.danger.bg`            |
| Histórico do dia                      | relógio com seta de voltar      | —                             |

Como em todo o sistema, o ícone de status **acompanha** o rótulo e não o substitui.
