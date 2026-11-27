---
name: agents
description: Regras de trabalho para qualquer agente de IA no monorepo Comanda. Use sempre, no início de toda tarefa (decisão, implementação, refatoração, revisão ou documentação), para saber quais specs ler antes de agir, quais limites de arquitetura respeitar, o que nunca decidir sem consentimento e quais comandos de verificação rodar depois de cada mudança.
---

# Agentes: Comanda

Instruções para qualquer agente de IA que trabalhe neste repositório. Elas valem para toda tarefa, por menor que seja.

## 1. Leia as specs antes de tudo

As specs em [`docs/specs/`](docs/specs/) são a **fonte de verdade** do projeto. Antes de qualquer decisão ou implementação, leia as que se aplicam à tarefa:

| Spec                                                          | Leia quando                                                                                   |
| ------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| [`overview.md`](docs/specs/overview.md)                       | **Sempre**, no início de qualquer tarefa: módulos, domínio, roles, status, regras de negócio. |
| [`design-tokens.md`](docs/specs/design-tokens.md)             | Ao criar ou alterar qualquer interface (web ou mobile), cores, tipografia, temas.             |
| [`assets/brand/README.md`](docs/specs/assets/brand/README.md) | Ao usar logo, favicon, ícone de app, splash, og image ou escolher ícones.                     |

Specs novas (por exemplo, a spec técnica de cada módulo) entram em `docs/specs/` e passam a valer da mesma forma.

Se a tarefa contradiz uma spec, ou a spec não cobre o caso, **pare e pergunte**. Não escolha sozinho.

## 2. Siga a arquitetura, não invente

- O monorepo tem três módulos em `apps/`: `api`, `web` e `mobile`. Toda regra de negócio fica na **api**. **web** e **mobile** só consomem a api e nunca reimplementam regras.
- Respeite o modelo de domínio, a máquina de status, as permissões por role e as regras de exclusão exatamente como estão em [`overview.md`](docs/specs/overview.md).
- Na interface, use só os tokens de [`design-tokens.md`](docs/specs/design-tokens.md). Nada de cor, tamanho, sombra ou duração solta. Se faltar um token, proponha a inclusão na spec primeiro.
- **Nunca invente nada sem consentimento explícito.** Isso inclui:
  - escolher stack, framework, biblioteca ou dependência nova;
  - criar entidade, campo, status, role, regra de negócio ou tela que não esteja nas specs;
  - mudar a estrutura de pastas, a configuração do monorepo ou as configs de lint e formatação;
  - alterar uma spec.

  Nesses casos, descreva a proposta e espere a aprovação antes de implementar.

## 3. Verifique depois de cada decisão

Depois de **cada** mudança (não só no fim da tarefa), rode na raiz:

```sh
pnpm check   # format:check + lint em todo o monorepo
pnpm build   # build de todos os apps via Turborepo
```

- Se algo falhar, corrija antes de seguir para o próximo passo. Não acumule erros.
- Para corrigir formatação e problemas automáticos: `pnpm format` e `pnpm lint:fix`.
- Nunca desative regra de lint, use `eslint-disable` ou ignore arquivos para fazer a verificação passar sem consentimento.
- Ao terminar, informe quais comandos rodou e o resultado. Se algum falhou ou foi pulado, diga.

## 4. Convenções do monorepo

- Gerenciador de pacotes: **pnpm** (workspaces em `pnpm-workspace.yaml`). Não use npm nem yarn.
- Orquestração de tarefas: **Turborepo** (`turbo.json`).
- **ESLint** e **Prettier** têm uma única configuração, na raiz (`eslint.config.mjs` e `prettier.config.mjs`). Os apps não criam configs próprias; se um app precisar de regra específica, ela entra na config da raiz, com escopo por `files`, e com aprovação.
- Fim de linha **LF** em todos os arquivos (`.editorconfig` e `.gitattributes`). Codificação UTF-8, indentação de 2 espaços.
- Idioma: todo o código (models, rotas, roles, status, nomes de arquivos e identificadores) é em inglês, conforme a tabela "Nomes no código" de [`overview.md`](docs/specs/overview.md) (`Order`, `Table`, `PENDING`, `IN_PREPARATION`...). Documentação em português.

| Comando             | O que faz                                        |
| ------------------- | ------------------------------------------------ |
| `pnpm install`      | Instala as dependências de todo o monorepo.      |
| `pnpm dev`          | Sobe os apps em modo de desenvolvimento (turbo). |
| `pnpm build`        | Build de todos os apps (turbo).                  |
| `pnpm lint`         | ESLint em todo o monorepo.                       |
| `pnpm lint:fix`     | ESLint com correção automática.                  |
| `pnpm format`       | Prettier em todo o monorepo (escreve).           |
| `pnpm format:check` | Prettier em modo verificação.                    |
| `pnpm check`        | `format:check` + `lint`.                         |
