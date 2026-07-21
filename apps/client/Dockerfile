FROM node:26.5-alpine AS base
RUN corepack enable

FROM base as prepare
RUN pnpm add turbo
COPY . .
RUN pnpm dlx turbo prune api --docker

FROM base as builder
COPY --from=prepare /app/out/json/ .
RUN pnpm install --frozen-lockfile
COPY --from=prepare /app/out/full/ .
RUN pnpm dlx turbo build

FROM node:26.5-alpine AS runner
WORKDIR /app
COPY --from=builder /app/dist .
EXPOSE 8080
CMD ["node", "dist/index.js"]
