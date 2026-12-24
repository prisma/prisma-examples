# Better-Auth + Prisma example

This example shows how to implement **authentication** using [Better-Auth](https://better-auth.com/), [Next.js](https://nextjs.org/) and [Prisma](https://www.prisma.io).

## Getting started

### 1. Download example and navigate into the project directory

Download this example:

```
npx try-prisma@latest --template orm/betterauth-nextjs
```

Then, navigate into the project directory:

```
cd betterauth-nextjs
```

<details><summary><strong>Alternative:</strong> Clone the entire repo</summary>

Clone this repository:

```
git clone git@github.com:prisma/prisma-examples.git --depth=1
```

Install npm dependencies:

```
cd prisma-examples/orm/betterauth-nextjs
npm install
```

</details>

Rename the `.env.example` file to `.env`

### 2. Create a Prisma Postgres database

Create a temporary [Prisma Postgres](https://www.prisma.io/docs/postgres) database. You don't need an account.

If you already have an `.env` file, save a copy first. This command replaces `DATABASE_URL`, `DATABASE_URL_POOLED`, `CLAIM_URL` and `DATABASE_EXPIRES_AT` in it:

```
npx create-db@latest --env .env
```

The command writes the connection string to `.env` as `DATABASE_URL`, and the claim link as `CLAIM_URL`. If your shell also sets `DATABASE_URL`, unset it, because it takes priority over `.env`.

The database is deleted after 72 hours unless you claim it. To keep it, open the claim link that the command prints and sign in with a free Prisma account.

<details><summary><strong>Alternative:</strong> Use your Prisma account or your own PostgreSQL database</summary>

With a Prisma account, create a database in the [Prisma Console](https://console.prisma.io). Copy the direct connection string, which starts with `postgres://` or `postgresql://`, or take the one of your own PostgreSQL database. Use an empty database, because the commands below can delete existing data. The database user needs permission to create databases, because `prisma migrate dev` creates a temporary shadow database. Then add the connection string to `.env`. Keep the `sslmode` that your provider gives, or add `?sslmode=require` for a remote database without one:

```bash
# .env
DATABASE_URL="postgresql://USER:PASSWORD@HOST:PORT/DATABASE"
```

</details>

### 3. Generate and migrate Prisma client

1. Run the following command to generate the Prisma Client. This is what you will be using to interact with your database.

```
npx prisma generate
```

2. Migrate the DB

```
npx prisma migrate dev --name init
```

### 4. Set up Better-Auth

1. Generate a Better-Auth secret

```
npx @better-auth/cli@latest secret
```

2. Add the secret to the `.env`.

3. (Optional) If running on a port other than 3000, add that url to the `trustedOrigins` field in `auth-client.ts`

```diff
export const auth = betterAuth({
  database: prismaAdapter(prisma, {
    provider: 'postgres',
  }),
  emailAndPassword: {
    enabled: true,
  },
+ trustedOrigins: ['http://localhost:3001'],
})
```

### 5. Start the development server

```
npm run dev
```

The server is now running at http://localhost:3000

## Switch to another database

If you want to try this example with another database rather than Prisma Postgres, refer to the [Databases](https://www.prisma.io/docs/orm/overview/databases) section in our documentation.

## Next steps

- Check out the [Prisma docs](https://www.prisma.io/docs)
- [Join our community on Discord](https://pris.ly/discord?utm_source=github&utm_medium=prisma_examples&utm_content=next_steps_section) to share feedback and interact with other users.
- [Subscribe to our YouTube channel](https://pris.ly/youtube?utm_source=github&utm_medium=prisma_examples&utm_content=next_steps_section) for live demos and video tutorials.
- [Follow us on X](https://pris.ly/x?utm_source=github&utm_medium=prisma_examples&utm_content=next_steps_section) for the latest updates.
- Report issues or ask [questions on GitHub](https://pris.ly/github?utm_source=github&utm_medium=prisma_examples&utm_content=next_steps_section).
