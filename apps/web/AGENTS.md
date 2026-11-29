---
name: agents-web
description: Padrões de construção do módulo web (painel admin) do Comanda (React, TanStack Router e Query, react-hook-form, Zod, Radix, Tailwind). Use sempre que for criar ou alterar qualquer coisa em apps/web — página, rota, item de menu, chamada à api, hook de query ou mutation, formulário, dialog, lista ou estilo — para seguir a anatomia das features, o consumo tipado da api, a atualização do cache, o tratamento de erros e o uso exclusivo de tokens e primitives já adotados no código.
---

# Agentes: web

Instruções para construir features novas no painel administrativo. Elas complementam o [`AGENTS.md` da raiz](../../AGENTS.md) e não substituem as specs em [`docs/specs/`](../../docs/specs/). Para o mapa de pastas e o fluxo de dados, veja o [`README.md`](README.md) deste módulo.

O web é cliente da api: ele **não reimplementa regra de negócio**. Pode esconder ou desabilitar uma ação para guiar o admin, mas quem decide é a api, e a mensagem de erro dela é a que aparece para o usuário.

## Stack (já decidida, não troque)

Vite, React 19, TanStack Router (rotas por arquivo), TanStack Query, axios, react-hook-form com `@hookform/resolvers/zod`, Zod 4, Radix UI (primitives), Tailwind CSS 4, sonner (toasts), lucide-react (ícones), js-cookie. Os tipos da api são gerados com `openapi-typescript`. Dependência nova só com aprovação.

## Regras gerais

