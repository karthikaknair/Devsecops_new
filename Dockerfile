# Build stage (install only prod deps)
FROM node:20-alpine AS build
WORKDIR /app
COPY package.json package-lock.json* ./
RUN npm ci --omit=dev

# Runtime stage (smaller image)
FROM node:20-alpine
USER node
WORKDIR /app
COPY --from=build /app/node_modules ./node_modules
COPY --chown=node:node server.js ./
ENV PORT=3000
EXPOSE 3000
HEALTHCHECK CMD wget -qO- http://localhost:3000/ >/dev/null || exit 1
CMD ["node", "server.js"]
