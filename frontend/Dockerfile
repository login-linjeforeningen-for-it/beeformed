# Builder
FROM oven/bun:1.4.5-alpine AS builder
WORKDIR /app

ARG NEXT_PUBLIC_API_URL
ENV NEXT_PUBLIC_API_URL=${NEXT_PUBLIC_API_URL}

COPY package.json bun.lock bunfig.toml ./
RUN bun install --frozen-lockfile

COPY . .
RUN bun run lint
RUN bun run build

# Runtime
FROM oven/bun:1.4.5-alpine
WORKDIR /app

RUN apk upgrade --no-cache && addgroup -S app && adduser -S app -G app

COPY --from=builder --chown=app:app /app/.next/standalone ./
COPY --from=builder --chown=app:app /app/.next/static ./.next/static
COPY --from=builder --chown=app:app /app/public ./public

RUN chown app:app /app
USER app

ENV HOSTNAME=0.0.0.0
EXPOSE 3000

CMD ["bun", "server.js"]