FROM docker.io/oven/bun:1 AS builder
WORKDIR /app

COPY package.json bun.lock ./
RUN bun install --frozen-lockfile

COPY . .
ENV NODE_ENV=production
RUN bun run build

FROM docker.io/node:22-slim AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV PORT=3000

COPY --from=builder /app/.output ./.output
COPY --from=builder /app/scripts/migrate.mjs ./.output/server/migrate.mjs
COPY --from=builder /app/scripts/start.sh ./scripts/start.sh
RUN cd /app/.output/server && npm install --omit=dev

RUN mkdir -p /app/data && chmod +x /app/scripts/start.sh
EXPOSE 3000

CMD ["sh", "/app/scripts/start.sh"]
