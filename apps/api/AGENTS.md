---
name: agents-api
description: Padrões de construção do módulo api do Comanda (Fastify, Zod, Drizzle, Vitest). Use sempre que for criar ou alterar qualquer coisa em apps/api — feature nova, use case, controller, rota, permissão por role, schema HTTP, repositório, tabela ou migration, adapter, variável de ambiente ou teste — para seguir a anatomia das features, a divisão domain/application/infra, a montagem das respostas, o mapeamento de erros e o padrão de testes já usados no código.
---

# Agentes: api

Instruções para construir features novas na api. Elas complementam o [`AGENTS.md` da raiz](../../AGENTS.md) e não substituem as specs em [`docs/specs/`](../../docs/specs/). Para o mapa de pastas e o fluxo de uma requisição, veja o [`README.md`](README.md) deste módulo.

Toda regra de negócio do projeto mora aqui. Web e mobile só consomem a api.

## Stack (já decidida, não troque)

Fastify 5, `fastify-type-provider-zod` (Zod 4 valida a entrada, serializa a saída e gera o OpenAPI), Drizzle ORM com PostgreSQL (`pg`), `@fastify/jwt`, bcrypt, Vitest, `@t3-oss/env-core` para as variáveis de ambiente. Dependência nova só com aprovação.

## Regras gerais

- **ESM com extensão `.js`** em todo import relativo (`'./create-product-use-case.js'`), por causa de `module: nodenext`. Não há alias de caminho na api: os imports são relativos.
- **Sem barrel files.** Não crie `index.ts` que só reexporta, importe direto do arquivo. A única exceção é [`shared/infra/http/routes/index.ts`](src/shared/infra/http/routes/index.ts), que registra as rotas e não reexporta nada.
- **Um arquivo por responsabilidade**, em kebab-case e com o sufixo do papel (`-use-case`, `-controller`, `-repository`, `-schema`, `-routes`, `-table`).
- **Identificadores em inglês**, conforme a tabela "Nomes no código" do [`overview.md`](../../docs/specs/overview.md). **Mensagens de erro em português**, porque chegam ao usuário final pelo toast do web.
- **Nomes de teste (`describe`/`it`) em inglês.**
- As dependências apontam para dentro: `infra → application → domain`. O `domain` não importa nada de `application` nem de `infra`. A `application` só conhece as interfaces do `domain`.

## Anatomia de uma feature

Uma feature é uma pasta em `src/features/<feature>/` com o nome da entidade no plural (`products`, `tables`). Use [`products`](src/features/products/) como referência: é a mais completa (tem relação com outra entidade, filtro na listagem e campo opcional).

```
features/<feature>/
├── domain/
│   ├── models/<entity>.ts
│   └── repositories/<entity>-repository.ts
├── application/
│   ├── use-cases/<verb>-<entity>-use-case.ts (+ .spec.ts)
│   ├── mappers/to-<shape>.ts              (só quando a saída difere do model)
│   └── helpers/testing/
│       ├── make-<entity>.ts
│       └── make-<entity>-repository-stub.ts
└── infra/
    ├── controllers/<verb>-<entity>-controller.ts
    ├── repositories/drizzle/drizzle-<entity>-repository.ts (+ .spec.ts)
    ├── routes/<entities>-routes.ts
    └── schemas/
        ├── <entity>-schema.ts
        ├── <entity>-id-param-schema.ts
        └── <verb>-<entity>-schema.ts
```

Verbos usados: `create`, `list` (com o plural: `list-products`), `get`, `update`, `delete`. Ações fora do CRUD seguem o mesmo formato (`login-use-case.ts`, `get-me-controller.ts`).

## Passo a passo de uma feature nova

### 1. Tabela do banco

Em [`shared/infra/database/drizzle/schemas/`](src/shared/infra/database/drizzle/schemas/), crie `<entities>-table.ts` exportando `<entities>Table`:

