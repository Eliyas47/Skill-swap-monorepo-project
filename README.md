# SkillSwap Frontend Monorepo

## Overview

This project implements a Component-Based Software Development (CBSD) frontend architecture using a Turborepo monorepo structure.

The system is designed using layered architecture principles to ensure scalability, maintainability, and reusability of components across multiple application modules.

---

## Architecture Layers

### 1. Shared Component Layer

- Located in `packages/ui-components`
- Contains reusable UI elements:
  - Button
  - Input
  - Card
  - Navbar
  - Layout

---

### 2. Feature Layer

- Located in `packages/auth-feature`
- Contains reusable feature components:
  - LoginForm
  - RegisterForm

---

### 3. System Layer

- Located in `apps/`
- Includes:
  - system-feature-1 (Authentication module)
  - system-feature-2 (Dashboard module)

---

### 4. Platform Layer

- Located in `apps/platform-shell`
- Integrates all system-level applications into one unified interface

---

## Documentation

- Located in `docs/`
- Main architecture document: [ARCHITECTURE.md](ARCHITECTURE.md)
- Provides structured explanation of all architectural layers

---

## Key Concepts Applied

- Component Reusability
- Layered Architecture
- Monorepo Structure (Turborepo)
- Separation of Concerns
- Scalable Frontend Design

---

## Usage — Importing components

Where packages are exposed at the workspace/package name level, prefer importing from the package name entrypoint. For example, if your workspace package names are `auth-feature` and `ui-components`, use:

```ts
import { LoginForm } from "auth-feature";
import { Button } from "ui-components";

// Example usage in a React component
export default function SignInPage() {
	return (
		<div>
			<LoginForm />
			<Button onClick={() => console.log('clicked')}>Continue</Button>
		</div>
	);
}
```

Note: these import paths assume your monorepo exposes package entrypoints with the names `auth-feature` and `ui-components` (via each package's `package.json` `name` field and workspace resolution). If your repo uses scoped names (e.g. `@repo/auth-feature`) prefer those scoped names instead.

---

## Conclusion

This project demonstrates a complete CBSD frontend architecture with clear separation between shared components, feature modules, system-level applications, and platform-level orchestration.

---

## Stack

- Workspace management: npm workspaces + Turborepo
- UI layer: Next.js + React
- Shared types: `packages/typescript-config`
- Shared linting: `packages/eslint-config`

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
