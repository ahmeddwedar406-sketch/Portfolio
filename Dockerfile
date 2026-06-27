FROM node:20-alpine AS base
RUN apk add --no-cache libc6-compat
WORKDIR /app

COPY package.json package-lock.json ./
RUN npm install

# --- Development Stage ---
FROM base AS development
COPY . .
ENV NODE_ENV=development
EXPOSE 3000
CMD ["npx", "next", "dev"]

# --- Production Builder Stage ---
FROM base AS builder
COPY . .
ENV NEXT_TELEMETRY_DISABLED=1
RUN npx next build

# --- Production Runner Stage ---
FROM node:20-alpine AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV PORT=3000
ENV HOSTNAME="0.0.0.0"

COPY --from=builder /app/public ./public
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package.json ./package.json

EXPOSE 3000
CMD ["npx", "next", "start"]