# api

Backend do Comanda. É a única fonte de verdade da plataforma: regras de negócio, persistência, autenticação e autorização. Web e mobile só consomem esta api.

- Regras de negócio: [`docs/specs/overview.md`](../../docs/specs/overview.md).
- Padrões para construir features: [`AGENTS.md`](AGENTS.md).

**Stack:** Node, Fastify 5, Zod 4 (`fastify-type-provider-zod`), Drizzle ORM com PostgreSQL, JWT (`@fastify/jwt`), bcrypt e Vitest.

## Como rodar

```sh
cp apps/api/.env.example apps/api/.env.local   # preencha JWT_SECRET, DATABASE_URL e as senhas do seed
pnpm --filter @comanda/api db:migrate          # aplica as migrations
pnpm --filter @comanda/api db:seed             # admin, usuários de demo, cardápio e mesas
pnpm --filter @comanda/api dev                 # sobe em modo watch
```

Com a api no ar, a documentação interativa (Scalar) fica em `/docs` e o OpenAPI em `/openapi.yml`. O web gera os tipos dele a partir desse arquivo.

| Script                             | O que faz                                                                      |
| ---------------------------------- | ------------------------------------------------------------------------------ |
| `dev`                              | Sobe a api com `tsx watch`.                                                    |
| `build` / `start`                  | Compila para `dist/` com `tsc` e roda o build.                                 |
| `test` / `test:watch`              | Roda os testes com Vitest (os de repositório precisam do banco de teste).      |
| `db:generate`                      | Gera uma migration em `drizzle/` a partir dos schemas de tabela.               |
| `db:migrate` / `db:migrate:test`   | Aplica as migrations no banco de desenvolvimento ou no de teste (`.env.test`). |
| `db:seed`                          | Popula o banco com dados de demo (idempotente).                                |
| `db:studio`                        | Abre o Drizzle Studio.                                                         |
| `db:migrate:prod` / `db:seed:prod` | Mesmas tarefas a partir do build, usadas na imagem Docker.                     |

As variáveis de ambiente estão em [`.env.example`](.env.example). Elas são carregadas de `.env.local`, ou de `.env.test` quando `NODE_ENV=test`, e validadas na subida.

## Estrutura

```
apps/api/
├── drizzle/                  # migrations SQL geradas pelo drizzle-kit (não editar à mão)
├── src/
│   ├── index.ts              # ponto de entrada: monta o app e escuta na PORT
│   ├── features/             # um módulo por entidade do domínio
│   │   ├── categories/
│   │   ├── products/
│   │   ├── tables/
│   │   └── users/            # inclui autenticação (login e /auth/me)
│   └── shared/               # o que não pertence a uma feature só
│       ├── domain/
│       └── infra/
├── drizzle.config.ts         # config do drizzle-kit (schemas e pasta de migrations)
├── vitest.config.ts
├── Dockerfile                # imagem de produção (build a partir da raiz do monorepo)
└── tsconfig.json
```

### `src/features/<feature>/`

Cada feature é dividida em três camadas. As dependências apontam para dentro: `infra → application → domain`.

| Pasta                          | Finalidade                                                                                                                                                                                               |
| ------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `domain/models/`               | Interface da entidade (`Product`, `User`...). Não depende de nada.                                                                                                                                       |
| `domain/repositories/`         | **Interface** do repositório e os tipos de entrada (`CreateXData`, `UpdateXData`, filtros). É o contrato que a aplicação usa para persistir.                                                             |
| `application/use-cases/`       | Um caso de uso por ação (`create`, `list`, `get`, `update`, `delete`, `login`). É onde as regras de negócio da spec são aplicadas e os erros de domínio são lançados. Os testes unitários ficam ao lado. |
| `application/mappers/`         | Conversão do model para um formato de saída, quando ele não pode sair inteiro (ex.: `toPublicUser` remove o `passwordHash`).                                                                             |
| `application/helpers/testing/` | Factories (`make-<entity>.ts`) e stubs de repositório e adapter usados nos testes dos use cases.                                                                                                         |
| `infra/schemas/`               | Schemas Zod do contrato HTTP: body, params, querystring e response. Validam a entrada, serializam a saída e geram o OpenAPI.                                                                             |
| `infra/controllers/`           | Um plugin Fastify por rota. Instancia o use case com as implementações concretas, chama `execute` e monta a resposta.                                                                                    |
| `infra/repositories/drizzle/`  | Implementação Drizzle da interface do repositório, com o teste de integração ao lado (banco real).                                                                                                       |
| `infra/routes/`                | Junta os controllers da feature, define os prefixos (`/:id`, `/login`) e aplica `requireAuth` e `requireRole`.                                                                                           |

