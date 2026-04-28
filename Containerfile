FROM docker.io/oven/bun:1 AS builder
WORKDIR /app

COPY package.json bun.lock* ./
RUN bun install --frozen-lockfile

COPY . .
ENV NODE_ENV=production
RUN bun run build

FROM docker.io/oven/bun:1 AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV PORT=3000

COPY --from=builder /app/.output ./.output

RUN mkdir -p /app/data && chown -R bun:bun /app/data

USER bun
EXPOSE 3000

CMD ["bun", ".output/server/index.mjs"]
