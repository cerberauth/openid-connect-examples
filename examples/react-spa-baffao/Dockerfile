FROM node:26 AS builder

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

# Baffao serves the built SPA and is its OAuth client, on a single origin.
FROM ghcr.io/cerberauth/baffao:0.1.0

COPY --from=builder /app/dist /srv/app
COPY baffao.json /etc/baffao/config.json
