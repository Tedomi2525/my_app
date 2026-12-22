This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses `next/font` to automatically optimize and load Geist, a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

## Deploy on Vercel

The easiest way to deploy your app is to use the [Vercel Platform](https://vercel.com/new).

## Employee database

Requires Docker Desktop and Node.js 22 or newer. Start the PostgreSQL 16 container and apply the schema and sample data:

```sh
pnpm db:up
pnpm db:migrate
pnpm db:seed
pnpm graphql
```

PostgreSQL is available to DataGrip at `localhost:5432` (database `employee_db`, user `employee_app`, password `employee_dev_password`). PostGraphile v5 serves GraphiQL at `http://localhost:5678/graphiql`.

The schema has `employees`, `departments`, and `employee_departments`; employees can belong to multiple departments. To undo the migration, run `pnpm db:rollback`. To remove demo data, run `pnpm db:seed:undo`. `pnpm db:down` stops the container and retains its volume. `docker compose down -v` removes the volume and its data.

The Sequelize CLI uses `DATABASE_URL` from the process environment when set; otherwise it uses the development connection in `config/database.cjs`.