- **Imports absolutos com `#/`** (aponta para `src/`), inclusive dentro da própria feature: `'#/features/products/api/list-products'`. Não use `@/` nem caminhos relativos. As únicas exceções são os arquivos de bootstrap (`main.tsx` e `routes/__root.tsx`, que importam `router` e `styles.css`) e o `routeTree.gen.ts`, que é gerado.
- **Sem barrel files.** Os `index.tsx` que existem (`components/pages/index.tsx`, `components/layout/*/index.tsx`) **são componentes**, não reexportam nada.
- **Arquivos em kebab-case**, componentes em PascalCase, hooks começando com `use`.
- **Componentes como arrow function com export nomeado**: `export const ProductsList = () => { ... }`. As props ficam em `type <Componente>Props = { ... }`, no mesmo arquivo.
- **Identificadores em inglês e textos da interface em português**, conforme o [`overview.md`](../../docs/specs/overview.md).
- **Só tokens do [`design-tokens.md`](../../docs/specs/design-tokens.md).** Nada de cor, tamanho, sombra ou duração solta (veja [Estilo](#estilo)).
- **Nunca edite** [`src/routeTree.gen.ts`](src/routeTree.gen.ts) nem [`src/shared/types/api.d.ts`](src/shared/types/api.d.ts): os dois são gerados.

## Anatomia de uma feature

Uma feature é uma pasta em `src/features/<feature>/` com o nome no plural. Use [`products`](src/features/products/) como referência: tem listagem, formulário de criar/editar com select de outra entidade, conversão de valor (preço) e exclusão.

```
features/<feature>/
├── api/
│   ├── list-<entities>.ts      # tipo da entidade + fetch + queryKey + queryOptions
│   ├── create-<entity>.ts
│   ├── update-<entity>.ts
│   └── delete-<entity>.ts
├── hooks/
│   ├── use-<entities>.ts       # leitura (useSuspenseQuery)
│   ├── use-<entity>-form.ts    # form + mutation de criar/editar
│   └── use-delete-<entity>.ts  # mutation de exclusão
├── schemas/
│   └── <entity>-schema.ts      # schema Zod do formulário
└── components/
    ├── pages/index.tsx         # <Feature>Page, usada pela rota
    └── ui/
        ├── <entities>-list.tsx # lista + skeleton + estado vazio
        ├── <entity>-form-dialog.tsx
        └── delete-<entity>-dialog.tsx
```

Quando um dado é consumido por mais de uma feature, a camada `api` e o hook dele sobem para `shared/` (ex.: [`shared/api/list-categories.ts`](src/shared/api/list-categories.ts) e [`shared/hooks/use-categories.ts`](src/shared/hooks/use-categories.ts), usados por categorias e produtos). As mutations continuam na feature dona.

## Passo a passo de uma feature nova

### 1. Tipos da api

Com a api rodando em `http://localhost:8080`, rode `pnpm --filter @comanda/web generate:api`. Ele atualiza [`shared/types/api.d.ts`](src/shared/types/api.d.ts) a partir do OpenAPI. Todos os tipos de request e response saem de `paths` e **nunca são redeclarados à mão**.

### 2. Camada `api/`

Um arquivo por endpoint, sempre usando a instância [`api`](src/shared/lib/api.ts) (ela injeta o token `Bearer` do cookie).

**Listagem**, que também define o tipo da entidade e a query:

```ts
type ListProductsOperation = paths['/products']['get'];

export type Product =
  ListProductsOperation['responses'][200]['content']['application/json'][number];

export const listProducts = async () => {
  const { data } = await api.get<Product[]>('/products');

  return data;
};

export const productsQueryKey = ['products'] as const;

export const productsQueryOptions = queryOptions({
  queryKey: productsQueryKey,
  queryFn: listProducts,
});
```

**Mutations** importam o tipo da entidade do arquivo de listagem e tipam o body por `paths`:

```ts
export type CreateProductBody =
  paths['/products']['post']['requestBody']['content']['application/json'];

export const createProduct = async (body: CreateProductBody) => {
  const { data } = await api.post<Product>('/products', body);

  return data;
};
```

As assinaturas são `create<Entity>(body)`, `update<Entity>(id, body)` e `delete<Entity>(id)`. O delete não retorna nada. As funções só fazem a chamada HTTP, sem transformar dados.

### 3. Hooks

**Leitura**: embrulha `useSuspenseQuery` e devolve só `data`. Ordenação ou derivação de exibição vai em `select` (veja [`use-tables.ts`](src/features/tables/hooks/use-tables.ts)).

```ts
export const useProducts = () => {
  const { data } = useSuspenseQuery(productsQueryOptions);

  return data;
};
```

**Formulário** (`use-<entity>-form.ts`): um único hook para criar e editar. Ele recebe `{ entity?, onSuccess? }` e devolve `{ form, handleSubmit }`.

- `useForm<XFormValues>({ resolver: zodResolver(xSchema), defaultValues })`, com os `defaultValues` vindos da entidade (edição) ou vazios (criação).
- `useMutation` com `mutationFn` que **converte os valores do form no body da api** (ex.: `inputToCents(price)`, `description || null`) e decide entre `update` e `create` pela presença da entidade.
- `onError: handleApiError` em toda mutation. Ele mostra no toast a `message` que a api devolveu.
- `onSuccess` **atualiza o cache com `setQueryData`**: troca o item na edição e adiciona no fim na criação. Não use `invalidateQueries`, porque o QueryClient tem `staleTime: Infinity` e o cache é atualizado à mão. Se a mutation afeta outro cache, atualize-o também (o [`use-user-form.ts`](src/features/users/hooks/use-user-form.ts) atualiza a `session` quando o admin edita a si mesmo).
- `handleSubmit = form.handleSubmit((values) => mutateAsync(values))`. Use `mutateAsync` para o `isSubmitting` do form acompanhar a requisição.

**Exclusão** (`use-delete-<entity>.ts`): devolve o `useMutation` com `onError: handleApiError` e remove o item do cache no `onSuccess: (_, id) => ...`.

### 4. Schema do formulário

`schemas/<entity>-schema.ts` com o schema Zod **do formulário**, que não precisa ter o formato do body da api:

- As mensagens ficam em português, no próprio schema (`min(1, 'Informe o nome do produto')`).
- Exporte `export type <Entity>FormValues = z.infer<typeof <entity>Schema>`.
- Os valores refletem o input. Preço, por exemplo, é string (`'12,90'`) validada por regex e convertida para centavos no hook com [`shared/lib/currency.ts`](src/shared/lib/currency.ts).
- Quando criar e editar diferem, derive um schema do outro com `.extend` (veja [`user-schema.ts`](src/features/users/schemas/user-schema.ts)).
- Valide só o formato de entrada. Unicidade, existência e bloqueios são da api.

### 5. Componentes

**Página** (`components/pages/index.tsx`, exporta `<Feature>Page`):

```tsx
<div className="flex flex-col gap-8">
  <header className="flex items-start justify-between gap-6">
    <div className="flex flex-col gap-1">
      <h1 className="typo-heading-h1">Produtos</h1>
      <p className="typo-body-md text-text-secondary">...</p>
    </div>
    <ProductFormDialog trigger={<Button>...</Button>} />
  </header>

  <Suspense fallback={<ProductsListSkeleton />}>
    <ProductsList />
  </Suspense>
</div>
```

**Lista** (`<entities>-list.tsx`): exporta `<Entities>List` e `<Entities>ListSkeleton`.

- Lê os dados pelos hooks de leitura (suspende, por isso fica dentro de `Suspense`).
- O estado vazio é um bloco com borda tracejada, título `typo-heading-h4` e dica `typo-body-sm`.
- O cabeçalho da tabela é um componente local (`<Entities>TableHeader`) reaproveitado pelo skeleton, que usa `SKELETON_ROWS`, `animate-skeleton`, `role="status"` e `aria-label`.
- As ações por linha são botões `variant="ghost" size="icon"` com `aria-label` e ícone lucide `aria-hidden`, que abrem o dialog de edição e o de exclusão.

**Dialog de formulário** (`<entity>-form-dialog.tsx`): recebe `trigger` e a entidade opcional.

- Controla o `open` com `useState` e fecha no `onSuccess` do hook.
- O formulário é um componente interno (`<Entity>Form`) renderizado dentro de `<Suspense fallback={<PendingScreen />}>` quando depende de dados suspensos (ex.: categorias no form de produto).
- O form segue o padrão `<FormProvider {...form}><form onSubmit={handleSubmit} noValidate>` com os campos de [`shared/components/ui/fields/`](src/shared/components/ui/fields/): `InputField`, `TextareaField`, `SelectField` e `SubmitButton`. Eles leem o form pelo contexto, mostram o erro do campo e se desabilitam durante o envio.
- O título e o texto do botão mudam entre criar e editar (`product ? 'Salvar alterações' : 'Criar produto'`).

**Dialog de exclusão** (`delete-<entity>-dialog.tsx`): usa `AlertDialog` controlado.

- A descrição explica a cascata e os bloqueios das [regras de exclusão](../../docs/specs/overview.md#regras-de-exclusão) daquela entidade.
- O botão de confirmar é `variant="danger"` e chama `mutate(id, { onSuccess: () => setOpen(false) })`. Os botões ficam desabilitados com `isPending`.

### 6. Rota e navegação

- Crie `src/routes/_protected/<feature>.tsx`. Ele só declara a rota e aponta para a página da feature:

  ```tsx
  export const Route = createFileRoute('/_protected/products')({
    component: ProductsPage,
  });
  ```

- O `routeTree.gen.ts` é regenerado pelo plugin do Vite no `dev`/`build`, ou com `pnpm --filter @comanda/web generate-routes`.
- Adicione o item em `navItems` no [`ProtectedLayout`](src/shared/components/layout/protected/index.tsx).
- O layout `_protected` já garante sessão válida e entrega o usuário logado no contexto. Para ler o usuário: `useRouteContext({ from: '/_protected' })`.
- Rota nova fora de `_protected` (pública ou de visitante) precisa de aprovação.

## Estilo

- Use só as classes geradas pelos tokens de [`styles.css`](src/styles.css) e do [`design-tokens.md`](../../docs/specs/design-tokens.md): cores semânticas (`bg-bg-surface`, `text-text-secondary`, `text-feedback-danger-fg`, `bg-status-*`, `bg-role-*`), tipografia (`typo-heading-h1`, `typo-body-md`, `typo-label-md`, `typo-numeric-*`), tamanhos (`size-icon-sm`, `size-avatar-md`) e variáveis de componente (`h-(--component-button-height-md)`, `rounded-(--component-card-radius)`).
- Combine classes com [`cn`](src/shared/lib/cn.ts).
- Não use os primitives do Radix direto nas features. Use os wrappers de [`shared/components/ui/primitives/`](src/shared/components/ui/primitives/) (`Button`, `Dialog`, `AlertDialog`, `Select`, `Table`, `DropdownMenu`...), que já aplicam os tokens. Variação nova de um primitive (variant/size) entra no próprio primitive, com tokens.
- A api guarda nomes em minúsculas. Para exibir, capitalize com `first-letter:uppercase` (ou capitalize o label do select), sem alterar o dado.
- Valores em centavos são exibidos com `formatCents`, e datas com `Intl.DateTimeFormat('pt-BR')`.
- Ícones vêm de `lucide-react` (veja o [README de marca](../../docs/specs/assets/brand/README.md)).

## Sessão e erros

- O token fica no cookie `comanda.session`, acessado só pelo helper [`cookies`](src/shared/lib/cookies.ts). O logout é feito pelo [`useLogout`](src/shared/hooks/use-logout.ts), que remove o cookie, limpa o cache e volta para `/`.
- A sessão é a query `sessionQueryOptions` ([`shared/api/get-session.ts`](src/shared/api/get-session.ts)), resolvida no `beforeLoad` dos layouts `_auth` e `_protected`.
- O erro de query e de mutation é tipado como `AxiosError<ApiErrorResponse>` (registrado em [`query-client.ts`](src/shared/provider/query-client.ts)). Trate sempre com `handleApiError` e não escreva mensagem de erro própria para um erro que a api já descreve.

## Checklist antes de terminar

- [ ] Tipos regenerados da api, sem tipo de entidade escrito à mão.
- [ ] Nenhuma regra de negócio no web, só validação de formato no schema do form.
- [ ] Cache atualizado com `setQueryData` em toda mutation, e `handleApiError` no `onError`.
- [ ] Lista com `Suspense` e skeleton, estado vazio e ações com `aria-label`.
- [ ] Só tokens no estilo, sem valor solto.
- [ ] Rota em `_protected` e item no menu.
- [ ] `pnpm check` e `pnpm build` na raiz passando.
