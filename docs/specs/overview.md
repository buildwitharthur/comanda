---
name: overview
description: Visão geral do sistema de gestão de restaurante (projeto de portfólio). Use sempre que for iniciar uma tarefa no projeto, para entender os módulos (web, api, mobile), o modelo de domínio (usuário, mesa, categoria, produto, pedido, item de pedido), as roles (admin, garçom, cozinha), as regras de acesso, a máquina de status do pedido, a ocupação de mesas e as regras de exclusão antes de escrever código ou specs mais detalhadas.
---

# Visão geral: gestão de restaurante

Projeto pessoal para portfólio: uma plataforma para gerenciar o dia a dia de um restaurante. Ela cobre o cadastro do cardápio e das mesas, o registro dos pedidos e o acompanhamento desses pedidos pela cozinha até a entrega na mesa.

Este documento trata só de fluxos e regras de negócio. Ele descreve **o que** o sistema faz, não **com o que** é construído. Detalhes técnicos (linguagem, framework, banco, mecanismo de autenticação, formato da api) ficam nas specs de cada módulo.

## Módulos

O projeto tem três módulos. Toda regra de negócio fica na **api**. **web** e **mobile** são clientes que só consomem a api.

| Módulo   | Público          | Responsabilidade                                                                                                         |
| -------- | ---------------- | ------------------------------------------------------------------------------------------------------------------------ |
| `api`    | —                | Centraliza a lógica da plataforma: regras de negócio, persistência, autenticação e autorização.                          |
| `web`    | Admin            | Cadastro de categorias, produtos e mesas, visualização dos pedidos e gestão de usuários.                                 |
| `mobile` | Garçom e cozinha | Dois painéis: o do garçom, para anotar e acompanhar pedidos por mesa, e o da cozinha, para preparar e finalizar pedidos. |

### web (painel administrativo)

- CRUD de **categorias**.
- CRUD de **produtos**, sempre ligados a uma categoria.
- CRUD de **mesas**, com a ocupação atual de cada uma.
- Visualização dos **pedidos** e cancelamento quando necessário.
- Gestão de **usuários**: criar, editar role e excluir.

### mobile

**Painel do garçom**

- Ver as mesas e quais estão livres ou ocupadas.
- Escolher uma mesa livre e montar um pedido com um ou mais itens (produto + quantidade). Enquanto monta, o garçom pode ajustar os itens à vontade. Ao enviar, o pedido vai para produção e não pode mais ser editado.
- Acompanhar o status dos pedidos que anotou, consultando o app. Não há notificação.
- Marcar um pedido finalizado como **enviado** depois de levá-lo à mesa.
- Cancelar um pedido que ainda não foi finalizado.

**Painel da cozinha**

- Ver a fila de pedidos `PENDING` e `IN_PREPARATION`.
- Iniciar o preparo (`IN_PREPARATION`) e marcar o pedido como `FINISHED`.
- Cancelar um pedido que ainda não foi finalizado (ex.: falta de ingrediente).
- Ver o histórico dos pedidos do dia.

### api

- Única fonte de verdade: os clientes não implementam regra de negócio.
- Autentica os usuários e autoriza cada ação conforme a role.
- Valida toda transição de status do pedido e a ocupação das mesas.
- Expõe operações para autenticação, categorias, produtos, mesas, pedidos e usuários.

## Acesso

- Todo uso do sistema exige login. Não há ações anônimas.
- Depois do login, a api sabe em cada ação quem é o usuário e qual é a sua role.
- A api recusa a ação quando o usuário não está autenticado e também quando está autenticado mas a role não tem permissão.

## Modelo de domínio

```
Categoria 1 ──── N Produto
Mesa      1 ──── N Pedido
Pedido    1 ──── N ItemPedido N ──── 1 Produto
Usuario   (role: ADMIN | WAITER | KITCHEN) 1 ──── N Pedido (garçom que anotou)
```

