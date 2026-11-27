<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/specs/assets/brand/logo/comanda-logo-stacked-dark.svg" />
  <img src="docs/specs/assets/brand/logo/comanda-logo-stacked.svg" alt="Comanda" height="160" />
</picture>

**Do salão à cozinha, sem papel.**

Mesas, pedidos e cozinha em um só fluxo: o garçom anota, a cozinha prepara, a mesa recebe.

</div>

<br />

![Comanda: do salão à cozinha, sem papel](docs/specs/assets/brand/social/og-image.png)

## A ideia

Em muito restaurante, o pedido ainda nasce num bloquinho de papel: o garçom anota, leva até a cozinha, a cozinha pendura numa fila de comandas e, quando o prato sai, alguém precisa lembrar de qual mesa ele era. Papel some, letra não se entende, pedido fica esquecido e ninguém sabe ao certo quais mesas estão livres.

A **Comanda** troca esse papel por uma plataforma digital que acompanha o pedido do começo ao fim:

- o **garçom** anota o pedido no celular, direto da mesa;
- a **cozinha** recebe o pedido numa fila, prepara e avisa que está pronto;
- o **garçom** confere que o prato saiu e marca a entrega;
- o **administrador** cuida do cardápio, das mesas e da equipe.

Cada pessoa vê só o que precisa, e todo mundo enxerga o mesmo estado do pedido em tempo real de consulta.

> Projeto pessoal de portfólio.

## Quem usa

|     | Perfil      | Onde       | O que faz                                                                           |
| :-: | ----------- | ---------- | ----------------------------------------------------------------------------------- |
| 🛡️  | **Admin**   | Painel web | Cadastra categorias, produtos e mesas, acompanha os pedidos e gerencia os usuários. |
| 🧑‍🍳  | **Cozinha** | App mobile | Vê a fila de pedidos, inicia o preparo, finaliza e consulta o histórico do dia.     |
| 🍽️  | **Garçom**  | App mobile | Vê as mesas livres, anota pedidos, acompanha o status e marca a entrega na mesa.    |

Todo acesso exige login, e cada ação é liberada conforme o perfil de quem está usando.

## O fluxo

```mermaid
sequenceDiagram
    autonumber
    actor A as Admin
    actor G as Garçom
    participant P as Comanda
    actor C as Cozinha

    A->>P: Cadastra categorias, produtos e mesas
    A->>P: Cria os usuários de garçom e cozinha
    G->>P: Escolhe uma mesa livre e envia o pedido
    Note over P: Pedido PENDENTE · mesa ocupada
    C->>P: Pega o pedido da fila
    Note over P: Pedido EM_PREPARO
    C->>P: Termina o preparo
    Note over P: Pedido FINALIZADO · mesa livre
    G->>P: Leva à mesa e marca a entrega
    Note over P: Pedido ENVIADO · entra no histórico do dia
```

1. O **admin** monta o restaurante no sistema: categorias, produtos do cardápio e mesas.
2. O **admin** cria as contas da equipe de salão e de cozinha.
3. O **garçom** escolhe uma mesa livre, adiciona os itens e envia. A partir daí o pedido vai para a produção e não pode mais ser editado.
4. A **cozinha** pega o pedido da fila, prepara e marca como finalizado.
5. O **garçom** vê no app que o pedido está pronto, leva à mesa e marca como enviado.
6. O pedido fica no histórico do dia, visível para a cozinha e para o admin.

Precisou corrigir? O pedido é cancelado e um novo é anotado na mesma mesa.

## A vida de um pedido

Todo pedido passa por uma sequência fixa de estados. Nenhum atalho é permitido.

```mermaid
stateDiagram-v2
    direction LR
    [*] --> PENDENTE: garçom envia
    PENDENTE --> EM_PREPARO: cozinha inicia
    EM_PREPARO --> FINALIZADO: cozinha finaliza
    FINALIZADO --> ENVIADO: garçom entrega
    PENDENTE --> CANCELADO
    EM_PREPARO --> CANCELADO
    ENVIADO --> [*]
    CANCELADO --> [*]
```

| Status            | O que significa                           |
| ----------------- | ----------------------------------------- |
| 🟡 **Pendente**   | Anotado pelo garçom, esperando a cozinha. |
| 🔵 **Em preparo** | A cozinha está preparando.                |
| 🟢 **Finalizado** | Pronto, esperando o garçom levar à mesa.  |
| ⚪ **Enviado**    | Entregue na mesa. Fim do pedido.          |
| 🔴 **Cancelado**  | Cancelado antes de ficar pronto.          |

## Mesas livres e ocupadas

A ocupação de uma mesa não é marcada à mão: ela vem dos pedidos. Uma mesa está **ocupada** enquanto tem um pedido pendente ou em preparo, e volta a ficar **livre** assim que esse pedido é finalizado ou cancelado. Assim, dois garçons nunca abrem pedido na mesma mesa ao mesmo tempo.

## Regras que protegem a operação

- Todo produto pertence a uma categoria, e todo pedido tem uma mesa e pelo menos um item.
- Cada mesa tem um número único e no máximo um pedido em andamento.
- Nada que esteja num pedido em andamento pode ser excluído, para a cozinha nunca perder um item no meio do preparo.
- Quem já anotou pedidos não é excluído, só desativado, para o histórico continuar dizendo quem anotou cada pedido.
- Esconder um botão não basta: as permissões de cada perfil são garantidas pelo próprio sistema.

## Os módulos

| Módulo     | Para quem        | Papel                                                                                                     |
| ---------- | ---------------- | --------------------------------------------------------------------------------------------------------- |
| **api**    | —                | O cérebro da plataforma. Guarda os dados, aplica as regras de negócio e decide quem pode fazer o quê.     |
| **web**    | Admin            | Painel administrativo: cardápio, mesas, pedidos e equipe.                                                 |
| **mobile** | Garçom e cozinha | Dois painéis num só app: o do salão, para anotar e acompanhar, e o da cozinha, para preparar e finalizar. |

Web e mobile são só janelas para a api: toda regra mora nela.

## Identidade visual

<p>
  <img src="docs/specs/assets/brand/app/app-icon-1024.png" alt="Ícone do app Comanda" width="96" />
</p>

O símbolo é uma **comanda**: o papel em que o garçom anota o pedido, com o picote em zigue-zague na base. A cor da marca é o laranja **brasa**, e cada status do pedido tem sua cor, sempre acompanhada do nome, para ninguém depender só da cor para entender a tela. O painel da cozinha usa tema escuro, pensado para leitura à distância e turnos longos.

## Documentação

As regras completas do produto ficam em [`docs/specs/`](docs/specs/):

- [Visão geral](docs/specs/overview.md): módulos, domínio, perfis, status, ocupação e regras de exclusão.
- [Design tokens](docs/specs/design-tokens.md): cores, tipografia, espaçamentos, temas e componentes.
- [Marca](docs/specs/assets/brand/README.md): logo, favicons, ícones de app e imagem de compartilhamento.

Para quem (ou o quê) for contribuir com código, as orientações estão em [`AGENTS.md`](AGENTS.md).
