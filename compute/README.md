# Prisma Compute examples

These examples show Prisma 8 apps deployed to Prisma Compute with Prisma
Composer.

| Example | Description |
| --- | --- |
| [`hono`](./hono) | Hono API on Node.js. |
| [`nextjs`](./nextjs) | Next.js App Router app using standalone output for Prisma Compute. |
| [`tanstack-start`](./tanstack-start) | TanStack Start app using the Nitro Vite plugin output supported by Prisma Compute. |
| [`personal-site`](./personal-site) | Astro personal site with no database. |
| [`room-booking-prisma-template`](./room-booking-prisma-template) | Next.js room booking app: Resource Scheduler timeline, row locks and an exclusion constraint against double booking. |
| [`scalable-indexing-platform-template`](./scalable-indexing-platform-template) | Next.js resource directory (DevShelf): full-text search, filters, cursor pagination and batched bulk seeding. |
| [`revenue-metrics`](./revenue-metrics) | Next.js revenue dashboard: MRR, active subscriptions and revenue from Stripe tables, each metric one typed SQL query. |

Each example includes a Composer module, and deploys on every push once its
repository is imported in the Prisma Console with Prisma Builds. The database-backed examples also include a Prisma 8 contract,
generated typed client metadata, and seed data.
Deploy the companion Console change before publishing these templates so the
one-click flow can validate and copy their Composer files.

The templates pin the released toolchain as exact versions. The consolidated
`prisma` CLI, a Prisma 8 release candidate published on the `latest` npm tag,
runs every ORM and cloud script. Each template carries `prisma` as a
devDependency, and Prisma Builds deploys with that installed version, so deploys run the exact version each app depends on. These pins can
move to stable releases once Prisma 8 reaches general availability.
