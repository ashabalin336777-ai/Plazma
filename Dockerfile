# syntax=docker/dockerfile:1
# Plazma — кабинет покупателя. Timeweb Cloud Apps собирает образ из Dockerfile в корне репозитория.

# ---------- 1. build ----------
FROM node:22-alpine AS build
WORKDIR /app
COPY package.json package-lock.json* ./
RUN if [ -f package-lock.json ]; then npm ci; else npm install; fi
COPY . .
RUN npm run build

# ---------- 2. serve ----------
FROM nginx:1.27-alpine
# Порт: по умолчанию 80; если платформа передаёт PORT — nginx подхватит его
# (официальный образ nginx прогоняет *.template через envsubst при старте).
ENV PORT=80
RUN rm -f /etc/nginx/conf.d/default.conf
COPY nginx.conf /etc/nginx/templates/default.conf.template
COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80
HEALTHCHECK --interval=30s --timeout=3s --start-period=10s --retries=3 \
  CMD wget -qO- "http://127.0.0.1:${PORT}/healthz" >/dev/null 2>&1 || exit 1
# CMD наследуется от nginx-образа: nginx -g 'daemon off;'
