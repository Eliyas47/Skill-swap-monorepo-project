# SkillSwap Monorepo

Production-style Turborepo workspace for SkillSwap apps, shell modules, and reusable internal packages.

## Tech Stack

- Workspaces: `npm` + `turbo`
- Frontend: `Next.js` + `React`
- Type safety: shared TypeScript configs via `@repo/typescript-config`
- Linting: shared ESLint presets via `@repo/eslint-config`

## Workspace Layout

### Apps (`apps/*`)

- `apps/web`: main product app (Next.js)
- `apps/docs`: docs/reference app (Next.js)
- `apps/platform-shell`: shell composition module (`@repo/platform-shell`)
- `apps/system-feature-1`: auth-oriented system feature (`@repo/system-feature-1`)
- `apps/system-feature-2`: dashboard-oriented system feature (`@repo/system-feature-2`)

### Packages (`packages/*`)

- `packages/auth-feature`: reusable authentication UI (`@repo/auth-feature`)
- `packages/ui-components`: reusable UI primitives (`@repo/ui-components`)
- `packages/eslint-config`: shared lint presets
- `packages/typescript-config`: shared TypeScript presets

## Monorepo Conventions

- Use scoped internal names for all cross-workspace imports: `@repo/*`.
- Expose stable public APIs through `exports` maps in `package.json`.
- Keep each workspace independently type-checkable with local `check-types` scripts.
- Avoid deep imports across workspaces. Import only from package entrypoints.

Example package contract:

```json
{
  "name": "@repo/example-feature",
  "private": true,
  "exports": {
    ".": "./index.ts",
    "./widget": "./Widget/index.ts"
  },
  "scripts": {
    "check-types": "tsc --noEmit"
  }
}
```

## Root Commands

- `npm run dev`: run all dev tasks across workspaces
- `npm run dev:web`: run only `web` dev task
- `npm run dev:docs`: run only `docs` dev task
- `npm run build`: build all buildable workspaces
- `npm run lint`: run lint tasks
- `npm run lint:fix`: run lint with auto-fix where supported
- `npm run check-types`: run TypeScript checks across workspaces
- `npm run format`: format source files with Prettier
- `npm run format:check`: verify formatting without writing changes

## Targeted Turbo Examples

```sh
turbo run check-types --filter=@repo/auth-feature
turbo run check-types --filter=@repo/platform-shell
turbo run dev --filter=web
```
