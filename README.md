# SkillSwap Monorepo

Professional Turborepo workspace for the SkillSwap product suite.

## Overview

This repository is organized as a reusable frontend monorepo with clear separation between application entry points and shared packages. The structure supports scalable development, consistent dependency management, and controlled reuse across the platform.

## Stack

- Workspace management: npm workspaces + Turborepo
- UI layer: Next.js + React
- Shared types: `@repo/typescript-config`
- Shared linting: `@repo/eslint-config`

## Workspace Layout

### Applications

- `apps/web`: primary product application
- `apps/docs`: documentation and reference application
- `apps/platform-shell`: platform composition layer
- `apps/system-feature-1`: authentication-oriented system module
- `apps/system-feature-2`: dashboard-oriented system module

### Packages

- `packages/auth-feature`: reusable authentication feature package
- `packages/ui-components`: reusable UI component library
- `packages/eslint-config`: shared ESLint presets
- `packages/typescript-config`: shared TypeScript presets

## Monorepo Standards

- Use `@repo/*` for internal package imports.
- Expose public entry points through `package.json` exports.
- Keep modules independently type-checkable with local `check-types` scripts.
- Prefer entry-point imports over deep cross-workspace paths.
- Keep boilerplate and generated artifacts out of versioned source folders.

## Root Commands

- `npm run dev`: run all development tasks
- `npm run dev:web`: run the web app only
- `npm run dev:docs`: run the docs app only
- `npm run build`: build all buildable workspaces
- `npm run lint`: run lint across workspaces
- `npm run lint:fix`: run lint with auto-fix where supported
- `npm run check-types`: run TypeScript checks across workspaces
- `npm run format`: format source files with Prettier
- `npm run format:check`: verify formatting without writing changes

## Examples

```sh
turbo run check-types --filter=@repo/auth-feature
turbo run check-types --filter=@repo/platform-shell
turbo run dev --filter=web
```
