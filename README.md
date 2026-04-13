# SkillSwap Monorepo

A Turborepo-based workspace for SkillSwap applications and reusable shared packages.

## Monorepo Goals

- Keep feature code in reusable packages under `packages/`.
- Keep app-specific pages and routing in `apps/`.
- Share TypeScript, linting, and UI conventions through internal packages.
- Make each reusable package importable through stable package names (`@repo/*`).

## Workspace Structure

- `apps/web`: main Next.js app.
- `apps/docs`: docs/reference Next.js app.
- `packages/auth-feature`: reusable auth UI package.
- `packages/ui`: reusable UI primitives.
- `packages/typescript-config`: shared tsconfig presets.
- `packages/eslint-config`: shared lint configuration.
- `packages/*-feature`: domain packages for business logic and UI.

## Reusable Package Contract

Every reusable package should include:

1. `package.json` with a unique `@repo/*` name and `exports` map.
2. Root `index.ts` for stable public API.
3. Local `tsconfig.json` extending `@repo/typescript-config`.
4. Only public exports from package entrypoints (no deep relative imports from apps).
5. Clear README with API and usage examples.

Example `exports` shape:

```json
{
  "name": "@repo/example-feature",
  "exports": {
    ".": "./index.ts",
    "./widget": "./Widget/index.ts"
  }
}
```

## How To Add A New Reusable Feature Package

1. Create folder: `packages/<feature-name>/`.
2. Add `package.json` with name `@repo/<feature-name>`.
3. Add `tsconfig.json` extending `@repo/typescript-config/react-library.json`.
4. Add `index.ts` and explicit subpath entry files.
5. Add component/business code.
6. Add package README.
7. Add dependency in app: `"@repo/<feature-name>": "*"`.

## Current Reusable Auth Package

`packages/auth-feature` exposes:

- `@repo/auth-feature`
- `@repo/auth-feature/login-form`
- `@repo/auth-feature/register-form`

It provides typed, client-safe React forms with configurable props and optional submit handlers.

## Commands

From repo root:

- `npm run dev`: run all dev tasks.
- `npm run build`: build all apps/packages through Turbo.
- `npm run lint`: run lint tasks.
- `npm run check-types`: run type checks in all workspaces.

Target a specific workspace:

```sh
turbo run check-types --filter=@repo/auth-feature
turbo run dev --filter=web
```

## Reuse Rules

- Import from package names (`@repo/auth-feature`), not file paths across workspaces.
- Export only stable APIs from package entrypoints.
- Keep internal implementation details private to each package.
- Favor typed props and callbacks to keep packages adaptable across apps.
