FROM oven/bun:1

WORKDIR /app

COPY ./packages ./packages
COPY ./apps/websocket ./apps/websocket

COPY ./package.json .
COPY ./turbo.json .

RUN bun install

RUN bun run generate:db

EXPOSE 8081

CMD bun start:ws