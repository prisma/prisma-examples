# REST API Example with Hono & Prisma

This example shows how to implement a **REST API with TypeScript** using [Hono](https://hono.dev/) and [Prisma Client](https://www.prisma.io/docs/concepts/components/prisma-client). It connects to a Postgres database via the [`@prisma/adapter-pg`](https://www.prisma.io/docs/orm/overview/databases/postgresql/pg-driver-adapter) driver adapter and a normal `postgresql://` connection string (no Accelerate/Data Proxy required).

## Project structure

- `src/index.ts` – defines the Hono server and the REST routes (`/signup`, `/post`, `/feed`, …).
- `src/lib/prisma.ts` – lightweight middleware that creates a Prisma Client using `@prisma/adapter-pg` and exposes it via Hono’s context.
- `prisma/schema.prisma` – Prisma schema with the `User` and `Post` models that back the API.
- `prisma/seed.ts` – seeds the database with sample users and posts.

## Getting started

### 1. Download the example and install dependencies

```bash
npx try-prisma@latest --template orm/hono --name hono
cd hono
bun install
```

> Alternatively clone this repo and run `bun install` inside `prisma-examples/orm/hono`.

### 2. Create a database

Create a temporary [Prisma Postgres](https://www.prisma.io/docs/postgres) database. You don't need an account.

If you already have an `.env` file, save a copy first. This command replaces `DATABASE_URL`, `DATABASE_URL_POOLED`, `CLAIM_URL` and `DATABASE_EXPIRES_AT` in it:

```bash
npx create-db@latest --env .env
```

The command writes the connection string to `.env` as `DATABASE_URL`, and the claim link as `CLAIM_URL`. If your shell also sets `DATABASE_URL`, unset it, because it takes priority over `.env`.

The database is deleted after 72 hours unless you claim it. To keep it, open the claim link that the command prints and sign in with a free Prisma account.

<details><summary><strong>Alternative:</strong> Use your Prisma account or your own PostgreSQL database</summary>

With a Prisma account, create a database in the [Prisma Console](https://console.prisma.io). Copy the direct connection string, which starts with `postgres://` or `postgresql://`, or take the one of your own PostgreSQL database. Use an empty database, because the commands below can delete existing data. The database user needs permission to create databases, because `prisma migrate dev` creates a temporary shadow database. Then add the connection string to `.env`. Keep the `sslmode` that your provider gives, or add `?sslmode=require` for a remote database without one:

```bash
# .env
DATABASE_URL="postgresql://USER:PASSWORD@HOST:PORT/DATABASE?sslmode=require"
```

</details>

### 3. Migrate & seed the database

```bash
bunx prisma generate
bunx prisma migrate dev --name init
bunx prisma db seed
```

This creates the tables defined in [`prisma/schema.prisma`](./prisma/schema.prisma) and runs [`prisma/seed.ts`](./prisma/seed.ts) to insert demo data.

### 4. Start the REST API server

```bash
bun run dev
```

The server listens on `http://localhost:3000`. Example requests:

- `POST /signup` – create a user (and optional posts).
- `POST /post` – create a post for an existing user.
- `PUT /publish/:id` – toggle the `published` flag.
- `GET /users` – list all users with their posts.
- `GET /feed?searchString=hello&take=5` – filter/paginate published posts.

Each route pulls the Prisma Client from the Hono context via `withPrisma`, so a single client instance is reused per request.

## Switch to another database

If you want to try this example with another database, refer to the [Databases](https://www.prisma.io/docs/orm/overview/databases) section in the Prisma docs.

## Next steps

- Check out the [Prisma docs](https://www.prisma.io/docs)
- Share feedback on the [Prisma Discord](https://pris.ly/discord/)
- Create issues or ask questions on [GitHub](https://github.com/prisma/orm/)
