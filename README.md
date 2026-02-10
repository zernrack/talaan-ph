# Talaan PH Monorepo

Monorepo for the Talaan PH platform, built with `pnpm` workspaces and Turborepo.

## Tech Stack

- `pnpm` workspaces
- `turbo` for task orchestration
- `apps/web`: Next.js 16 + React 19
- `apps/api`: NestJS 11
- `packages/ui`: shared UI components
- `packages/eslint-config`: shared ESLint config
- `packages/typescript-config`: shared TypeScript config

## Workspace Structure

```txt
.
├── apps/
│   ├── api/    # NestJS backend
│   └── web/    # Next.js frontend
└── packages/
    ├── ui/
    ├── eslint-config/
    └── typescript-config/
```

## Prerequisites

- Node.js `>=20`
- `pnpm` `10.4.1` (or compatible with the lockfile)

## Getting Started

Install dependencies from the repo root:

```bash
pnpm install
```

Run all apps in development mode:

```bash
pnpm dev
```

By default:

- Web app: `http://localhost:3000`
- API: `http://localhost:3001`

## Common Commands (Root)

```bash
pnpm dev       # Run dev tasks via Turbo
pnpm build     # Build all workspaces
pnpm lint      # Lint all workspaces
pnpm format    # Format ts/tsx/md files with Prettier
```

## App-Specific Commands

Run commands for one workspace using filters:

```bash
# Web app
pnpm --filter web dev
pnpm --filter web build
pnpm --filter web lint

# API app
pnpm --filter api dev
pnpm --filter api build
pnpm --filter api test
pnpm --filter api test:e2e
```

Nest CLI is also available from root:

```bash
pnpm nest:api -- generate module example
```

## Notes

- Husky is configured via the root `prepare` script.
- Turborepo pipeline is configured in `turbo.json`.
- This repository uses shared internal packages under `@workspace/*`.