- `id: uuid().primaryKey().defaultRandom()`.
- `createdAt` e `updatedAt`: `timestamp({ withTimezone: true }).notNull().defaultNow()`.
- Campos únicos do domínio com `.unique()`. FKs com `.references(() => otherTable.id, { onDelete: ... })`, seguindo as [regras de exclusão](../../docs/specs/overview.md#regras-de-exclusão).
- Enums do domínio com `pgEnum` (veja `userRoleEnum` em [`users-table.ts`](src/shared/infra/database/drizzle/schemas/users-table.ts)).
- Dinheiro em centavos, `integer`, com o sufixo `InCents`.

Registre a tabela no `schema` de [`client.ts`](src/shared/infra/database/drizzle/client.ts). Gere a migration com `pnpm --filter @comanda/api db:generate`: os arquivos em `drizzle/` são gerados pelo drizzle-kit e não se editam à mão. Se fizer sentido, inclua dados de demo no [`seed.ts`](src/shared/infra/database/drizzle/seed.ts), sempre idempotentes (`onConflictDoNothing` no campo único).

### 2. Domain

**Model** (`domain/models/<entity>.ts`): uma `interface` simples com os campos da entidade. `id` é `string`, datas são `Date` e campos opcionais são `T | null` (nunca `undefined`). Tipos de enum ficam aqui (`export type UserRole = 'ADMIN' | 'WAITER' | 'KITCHEN'`).

**Repositório** (`domain/repositories/<entity>-repository.ts`): só a interface, com os tipos de entrada ao lado:

```ts
export interface CreateProductData { ... }        // campos obrigatórios, opcionais como `T | null`
export interface UpdateProductData { ... }        // tudo opcional
export interface FindAllProductsFilter { ... }    // só se a listagem filtrar

export interface ProductRepository {
  findById(id: string): Promise<Product | null>;
  findByName(name: string): Promise<Product | null>;   // um findBy<Campo> por campo único
  findAll(filter?: FindAllProductsFilter): Promise<Product[]>;
  create(data: CreateProductData): Promise<Product>;
  update(id: string, data: UpdateProductData): Promise<Product>;
  delete(id: string): Promise<void>;
  isInActiveOrder(id: string): Promise<boolean>;       // consultas de regra de negócio
  categoryExists(categoryId: string): Promise<boolean>;
}
```

- Busca que não acha nada retorna `null`, não lança erro.
- As consultas que uma regra de negócio precisa (bloqueios de exclusão, existência de uma entidade relacionada) entram como métodos do repositório da feature, com nome que descreve a pergunta: `isInActiveOrder`, `hasActiveOrder`, `hasOrders`, `hasProductsInActiveOrders`, `categoryExists`. O use case não acessa o repositório de outra feature.

### 3. Use cases

Um arquivo por ação, uma classe por arquivo:

```ts
export interface DeleteProductInput {
  id: string;
}

export class DeleteProductUseCase {
  constructor(private readonly productRepository: ProductRepository) {}

  async execute({ id }: DeleteProductInput): Promise<void> {
    const product = await this.productRepository.findById(id);

    if (!product) {
      throw new NotFoundError('Produto não encontrado');
    }

    if (await this.productRepository.isInActiveOrder(id)) {
      throw new ConflictError('Produto está em um pedido ativo');
    }

    await this.productRepository.delete(id);
  }
}
```

- As dependências (repositórios e adapters) entram pelo construtor como `private readonly`, tipadas pela **interface**, nunca pela implementação Drizzle.
- Há um único método público, `execute`, que recebe um objeto `<Verb><Entity>Input` (exportado e desestruturado na assinatura) e tem o tipo de retorno explícito.
- É aqui que se aplica **toda** regra de negócio: existência, unicidade, bloqueios e transições de status. Controller e repositório não decidem regra.
- **Create**: valida as relações (`NotFoundError`) e depois a unicidade (`ConflictError`), normaliza os opcionais (`description ?? null`) e chama `create`.
- **Update**: `execute({ id, ...data })`. Busca a entidade (`NotFoundError`) e só revalida unicidade e relação **quando o campo veio e mudou** (`data.name !== undefined && data.name !== product.name`). O `id` nunca vai dentro de `data`.
- **Delete**: busca (`NotFoundError`), checa os bloqueios da spec (`ConflictError`) e só então chama `delete`. A cascata fica no banco (FK `onDelete`).
- Quem está autenticado entra no input com nome explícito (`requesterId` em [`delete-user-use-case.ts`](src/features/users/application/use-cases/delete-user-use-case.ts)), não como objeto de request.
- Quando o model tem dado que não pode sair (ex.: `passwordHash`), o use case devolve o formato público por um mapper em `application/mappers/` (veja [`to-public-user.ts`](src/features/users/application/mappers/to-public-user.ts) e o tipo `PublicUser`).

### 4. Erros

Use as classes de [`shared/domain/_errors/`](src/shared/domain/_errors/). Todas estendem `BaseError`, e o [`error-handler`](src/shared/infra/http/plugin/error-handler.ts) as converte em `{ code, message }` com o status certo:

| Classe                     | Status | Uso atual                                                                                                           |
| -------------------------- | :----: | ------------------------------------------------------------------------------------------------------------------- |
| `UnauthorizedError`        |  401   | Token ausente ou inválido; usuário ou senha inválidos no login.                                                     |
| `ForbiddenError`           |  403   | Autenticado, mas a role não tem permissão (`requireRole`).                                                          |
| `NotFoundError`            |  404   | Entidade, ou entidade relacionada, não existe.                                                                      |
| `ConflictError`            |  409   | Campo único já usado; exclusão bloqueada pela spec (pedido ativo, usuário com pedidos, admin excluindo a si mesmo). |
| `TooManyRequestsError`     |  429   | Rate limit.                                                                                                         |
| `BadRequestError`          |  400   | Existe, mas ainda não é usado.                                                                                      |
| `UnprocessableEntityError` |  422   | Existe, mas ainda não é usado.                                                                                      |

Para um caso que não está na tabela (ex.: transição de status inválida no módulo de pedidos), pergunte qual classe usar antes de decidir.

Erro de validação do Zod vira `400 VALIDATION_ERROR` com `issues` automaticamente. Qualquer outro erro vira `500`. Não crie classe nova de erro sem aprovação.

### 5. Schemas HTTP (Zod)

Ficam em `infra/schemas/`. Eles descrevem o contrato HTTP e geram o OpenAPI que o web consome.

- **`<entity>-schema.ts`**: o formato de resposta da entidade, com `.meta({ example })` em todos os campos. Datas são `z.date()`, ids usam o exemplo `'b7c1f0a2-3d4e-4f56-8a9b-0c1d2e3f4a5b'`, centavos levam `description: 'Preço em centavos'`.
- **`<entity>-id-param-schema.ts`**: `z.object({ id: z.string().min(1) })`.
- **`<verb>-<entity>-schema.ts`**: exporta `<verb><Entity>BodySchema` / `QuerySchema` e `<verb><Entity>ResponseSchema`. Quando a resposta é a entidade, reaproveite: `export const getProductResponseSchema = productSchema;`. Listas: `z.array(productSchema)`. Delete: `z.null().describe('Sem conteúdo')`.
- **Normalização na entrada**: os nomes únicos que a spec manda normalizar em minúsculas usam `z.string().trim().toLowerCase().min(1)`. Textos opcionais usam `.trim().min(1)`, com `.nullish()` no create e `.nullable()` no update.
- **Update** usa o objeto com `.partial().refine((body) => Object.keys(body).length > 0, { message: 'Informe ao menos um campo para atualizar' })`.
- Enums repetem os valores do domínio (`z.enum(['ADMIN', 'WAITER', 'KITCHEN'])`).

### 6. Repositório Drizzle

`infra/repositories/drizzle/drizzle-<entity>-repository.ts`, implementando a interface do domain:

```ts
export class DrizzleProductRepository implements ProductRepository {
  constructor(private readonly database = db) {}
  ...
}
```

- O `database = db` como default permite injetar outra conexão nos testes.
- `findBy*`: `const [row] = await ... .where(eq(...)).limit(1); return row ?? null;`.
- `findAll`: ordenado (`orderBy(asc(table.name))`) e com filtro condicional (`where(filter.x ? eq(...) : undefined)`).
- `create`: `.returning()` e, se não voltar linha, `throw new Error('Falha ao criar <entidade>')`.
- `update`: `.set({ ...data, updatedAt: new Date() })` com `.returning()` e, se não voltar linha, `NotFoundError`.
- `delete`: `delete().where(eq(...))`, sem retorno.
- O repositório não aplica regra de negócio, só persiste e consulta.
- **O módulo de pedidos ainda não existe.** As consultas que dependem dele (`isInActiveOrder`, `hasActiveOrder`, `hasOrders`, `hasProductsInActiveOrders`) retornam `Promise.resolve(false)` por enquanto. Mantenha esse contrato e implemente de verdade quando `orders` existir.

### 7. Controllers

Um controller por rota, como plugin Fastify:

```ts
export const getProductController: FastifyPluginAsyncZod = async (app) => {
  const getProductUseCase = new GetProductUseCase(new DrizzleProductRepository());

  app.get(
    '/',
    {
      prefixTrailingSlash: 'no-slash',
      schema: {
        params: productIdParamSchema,
        response: { 200: getProductResponseSchema },
      },
    },
    async (request) => {
      const result = await getProductUseCase.execute({ id: request.params.id });

      return {
        id: result.id,
        name: result.name,
        // ...campo a campo
      };
    },
  );
};
```

- **A composição acontece aqui**: o use case é instanciado uma vez, no corpo do plugin, com as implementações concretas (`DrizzleXRepository`, `BcryptHashAdapter`).
- A rota é sempre `'/'` com `prefixTrailingSlash: 'no-slash'`. O caminho real (`/:id`, `/login`, `/me`) vem do `prefix` em que o controller é registrado.
- O `schema` sempre declara `params`, `querystring` e `body` quando existem, e `response` com o status code.
- **Monte a resposta campo a campo a partir de `result`.** Nunca devolva o retorno do use case direto. Em listas, use `result.map((item) => ({ id: item.id, ... }))`. Assim o contrato fica visível e nenhum campo vaza.
- Os status são: `200` retornando o objeto, `201` com `reply.code(201).send({...})` e `204` com `reply.code(204).send(null)`.
- O id do usuário autenticado vem de `request.userId`, preenchido pelo `requireAuth`.
- O controller não tem `if` de regra de negócio. Ele só traduz HTTP ↔ use case (inclusive sinal de token, como em [`login-controller.ts`](src/features/users/infra/controllers/login-controller.ts)).

### 8. Rotas e permissões

`infra/routes/<entities>-routes.ts` junta os controllers da feature e aplica autenticação e role:

```ts
export const productsRoutes: FastifyPluginAsyncZod = async (app) => {
  await app.register(requireAuth);
  await app.register(requireRole(['ADMIN']));

  app.register(createProductController);
  app.register(listProductsController);
  app.register(getProductController, { prefix: '/:id' });
  app.register(updateProductController, { prefix: '/:id' });
  app.register(deleteProductController, { prefix: '/:id' });
};
```

- `requireAuth` e `requireRole` entram com `await` e **antes** dos controllers. As roles seguem a tabela [Roles e permissões](../../docs/specs/overview.md#roles-e-permissões).
- Se as rotas da feature exigem permissões diferentes, separe em escopos com `app.register(async (scoped) => { ... })`, como em [`auth-routes.ts`](src/features/users/infra/routes/auth-routes.ts) (login público, `/me` autenticado).
- Registre a feature em [`shared/infra/http/routes/index.ts`](src/shared/infra/http/routes/index.ts) com o prefixo no plural (`/products`).

### 9. Adapters (serviços externos)

Lib externa usada por um use case (hash, token, relógio, etc.) entra atrás de uma interface:

- Interface em `shared/domain/adapters/<kind>-adapter.ts` (ex.: [`HashAdapter`](src/shared/domain/adapters/hash-adapter.ts)).
- Implementação em `shared/infra/adapters/<kind>/<lib>-<kind>-adapter.ts` (ex.: [`BcryptHashAdapter`](src/shared/infra/adapters/hash/bcrypt-hash-adapter.ts)).
- O use case recebe a interface no construtor, e o controller injeta a implementação.

### 10. Variáveis de ambiente

Toda variável nova entra validada em [`shared/infra/config/env/index.ts`](src/shared/infra/config/env/index.ts) e documentada em [`.env.example`](.env.example). Leia sempre de `env`, nunca de `process.env` direto.

## Testes

Vitest, com os arquivos `*.spec.ts` **ao lado** do arquivo testado. Rode com `pnpm --filter @comanda/api test`.

### Use cases (unitário, com stub)

- Stub do repositório em `application/helpers/testing/make-<entity>-repository-stub.ts`, com um `vi.fn<Repo['metodo']>()` por método e `satisfies <Entity>Repository` (veja [`make-product-repository-stub.ts`](src/features/products/application/helpers/testing/make-product-repository-stub.ts)). Ao criar um método no repositório, adicione-o no stub.
- Factory em `make-<entity>.ts`: `makeProduct(overrides: Partial<Product> = {})` com valores fixos e datas `new Date('2026-01-01T00:00:00Z')`.
- O stub fica no topo do arquivo, com `const makeSut = () => new XUseCase(repositoryStub)`. O `beforeEach` configura o caminho feliz, e cada teste sobrescreve só o que precisa (os mocks são resetados pelo [`vitest.config.ts`](vitest.config.ts)).
- Cubra o caminho feliz (com `toHaveBeenCalledWith` dos argumentos) e **cada erro** com `rejects.toBeInstanceOf(XError)`, verificando também que o efeito colateral não aconteceu (`expect(repo.create).not.toHaveBeenCalled()`).

### Repositórios (integração, com banco real)

- Rodam contra o Postgres de teste definido em `.env.test`. Aplique as migrations com `pnpm --filter @comanda/api db:migrate:test`.
- `const makeSut = () => new DrizzleXRepository(db);`. O `beforeEach` limpa as tabelas envolvidas (filhas antes das mães) e o `afterAll` fecha a conexão (`db.$client.end()`).
- Use `nonExistentId = '00000000-0000-4000-8000-000000000000'` para os casos de "não existe".
- Teste cada método, inclusive as restrições do banco (único, FK) e que o `update` renova o `updatedAt`.
- Os arquivos rodam em sequência (`fileParallelism: false`) porque compartilham o banco.

## Checklist antes de terminar

- [ ] Regra de negócio só no use case, conferida contra o [`overview.md`](../../docs/specs/overview.md).
- [ ] Rotas protegidas com `requireAuth` e com a role da spec.
- [ ] Controller monta a resposta campo a campo, e o schema de resposta cobre todos os campos.
- [ ] Specs de use case e de repositório escritos e passando (`pnpm --filter @comanda/api test`).
- [ ] Migration gerada, se a tabela mudou.
- [ ] `pnpm check` e `pnpm build` na raiz passando.
- [ ] Se o contrato HTTP mudou, avise que o web precisa regenerar os tipos (`pnpm --filter @comanda/web generate:api`).
