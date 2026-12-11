# Prisma Compute TanStack Start example

This is a TanStack Start app that uses Prisma 8 with PostgreSQL. Prisma Composer
provisions its database and service, applies its schema, and deploys it to
Prisma Compute.

The app uses the Nitro Vite plugin so `vite build` emits the `.output/server`
shape supported by Prisma Compute.

## Run locally

```bash
bun install
cp .env.example .env

# Authenticate once, then create a Prisma Postgres database.
bun run compute:login
bun run compute:database:create

# Copy the printed DATABASE_URL into .env.

bun run contract:emit
bun run db:init
bun run db:seed
bun run dev
```

Open [http://localhost:3000](http://localhost:3000). The JSON endpoint is
available at [http://localhost:3000/api/users](http://localhost:3000/api/users).

## Deploy to Prisma Compute

Import this repository in the [Prisma Console](https://console.prisma.io)
and choose Prisma Builds. Every push then deploys: the default branch to
production, every other branch to a preview named after it. Composer provisions
Prisma Postgres, applies the Prisma 8 contract, and deploys the TanStack Start service.

The first deploy creates the database in `us-east-1`. To use another region,
change `prismaCloud({ region })` in `prisma.config.ts` before the first deploy.

When you change `src/prisma/contract.prisma`, emit the updated contract and
author a migration before pushing. A production deploy migrates to the
`production` ref (`migrations/app/refs/production.json`), so point it at the
new migration; previews migrate to the emitted contract:

```bash
bun run contract:emit
bun run migration:plan --name describe-the-change
bun run prisma migration ref set production <migration-directory>
bun run db:update
```

After the first deploy, open the running service with:

```bash
bun run compute:open
```

Each push shows as a build in the Prisma Console; `bunx prisma build list`
lists them with their state. To read the logs of the running service, run:

```bash
bunx prisma service logs
```
