#!/bin/sh
set -e

echo "[start] Running database migrations..."
node /app/.output/server/migrate.mjs

echo "[start] Starting server..."
exec node /app/.output/server/index.mjs
