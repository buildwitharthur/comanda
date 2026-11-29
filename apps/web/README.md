# web

Painel administrativo do Comanda, usado pelo **admin** para cadastrar categorias, produtos e mesas e gerenciar usuários. É um cliente da [api](../api/README.md): toda regra de negócio fica lá.

- Escopo do painel: seção "web" do [`docs/specs/overview.md`](../../docs/specs/overview.md).
- Tokens visuais: [`docs/specs/design-tokens.md`](../../docs/specs/design-tokens.md).
- Padrões para construir features: [`AGENTS.md`](AGENTS.md).

**Stack:** Vite, React 19, TanStack Router (rotas por arquivo), TanStack Query, axios, react-hook-form, Zod 4, Radix UI, Tailwind CSS 4, sonner e lucide-react.

## Como rodar

```sh
cp apps/web/.env.example apps/web/.env   # VITE_API_URL, por padrão http://localhost:8080
pnpm --filter @comanda/web dev           # http://localhost:3000
```

A api precisa estar no ar para o login funcionar.

| Script            | O que faz                                                                                                                  |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------- |
| `dev`             | Sobe o Vite na porta 3000.                                                                                                 |
| `build`           | Build de produção em `dist/`.                                                                                              |
| `preview`         | Serve o build localmente.                                                                                                  |
| `generate:api`    | Gera `src/shared/types/api.d.ts` a partir do OpenAPI da api (`http://localhost:8080/openapi.yml`). Precisa da api rodando. |
| `generate-routes` | Regenera `src/routeTree.gen.ts`. O plugin do Vite já faz isso no `dev` e no `build`.                                       |

Em produção, o [`Dockerfile`](Dockerfile) gera o build e o serve com nginx ([`nginx.conf`](nginx.conf)), com fallback para `index.html` e cache longo nos assets com hash.

## Estrutura

```
apps/web/
├── public/
│   ├── assets/               # logo, favicons, ícones do app, og image, webmanifest
│   └── fonts/                # fontes self-hosted (Fraunces, Manrope, JetBrains Mono)
├── src/
│   ├── main.tsx              # monta o React e o RouterProvider
│   ├── router.tsx            # cria o router com QueryClient no contexto, Toaster e tela de pending
│   ├── styles.css            # Tailwind + design tokens (cores, tipografia, espaçamentos, animações)
│   ├── routeTree.gen.ts      # gerado pelo TanStack Router (não editar)
│   ├── routes/               # rotas por arquivo (finas: só apontam para a página da feature)
│   ├── features/             # um módulo por área do painel
│   │   ├── auth/
│   │   ├── categories/
│   │   ├── products/
│   │   ├── tables/
│   │   └── users/
│   └── shared/               # o que é usado por mais de uma feature
├── index.html
├── vite.config.ts
├── tsr.config.json           # config do gerador de rotas
├── Dockerfile
└── nginx.conf
```

### `src/routes/`

| Arquivo                    | Finalidade                                                                                                                                                |
| -------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `__root.tsx`               | Rota raiz: importa o CSS global, renderiza o `Outlet` e os devtools.                                                                                      |
| `_auth.tsx`                | Layout de visitante (`AuthLayout`). Se já houver sessão válida, redireciona para `/tables`.                                                               |
| `_auth/index.tsx`          | `/`: tela de login.                                                                                                                                       |
| `_protected.tsx`           | Layout autenticado (`ProtectedLayout` com o menu lateral). Sem sessão válida, limpa o cookie e redireciona para `/`. Coloca o `user` no contexto da rota. |
| `_protected/<feature>.tsx` | `/tables`, `/products`, `/categories`, `/users`: cada uma renderiza a página da feature.                                                                  |

O prefixo `_` indica um layout sem segmento na URL.

### `src/features/<feature>/`

| Pasta               | Finalidade                                                                                                                                                          |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `api/`              | Uma função por endpoint (`list-`, `create-`, `update-`, `delete-`). Os tipos saem do `api.d.ts` gerado. A listagem também exporta a `queryKey` e as `queryOptions`. |
| `hooks/`            | `use-<entities>` (leitura com `useSuspenseQuery`), `use-<entity>-form` (form + mutation de criar/editar) e `use-delete-<entity>`.                                   |
| `schemas/`          | Schema Zod do formulário, com as mensagens de validação em português.                                                                                               |
| `components/pages/` | A página da feature (`<Feature>Page`), usada pela rota.                                                                                                             |
| `components/ui/`    | Componentes da página: lista com skeleton, dialog de formulário e dialog de exclusão.                                                                               |

