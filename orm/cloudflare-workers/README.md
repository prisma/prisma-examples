# Cloudflare Workers Example

This example shows how to implement a simple API using [Cloudflare Workers](https://workers.cloudflare.com) and [Prisma ORM](https://www.prisma.io/docs). The example creates a serverless worker that interacts with a PostgreSQL database to create and count users.

## Getting started

### 1. Download the example and navigate to the project directory

Download this example:

```
npx try-prisma@latest --template orm/cloudflare-workers
```

Then navigate to the project directory

```
cd cloudflare-workers
```

<details><summary><strong>Alternative:</strong> Clone the entire repo</summary>

Clone this repository:

```
git clone git@github.com:prisma/prisma-examples.git --depth=1
```

Install npm dependencies:

```
cd prisma-examples/orm/cloudflare-workers
npm install
```

</details>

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


### 3. Generate Prisma Client and create the tables

Run the following command to generate the Prisma Client. This is what you will be using to interact with your database.

```
npm run generate
```

Then create the tables in your database:

```
npx prisma migrate dev --name init
```

### 4. Start the Cloudflare Worker

```
npm run dev
```

The server is now running at http://localhost:8788

### 5. Test the API

The API supports full CRUD operations. Here are some example `curl` commands:

**Create a user:**
```bash
curl -X POST http://localhost:8788/users \
  -H "Content-Type: application/json" \
  -d '{"email":"john@example.com","name":"John Doe"}'
```

**Get all users:**
```bash
curl http://localhost:8788/users
```

**Get a specific user:**
```bash
curl http://localhost:8788/users/1
```

**Update a user:**
```bash
curl -X PUT http://localhost:8788/users/1 \
  -H "Content-Type: application/json" \
  -d '{"name":"John Updated"}'
```

**Delete a user:**
```bash
curl -X DELETE http://localhost:8788/users/1
```

## Next steps

- Check out the [Prisma docs](https://www.prisma.io/docs)
- Share your feedback on the [Prisma Discord](https://pris.ly/discord/)
- Create issues and ask questions on [GitHub](https://github.com/prisma/orm/)