### `src/shared/`

| Pasta                             | Finalidade                                                                                                                      |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| `domain/_errors/`                 | `BaseError` e os erros HTTP (`NotFoundError`, `ConflictError`, `UnauthorizedError`...), que os use cases lançam.                |
| `domain/adapters/`                | Interfaces de serviços externos usados pelos use cases (`HashAdapter`).                                                         |
| `infra/adapters/`                 | Implementações dos adapters (`BcryptHashAdapter`).                                                                              |
| `infra/config/env/`               | Carrega o `.env` certo e valida as variáveis com Zod. O resto do código lê de `env`.                                            |
| `infra/database/drizzle/schemas/` | Definição das tabelas (`<entities>-table.ts`). É a fonte das migrations.                                                        |
| `infra/database/drizzle/`         | `client.ts` (conexão `db`), `migrate.ts` (migrations em produção) e `seed.ts` (dados de demo).                                  |
| `infra/http/app.ts`               | Monta a instância do Fastify: logger, type provider Zod e registro dos plugins e das rotas.                                     |
| `infra/http/plugin/`              | Plugins transversais: `error-handler`, `cors`, `rate-limit`, `docs` (Swagger + Scalar), `jwt`, `require-auth` e `require-role`. |
| `infra/http/routes/index.ts`      | Registra as rotas de cada feature com o prefixo (`/auth`, `/users`, `/categories`, `/products`, `/tables`) e o `/health`.       |

## Fluxo de uma requisição

Exemplo: `PATCH /products/:id`.

```
request
  │
  ▼
app.ts ─ plugins globais: error-handler, cors, rate-limit, docs, jwt
  │
  ▼
routes/index.ts ─ prefixo /products → productsRoutes
  │
  ▼
products-routes.ts
  ├─ requireAuth   valida o JWT e preenche request.userId        (401 se falhar)
  └─ requireRole   busca o usuário e confere a role ['ADMIN']    (403 se não tiver)
  │
  ▼
update-product-controller.ts
  ├─ schema Zod valida params e body                             (400 VALIDATION_ERROR)
  ├─ updateProductUseCase.execute({ id, ...body })
  │     ├─ productRepository.findById      → NotFoundError       (404)
  │     ├─ nome mudou? findByName           → ConflictError       (409)
  │     ├─ categoria mudou? categoryExists  → NotFoundError       (404)
  │     └─ productRepository.update         → DrizzleProductRepository → PostgreSQL
  └─ monta a resposta campo a campo a partir de result
  │
  ▼
serializa com o schema de response (200)

Qualquer erro lançado no caminho cai no error-handler:
  BaseError   → { code, message } com o statusCode do erro
  Zod         → 400 { code: 'VALIDATION_ERROR', message, issues }
  outro       → 500 { code: 'INTERNAL_SERVER_ERROR', message }
```

### Autenticação

1. `POST /auth/login` recebe `username` e `password`. O `LoginUseCase` confere o hash com o `HashAdapter` e o controller assina um JWT com `sub` = id do usuário.
2. Os clientes enviam `Authorization: Bearer <token>` nas próximas requisições.
3. O `requireAuth` valida o token e expõe `request.userId`. O `requireRole` busca o usuário a cada requisição, então uma mudança de role vale na hora, sem novo login.
4. `GET /auth/me` devolve o usuário autenticado.

### Testes

- **Use cases**: unitários, com stubs de repositório (`vi.fn`). Não tocam no banco.
- **Repositórios Drizzle**: integração contra o Postgres de `.env.test`. Antes de rodar, aplique as migrations com `pnpm --filter @comanda/api db:migrate:test`. Os arquivos rodam em sequência porque compartilham o banco.

## Estado atual

Rotas implementadas: autenticação (`/auth/login`, `/auth/me`), usuários, categorias, produtos e mesas. O módulo de **pedidos** ainda não existe. Por isso, as consultas que dependem dele (produto em pedido ativo, mesa ocupada, usuário com pedidos) retornam `false` por enquanto, e a ocupação das mesas ainda não é calculada.
