# syntax=docker/dockerfile:1

# O build roda a partir da raiz do monorepo, porque o lockfile do pnpm fica lá:
#   docker build -f apps/api/Dockerfile -t comanda-api .

# -----------------------------------------------------------------------------
# Etapa 1 (base): Node com o pnpm instalado. As outras etapas partem desta.
# -----------------------------------------------------------------------------
FROM node:26-slim AS base

# Mesma versão do campo "packageManager" do package.json da raiz.
RUN npm install --global pnpm@12.21.0

# Evita prompts interativos do pnpm durante o build.
ENV CI=true

WORKDIR /app

# -----------------------------------------------------------------------------
# Etapa 2 (build): instala todas as dependências (inclusive as de dev) e
# compila o TypeScript para JavaScript em apps/api/dist.
# -----------------------------------------------------------------------------
FROM base AS build

# Copia só os manifestos primeiro. Enquanto eles não mudarem, o Docker
# reaproveita o cache desta camada e não reinstala as dependências.
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY apps/api/package.json apps/api/

# A raiz ("comanda") entra no filtro porque o typescript é devDependency dela.
RUN pnpm install --frozen-lockfile --filter @comanda/api... --filter comanda

COPY apps/api/tsconfig.json apps/api/
COPY apps/api/src apps/api/src

RUN pnpm --filter @comanda/api build

# -----------------------------------------------------------------------------
# Etapa 3 (runtime): imagem final, só com as dependências de produção e o
# JavaScript compilado. Código-fonte e dependências de dev ficam para trás.
# -----------------------------------------------------------------------------
FROM base AS runtime

ENV NODE_ENV=production

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY apps/api/package.json apps/api/

RUN pnpm install --prod --frozen-lockfile --filter @comanda/api

COPY --from=build /app/apps/api/dist apps/api/dist

# SQL das migrations, lido pelo dist/.../migrate.js (comando "pnpm db:migrate:prod").
COPY apps/api/drizzle apps/api/drizzle

WORKDIR /app/apps/api

# Roda sem root, com o usuário "node" que já vem na imagem oficial.
USER node

EXPOSE 3000

CMD ["node", "dist/index.js"]
