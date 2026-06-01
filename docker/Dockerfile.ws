FROM oven/bun:1

WORKDIR /app

COPY package* ./

RUN bun install

COPY . .

RUN bun run generate:db

EXPOSE 8080

CMD bun start:ws