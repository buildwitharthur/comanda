# syntax=docker/dockerfile:1

# O build roda a partir da raiz do monorepo, porque o lockfile do pnpm fica lá:
#   docker build -f apps/web/Dockerfile --build-arg VITE_API_URL=https://api.exemplo.com -t comanda-web .

# -----------------------------------------------------------------------------
# Etapa 1 (build): instala as dependências e gera os arquivos estáticos em
# apps/web/dist. O conteúdo de apps/web/public é copiado para o dist pelo Vite.
# -----------------------------------------------------------------------------
FROM node:26-slim AS build

# Mesma versão do campo "packageManager" do package.json da raiz.
RUN npm install --global pnpm@12.21.0

# Evita prompts interativos do pnpm durante o build.
ENV CI=true

WORKDIR /app

# Copia só os manifestos primeiro. Enquanto eles não mudarem, o Docker
# reaproveita o cache desta camada e não reinstala as dependências.
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY apps/web/package.json apps/web/

RUN pnpm install --frozen-lockfile --filter @comanda/web...

# O Vite embute as variáveis VITE_* no JavaScript durante o build, então a URL
# da api precisa ser informada aqui (não dá para trocar no `docker run`).
ARG VITE_API_URL
ENV VITE_API_URL=$VITE_API_URL

COPY apps/web/index.html apps/web/tsconfig.json apps/web/tsr.config.json apps/web/vite.config.ts apps/web/
COPY apps/web/public apps/web/public
COPY apps/web/src apps/web/src

RUN pnpm --filter @comanda/web build

# -----------------------------------------------------------------------------
# Etapa 2 (runtime): Nginx servindo só os arquivos estáticos, com compressão
# gzip e fallback para o index.html (as rotas são resolvidas no navegador).
# -----------------------------------------------------------------------------
FROM nginx:1.29-alpine AS runtime

COPY apps/web/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/apps/web/dist /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
