# diet_app_2026

## Tech stack
- Frontend: React + TypeScript (Vite)
- Backend: NestJS + GraphQL + Pothos
- Architecture: DDD + Hexagonal Architecture

## Directory structure
```text
frontend/src
  app/              # App root, providers, router composition
  pages/            # Route-level pages
  features/         # User actions (meal log, auth, etc.)
  entities/         # Core business entities used by features
  shared/           # Shared UI, API client, helpers, config

backend/src
  domain/           # Domain objects
  application/      # Use cases and ports
  infrastructure/   # Adapter implementations for ports
  presentation/     # GraphQL schema, resolvers, API layer
```

## Run
```bash
# frontend
cd frontend
npm run dev

# backend
cd backend
npm run start:dev
```
