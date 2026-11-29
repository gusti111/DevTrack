# CatalogOps Roadmap

## Current foundation

- [x] Responsive dashboard shell
- [x] Local demo product catalog
- [x] Search and category filtering
- [x] Add-product interaction with duplicate-SKU validation
- [x] Inventory summary and movement visualization
- [ ] Supabase authentication
- [ ] PostgreSQL-backed product CRUD
- [ ] Role-based access control and RLS
- [ ] Transaction-safe stock movements
- [ ] Audit log and reporting
- [ ] Automated tests and production deployment

## Product principles

1. Treat dashboard numbers as demo data until connected to the database.
2. Do not expose Supabase service-role credentials in browser code.
3. Enforce authorization in PostgreSQL, not only in React.
4. Record inventory movements atomically with stock changes.
5. Keep migrations and documentation in version control.
6. Mark features complete only after verification.

## Planned roles

- Admin: manage catalog, users, settings, and stock adjustments.
- Operator: record stock-in and stock-out operations.
- Viewer: read-only access to workspace data.

## Next engineering milestone

Implement database migrations, Supabase client configuration, and authentication. Follow with RLS policies and database-backed product queries before labeling this application production-ready.