- **Categoria**: agrupa produtos (ex.: Bebidas, Pratos, Sobremesas). Tem um nome único, normalizado em minúsculas.
- **Produto**: item do cardápio. Precisa ter exatamente **uma** categoria. Tem nome único (normalizado em minúsculas), descrição opcional e preço (guardado em centavos).
- **Mesa**: entidade própria, identificada por um número único. Uma mesa pode ter vários pedidos ao longo do tempo, mas **só um ativo por vez** (ver [Ocupação de mesas](#ocupação-de-mesas)).
- **Pedido**: precisa de **uma** mesa, é registrado por um garçom e tem **um ou mais** itens e um status.
- **ItemPedido**: liga um produto a um pedido, com quantidade.
- **Usuario**: pessoa que usa o sistema. Tem nome, nome de usuário (único, usado no login), senha e **uma** das três roles. Não há e-mail.

### Nomes no código

Todo o código é em inglês: **rotas**, **models**, **roles** (`ADMIN`, `WAITER`, `KITCHEN`) e **status** (`PENDING`, `IN_PREPARATION`, `FINISHED`, `SENT`, `CANCELED`). Esta spec e a interface continuam em português.

| Domínio      | Model       |
| ------------ | ----------- |
| `Categoria`  | `Category`  |
| `Produto`    | `Product`   |
| `Mesa`       | `Table`     |
| `Pedido`     | `Order`     |
| `ItemPedido` | `OrderItem` |
| `Usuario`    | `User`      |

## Máquina de status do pedido

```
                ┌───────────┐  cozinha   ┌────────────┐  cozinha   ┌────────────┐  garçom   ┌─────────┐
  garçom cria → │ PENDING  │ ─────────> │ IN_PREPARATION │ ─────────> │ FINISHED │ ────────> │ SENT │
                └───────────┘            └────────────┘            └────────────┘           └─────────┘
                      │                        │
                      │ garçom / cozinha /     │ garçom / cozinha /
                      │ admin                  │ admin
                      ▼                        ▼
                ┌──────────────────────────────────┐
                │            CANCELED             │
                └──────────────────────────────────┘
```

| Status           | Significado                                          | Ocupa a mesa | Terminal |
| ---------------- | ---------------------------------------------------- | :----------: | :------: |
| `PENDING`        | Anotado pelo garçom, aguardando a cozinha.           |      ✅      |          |
| `IN_PREPARATION` | A cozinha começou a preparar.                        |      ✅      |          |
| `FINISHED`       | Preparo concluído, aguardando o garçom levar à mesa. |              |          |
| `SENT`           | Entregue na mesa.                                    |              |    ✅    |
| `CANCELED`       | Cancelado antes de ficar pronto.                     |              |    ✅    |

Um pedido é **ativo** enquanto está em `PENDING` ou `IN_PREPARATION`.

### Transições permitidas

| De               | Para             | Quem pode              |
| ---------------- | ---------------- | ---------------------- |
| —                | `PENDING`        | WAITER                 |
| `PENDING`        | `IN_PREPARATION` | KITCHEN                |
| `IN_PREPARATION` | `FINISHED`       | KITCHEN                |
| `FINISHED`       | `SENT`           | WAITER                 |
| `PENDING`        | `CANCELED`       | WAITER, KITCHEN, ADMIN |
| `IN_PREPARATION` | `CANCELED`       | WAITER, KITCHEN, ADMIN |

Qualquer transição fora dessa tabela é rejeitada pela api. Um pedido `FINISHED` não pode mais ser cancelado, e status terminais não mudam.

## Ocupação de mesas

- Uma mesa está **ocupada** enquanto tiver um pedido ativo (`PENDING` ou `IN_PREPARATION`) e **livre** caso contrário.
- A ocupação é calculada a partir dos pedidos, não é um campo editado à mão.
- A api rejeita a criação de um pedido em mesa ocupada, venha de qualquer garçom.
- A mesa volta a ficar livre quando o pedido ativo é `FINISHED` ou `CANCELED`.

## Roles e permissões

| Ação                                           | ADMIN | WAITER | KITCHEN |
| ---------------------------------------------- | :---: | :----: | :-----: |
| Gerenciar categorias, produtos e mesas         |  ✅   |        |         |
| Gerenciar usuários                             |  ✅   |        |         |
| Visualizar todos os pedidos                    |  ✅   |        |   ✅    |
| Visualizar os próprios pedidos                 |       |   ✅   |         |
| Ver mesas livres e ocupadas                    |  ✅   |   ✅   |         |
| Anotar pedido em uma mesa livre                |       |   ✅   |         |
| Iniciar preparo / finalizar pedido             |       |        |   ✅    |
| Marcar pedido como enviado                     |       |   ✅   |         |
| Cancelar pedido (`PENDING` / `IN_PREPARATION`) |  ✅   |   ✅   |   ✅    |
| Ver histórico de pedidos do dia                |  ✅   |        |   ✅    |

A api é quem garante essas permissões, a partir da role do usuário autenticado. Esconder botões nos clientes não basta.

## Fluxo principal

1. O **admin** (web) cadastra as categorias, os produtos e as mesas.
2. O **admin** cria os usuários de garçom e cozinha.
3. O **garçom** (mobile) faz login, escolhe uma mesa livre, adiciona itens e envia o pedido. O pedido fica `PENDING` e a mesa fica ocupada.
4. A **cozinha** (mobile) pega o pedido da fila (`IN_PREPARATION`) e, ao terminar, marca como `FINISHED`. A mesa fica livre.
5. O **garçom** confere no app que o pedido está pronto, leva à mesa e marca como `SENT`.
6. O pedido aparece no histórico do dia, visível para a cozinha e o admin.

## Regras de negócio

- Nenhum produto existe sem categoria.
- Nenhum pedido existe sem mesa e sem pelo menos um item.
- O número da mesa é único.
- Uma mesa tem no máximo um pedido ativo.
- Todo usuário tem exatamente uma role.
- Mudanças de status seguem só as transições permitidas acima.
- Depois de enviado para produção (criado como `PENDING`), o pedido não pode ser editado: não é possível adicionar, remover ou alterar itens, nem trocar a mesa. Para corrigir, o pedido é cancelado e um novo é anotado. O cancelamento libera a mesa, então o novo pedido pode ser feito na mesma mesa.
- O "histórico do dia" considera os pedidos criados na data atual, em qualquer status.

## Regras de exclusão

Regra geral: **nada que esteja em um pedido ativo pode ser excluído.** Isso evita que a cozinha perca um item ou um pedido enquanto prepara. Fora isso, a exclusão é em cascata e irreversível, e o web pede confirmação mostrando quantos registros serão removidos.

### Categoria

1. Bloqueada se algum produto da categoria estiver em um pedido ativo.
2. Caso contrário, remove os **produtos** da categoria e segue a regra de exclusão de produto para cada um.

### Produto

1. Bloqueado se o produto estiver em um pedido ativo.
2. Caso contrário, remove os **itens de pedido** com esse produto.
3. Pedidos que ficarem **sem nenhum item** também são removidos. Pedidos que ainda têm itens de outros produtos continuam existindo.

```
Categoria ──> Produtos ──> ItensPedido desses produtos ──> Pedidos que ficaram vazios
```

### Mesa

1. Bloqueada se a mesa estiver ocupada.
2. Caso contrário, remove os **pedidos** da mesa e os **itens** desses pedidos.

### Usuário

1. Um usuário que nunca anotou pedidos pode ser excluído.
2. Um usuário com pedidos não pode ser excluído. Assim o histórico mantém quem anotou cada pedido.
3. O admin não pode excluir a si mesmo.
