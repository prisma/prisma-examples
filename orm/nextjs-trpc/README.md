# Next.js + tRPC + Prisma Todo App

A simple, clean todo application showcasing the integration of Next.js App Router, tRPC, and Prisma.

## Tech Stack

- **Next.js 15** - React framework with App Router
- **tRPC 11** - End-to-end typesafe APIs
- **Prisma** - Database ORM
- **React Query** - Data fetching and caching
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling

## Project Structure

```
src/
├── app/
│   ├── api/trpc/[trpc]/route.ts  # tRPC API handler
│   ├── layout.tsx                 # Root layout
│   ├── page.tsx                   # Home page
│   └── todos/page.tsx             # Todo list page
├── components/
│   └── providers.tsx              # React Query & tRPC providers
├── lib/
│   ├── db/
│   │   └── index.ts              # Prisma client
│   └── trpc/
│       ├── context.ts            # tRPC context
│       ├── index.ts              # tRPC initialization
│       └── routers/
│           ├── index.ts          # Main router
│           └── todo.ts           # Todo routes
└── utils/
    └── trpc.ts                   # tRPC React client

prisma/
├── schema.prisma                 # Prisma schema
└── generated/                    # Generated Prisma client
```

## Getting Started

### 1. Install Dependencies

```bash
bun install
```

### 2. Set Up Database

Create a temporary [Prisma Postgres](https://www.prisma.io/docs/postgres) database. You don't need an account.

If you already have an `.env` file, save a copy first. This command replaces `DATABASE_URL`, `DATABASE_URL_POOLED`, `CLAIM_URL` and `DATABASE_EXPIRES_AT` in it:

```terminal
npx create-db@latest --env .env
```

The command writes the connection string to `.env` as `DATABASE_URL`, and the claim link as `CLAIM_URL`. If your shell also sets `DATABASE_URL`, unset it, because it takes priority over `.env`.

The database is deleted after 72 hours unless you claim it. To keep it, open the claim link that the command prints and sign in with a free Prisma account.

<details><summary><strong>Alternative:</strong> Use your Prisma account or your own PostgreSQL database</summary>

With a Prisma account, create a database in the [Prisma Console](https://console.prisma.io). Copy the direct connection string, which starts with `postgres://` or `postgresql://`, or take the one of your own PostgreSQL database. Use an empty database, because the commands below can delete existing data. Then add the connection string to `.env`. Keep the `sslmode` that your provider gives, or add `?sslmode=require` for a remote database without one:

```bash
# .env
DATABASE_URL="postgresql://USER:PASSWORD@HOST:PORT/DATABASE"
```

</details>

### 3. Initialize Database

```bash
# Generate Prisma client
bun run db:generate

# Push schema to database
bun run db:push
```

### 4. Run Development Server

```bash
bun run dev
```

Open [http://localhost:3001](http://localhost:3001) in your browser.

## Available Scripts

- `bun run dev` - Start development server
- `bun run build` - Build for production
- `bun run start` - Start production server
- `bun run db:generate` - Generate Prisma client
- `bun run db:push` - Push schema changes to database
- `bun run db:studio` - Open Prisma Studio
- `bun run db:migrate` - Create database migration

## How It Works

### tRPC Setup

The tRPC setup follows the official Next.js App Router pattern:

1. **Server-side** (`src/lib/trpc/`):
   - `index.ts` - Initializes tRPC with context
   - `routers/` - Defines API endpoints
   - `context.ts` - Creates request context

2. **Client-side** (`src/utils/trpc.ts`):
   - Creates tRPC React client using `@trpc/react-query`

3. **API Route** (`src/app/api/trpc/[trpc]/route.ts`):
   - Handles HTTP requests to tRPC endpoints

### Making Requests

```tsx
import { trpc } from '@/utils/trpc';

function TodoList() {
  // Query
  const todos = trpc.todo.getAll.useQuery();

  // Mutation
  const createTodo = trpc.todo.create.useMutation({
    onSuccess: () => {
      utils.todo.getAll.invalidate();
    },
  });

  return (
    <div>
      {todos.data?.map(todo => (
        <div key={todo.id}>{todo.text}</div>
      ))}
    </div>
  );
}
```

## Database Schema

The app uses a simple Todo model:

```prisma
model Todo {
  id        Int     @id @default(autoincrement())
  text      String
  completed Boolean @default(false)
}
```

## Learn More

- [tRPC Documentation](https://trpc.io)
- [Next.js Documentation](https://nextjs.org/docs)
- [Prisma Documentation](https://www.prisma.io/docs)
- [React Query Documentation](https://tanstack.com/query)
