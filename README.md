# CatalogOps

A product catalog and inventory operations platform built with React, TypeScript, Vite, and Supabase.

CatalogOps is an original implementation inspired by common product-explorer and admin-dashboard engineering patterns. It is not a copy or fork of another repository.

## Project status

**Prototype foundation published.** The repository currently contains a responsive React dashboard using local in-memory sample data, product search/filtering, and an add-product interaction. Supabase schema groundwork is included, but authentication, database-backed CRUD, stock transactions, and role enforcement are not implemented yet. Do not use this prototype for real inventory operations.

## Planned stack

- React + TypeScript + Vite
- Tailwind CSS
- Supabase Auth and PostgreSQL
- TanStack Query
- React Hook Form + Zod
- Recharts
- Vitest, React Testing Library, and Playwright

## Initial scope

- Dashboard shell with responsive navigation
- Product catalog interface with search and category filters
- Typed product data model and local demo dataset
- Supabase integration boundary using environment variables
- Database migrations for profiles, categories, products, stock movements, and activity logs
- Automated quality checks

## Development

Requirements: Node.js 20+ and npm.

```bash
npm install
npm run dev
```

Create `.env.local` from `.env.example` before enabling Supabase-backed features.

## Environment

```env
VITE_SUPABASE_URL=
VITE_SUPABASE_ANON_KEY=
```

Only a Supabase publishable/anon key belongs in browser environment variables. Never expose a service-role or secret key in frontend code.

## License

The original source code in this repository is provided under the MIT License. See [LICENSE](LICENSE).
