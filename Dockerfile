ARG NODE_VERSION=24.16.0-alpine3.23

FROM node:${NODE_VERSION} AS development
WORKDIR /app

RUN chown node:node /app
USER node

COPY --chown=node:node package.json package-lock.json ./
RUN --mount=type=cache,target=/home/node/.npm,uid=1000,gid=1000 npm ci

COPY --chown=node:node prisma.config.ts ./
COPY --chown=node:node prisma/schema.prisma ./prisma/
RUN npx prisma generate

COPY --chown=node:node . .

EXPOSE 3000

CMD ["npm", "run", "dev"]