### `src/shared/`

| Pasta                          | Finalidade                                                                                                                                         |
| ------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| `api/`                         | Endpoints usados por mais de uma feature: `get-session` (`/auth/me`) e `list-categories` (usado por categorias e produtos).                        |
| `hooks/`                       | Hooks compartilhados: `use-categories` e `use-logout`.                                                                                             |
| `components/layout/`           | `auth/` (tela dividida com a ilustração da comanda) e `protected/` (menu lateral, navegação e menu do usuário).                                    |
| `components/ui/primitives/`    | Wrappers dos componentes Radix e HTML já estilizados com tokens: `Button`, `Dialog`, `AlertDialog`, `Select`, `Table`, `Input`...                  |
| `components/ui/fields/`        | Campos ligados ao react-hook-form pelo contexto (`InputField`, `TextareaField`, `SelectField`, `SubmitButton`), com label, erro e estado de envio. |
| `components/ui/feedback/`      | Estados de carregamento (`PendingScreen`).                                                                                                         |
| `components/ui/role-badge.tsx` | Badge de role com os labels em português.                                                                                                          |
| `lib/`                         | Utilitários: instância `api` do axios, `cookies`, `cn`, formatação de centavos (`currency`) e `handleApiError`.                                    |
| `provider/`                    | `QueryClient` (configuração padrão) e o `Toaster` do sonner.                                                                                       |
| `constants/`                   | Constantes globais (nome do cookie de sessão).                                                                                                     |
| `types/api.d.ts`               | Tipos da api gerados pelo `openapi-typescript` (não editar).                                                                                       |

## Fluxo

### Sessão

```
login (features/auth)
  └─ POST /auth/login → token salvo no cookie "comanda.session" → navega para /tables

toda requisição
  └─ shared/lib/api.ts injeta "Authorization: Bearer <token>" a partir do cookie

entrar em uma rota _protected
  └─ beforeLoad: sem cookie → redirect "/"
                 com cookie → queryClient.query(sessionQueryOptions) (GET /auth/me)
                              ok    → { user } no contexto da rota
                              falha → remove o cookie e redirect "/"

logout (useLogout)
  └─ remove o cookie, limpa o cache do QueryClient e navega para "/"
```

### Dados de uma página

Exemplo: a página de produtos.

```
routes/_protected/products.tsx
  └─ ProductsPage
       ├─ header + ProductFormDialog (botão "Novo produto")
       └─ <Suspense fallback={<ProductsListSkeleton />}>
            └─ ProductsList
                 ├─ useProducts()   → useSuspenseQuery(productsQueryOptions) → GET /products
                 ├─ useCategories() → useSuspenseQuery(categoriesQueryOptions) → GET /categories
                 └─ por linha: ProductFormDialog (editar) e DeleteProductDialog (excluir)
```

O QueryClient usa `staleTime: Infinity`, sem retry e sem refetch ao focar a janela. Cada lista é buscada uma vez e fica no cache, e as mutations atualizam esse cache diretamente.

### Criar ou editar

```
ProductFormDialog (controla open)
  └─ ProductForm
       └─ useProductForm({ product?, onSuccess })
            ├─ useForm + zodResolver(productSchema)   valida o formato no cliente
            ├─ submit → mutationFn converte form → body (preço em centavos, descrição vazia → null)
            │           e chama createProduct(body) ou updateProduct(id, body)
            ├─ sucesso → setQueryData(productsQueryKey, ...) troca ou adiciona o item
            │            e fecha o dialog
            └─ erro    → handleApiError → toast com a mensagem devolvida pela api
```

### Excluir

```
DeleteProductDialog (AlertDialog, explica a cascata da spec)
  └─ useDeleteProduct().mutate(id)
       ├─ sucesso → remove o item do cache e fecha o dialog
       └─ erro    → toast com a mensagem da api (ex.: produto em pedido ativo)
```

### Contrato com a api

Os tipos de request e response não são escritos à mão. Quando a api muda um contrato, rode `pnpm --filter @comanda/web generate:api` com a api no ar, e o TypeScript aponta o que precisa ser ajustado no web.
