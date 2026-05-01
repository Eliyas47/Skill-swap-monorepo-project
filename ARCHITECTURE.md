# SkillSwap Monorepo Architecture

## 1. Overview

SkillSwap is a frontend monorepo built with npm workspaces and Turborepo. It follows a layered, component-based architecture so that shared UI primitives, feature logic, system modules, and app shells can evolve independently while still being composed into complete product experiences.

The repository is organized around one core rule:

- lower layers provide reusable building blocks
- higher layers compose those building blocks into product experiences
- dependencies flow downward only

This keeps the codebase maintainable, reusable, and easy to scale.

---

## 2. Folder and File Structure

```text
skillswap-monorepo/
├─ package.json
├─ README.md
├─ ARCHITECTURE.md
├─ turbo.json
├─ apps/
│  ├─ docs/
│  │  ├─ package.json
│  │  ├─ next.config.js
│  │  ├─ tsconfig.json
│  │  ├─ eslint.config.js
│  │  ├─ next-env.d.ts
│  │  ├─ app/
│  │  │  ├─ layout.tsx
│  │  │  ├─ page.tsx
│  │  │  ├─ page.module.css
│  │  │  ├─ globals.css
│  │  │  └─ fonts/
│  │  ├─ public/
│  │  └─ docs files:
│  │     ├─ auth-feature.md
│  │     ├─ platform-shell.md
│  │     ├─ system-features.md
│  │     └─ ui-components.md
│  ├─ web/
│  │  ├─ package.json
│  │  ├─ next.config.js
│  │  ├─ tsconfig.json
│  │  ├─ eslint.config.js
│  │  ├─ next-env.d.ts
│  │  ├─ app/
│  │  │  ├─ layout.tsx
│  │  │  ├─ page.tsx
│  │  │  ├─ page.module.css
│  │  │  ├─ globals.css
│  │  │  └─ fonts/
│  │  └─ public/
│  ├─ platform-shell/
│  │  ├─ package.json
│  │  ├─ tsconfig.json
│  │  └─ index.tsx
│  ├─ system-feature-1/
│  │  ├─ package.json
│  │  ├─ tsconfig.json
│  │  ├─ index.ts
│  │  ├─ index.tsx
│  │  └─ SystemFeatureOne.tsx
│  └─ system-feature-2/
│     ├─ package.json
│     ├─ tsconfig.json
│     ├─ index.ts
│     ├─ index.tsx
│     └─ SystemFeatureTwo.tsx
└─ packages/
    ├─ auth-feature/
    │  ├─ package.json
    │  ├─ README.md
    │  ├─ tsconfig.json
    │  ├─ index.ts
    │  ├─ LoginForm/
    │  │  ├─ index.ts
    │  │  └─ LoginForm.tsx
    │  └─ RegisterForm/
    │     ├─ index.ts
    │     └─ RegisterForm.tsx
    ├─ ui-components/
    │  ├─ package.json
    │  ├─ README.md
    │  ├─ tsconfig.json
    │  ├─ index.ts
    │  ├─ Button/
    │  │  ├─ index.ts
    │  │  └─ Button.tsx
    │  ├─ Card/
    │  │  ├─ index.ts
    │  │  └─ Card.tsx
    │  ├─ Input/
    │  │  ├─ index.ts
    │  │  └─ Input.tsx
    │  ├─ Layout/
    │  │  ├─ index.ts
    │  │  └─ Layout.tsx
    │  └─ Navbar/
    │     ├─ index.ts
    │     └─ Navbar.tsx
    ├─ eslint-config/
    │  ├─ package.json
    │  ├─ README.md
    │  ├─ base.js
    │  ├─ next.js
    │  └─ react-internal.js
    └─ typescript-config/
        ├─ package.json
        ├─ base.json
        ├─ nextjs.json
        └─ react-library.json
```

### Structure summary

- Root files control workspace-wide package management, builds, and documentation.
- `apps/` contains executable applications and composition layers.
- `packages/` contains reusable libraries and shared configuration.
- Each component folder exposes its implementation through a local `index.ts` entry file.

---

## 3. Technology Stack

- Package manager: npm workspaces
- Build orchestration: Turborepo
- UI framework: Next.js 16
- View library: React 19
- Language: TypeScript 5.9
- Linting: ESLint
- Formatting: Prettier

---

## 4. Architectural Layers

### Layer 1: Shared UI Components

Location: [packages/ui-components](packages/ui-components)

This is the lowest reusable presentation layer. It contains generic UI primitives that are shared by every app and feature.

Included components:

- `Button`
- `Input`
- `Card`
- `Navbar`
- `Layout`

Responsibility:

- provide consistent UI building blocks
- avoid duplication of common markup and interaction patterns
- keep styling and presentation concerns centralized

Dependency rule:

- may depend on React only
- must not depend on feature packages or app packages

---

### Layer 2: Feature Packages

Location: [packages/auth-feature](packages/auth-feature)

Feature packages combine shared UI primitives into domain-specific user flows.

Included components:

- `LoginForm`
- `RegisterForm`

Responsibility:

- encapsulate authentication UI and behavior
- keep form logic reusable across apps
- expose a small, typed public API

Dependency rule:

- may depend on shared UI components
- must not depend on app-level composition

Current behavior:

- forms are client-side components
- they maintain local state with React hooks
- they accept optional default values and submit handlers

---

### Layer 3: System Features

Locations:

- [apps/system-feature-1](apps/system-feature-1)
- [apps/system-feature-2](apps/system-feature-2)

System features assemble features and UI primitives into larger functional modules.

#### System Feature 1

Authentication-oriented system module.

Composition:

- `LoginForm`
- `RegisterForm`
- `Layout`
- `Navbar`

Purpose:

- represent the authentication system surface
- show how feature packages are composed into a complete domain area

#### System Feature 2

Dashboard-oriented system module.

Composition:

- `Navbar`
- `Layout`
- `Card`

Purpose:

- represent a post-authentication dashboard-style module
- show how shared primitives can be used to build a structured workspace view

Dependency rule:

- may depend on feature packages and UI components
- must not depend on platform shells

---

### Layer 4: Platform Shell

Location: [apps/platform-shell](apps/platform-shell)

The platform shell is the top-level composition layer. It orchestrates system features into one integrated experience.

Composition:

- `SystemFeatureOne`
- `SystemFeatureTwo`
- `Layout`
- `Navbar`

Purpose:

- provide the overall frontend shell
- unify multiple system modules under one interface
- serve as the platform composition point for the monorepo

Dependency rule:

- may depend on system features and shared UI components
- must remain a consumer of lower layers, not a provider to them

---

### Layer 5: Product Applications

Locations:

- [apps/web](apps/web)
- [apps/docs](apps/docs)

These are the Next.js applications exposed to users.

#### Web App

The main product-facing experience.

Uses:

- `Layout`
- `Navbar`
- `Button`
- `Card`
- `LoginForm`
- `RegisterForm`

Purpose:

- demonstrate how the shared packages power the product UI
- act as the primary frontend entry point

#### Docs App

The documentation and reference workspace.

Uses:

- `Layout`
- `Navbar`
- `Button`
- `Card`

Purpose:

- document package APIs and architecture conventions
- provide a reference implementation for monorepo patterns

---

## 5. Dependency Flow

The dependency graph follows a strict one-way pattern:

```mermaid
flowchart TD
    UI[packages/ui-components]
    AUTH[packages/auth-feature]
    SYS1[apps/system-feature-1]
    SYS2[apps/system-feature-2]
    SHELL[apps/platform-shell]
    WEB[apps/web]
    DOCS[apps/docs]

    AUTH --> UI
    SYS1 --> AUTH
    SYS1 --> UI
    SYS2 --> UI
    SHELL --> SYS1
    SHELL --> SYS2
    SHELL --> UI
    WEB --> AUTH
    WEB --> UI
    DOCS --> UI
```

Rules:

1. UI components are the base layer.
2. Features compose UI components.
3. System features compose feature packages and UI components.
4. The platform shell composes system features.
5. Applications consume lower layers only.

This prevents circular dependencies and keeps ownership clear.

---

## 6. Package and Module Map

### Shared package exports

- [packages/ui-components/index.ts](packages/ui-components/index.ts)
- [packages/auth-feature/index.ts](packages/auth-feature/index.ts)

These files define the public APIs of the reusable packages.

### System module exports

- [apps/system-feature-1/index.tsx](apps/system-feature-1/index.tsx)
- [apps/system-feature-2/index.tsx](apps/system-feature-2/index.tsx)

These files expose the system-level compositions.

### Platform shell entry point

- [apps/platform-shell/index.tsx](apps/platform-shell/index.tsx)

This file exposes the platform composition entry.

---

## 7. Application Runtime Structure

Both Next.js apps use the app router pattern.

### Web App

- root layout defines the app shell
- `page.tsx` composes shared and feature components
- page-specific styles live in `page.module.css`

### Docs App

- root layout defines the documentation shell
- `page.tsx` composes shared UI for reference content
- page-specific styles live in `page.module.css`

The app router keeps the UI entry points clear and separated by application.

---

## 8. Component Responsibilities

### `Button`

- generic action button
- accepts standard button props
- optionally shows a simple app-specific alert message through `appName`

### `Input`

- label-aware input wrapper
- supports forwarded refs
- keeps form input markup consistent

### `Card`

- reusable content container
- supports optional title and arbitrary content

### `Navbar`

- reusable navigation container
- supports brand content and custom children

### `Layout`

- structural page wrapper
- supports header, main content, and footer

### `LoginForm`

- controlled sign-in form
- emits `{ email, password }`

### `RegisterForm`

- controlled sign-up form
- emits `{ name, email, password }`

### `SystemFeatureOne`

- authentication system composition
- combines auth forms with shared layout elements

### `SystemFeatureTwo`

- dashboard system composition
- combines cards with shared layout elements

### `PlatformShell`

- top-level orchestrator
- brings system features together inside the shared layout

---

## 9. State and Data Handling

Current architecture is intentionally lightweight:

- form state is local to feature components
- no global state manager is required yet
- submit handlers are passed in as props
- the UI is mostly composition-driven rather than state-driven

This is appropriate for the current stage because it keeps the architecture simple and easy to evolve.

When the project grows, shared state can be introduced only where necessary, without changing the layered structure.

---

## 10. Styling Strategy

The project uses component-level and app-level styles:

- shared UI components own their own presentation concerns
- app pages use CSS modules for local layout and section styling
- structural wrappers such as `Layout` are reused across apps

This keeps styling colocated with the UI that uses it.

---

## 11. Build and Tooling Architecture

Root scripts:

- `npm run dev`
- `npm run build`
- `npm run lint`
- `npm run check-types`
- `npm run format`

The root workspace delegates work to Turborepo so that tasks can run across packages consistently.

Shared tooling packages:

- [packages/eslint-config](packages/eslint-config)
- [packages/typescript-config](packages/typescript-config)

These packages standardize linting and TypeScript configuration across the monorepo.

---

## 12. Port and App Roles

- `apps/web` runs on port `3000`
- `apps/docs` runs on port `3001`

Role separation:

- web = primary product UI
- docs = reference and architecture documentation
- platform shell = integrated composition layer
- system features = domain modules
- shared packages = reusable primitives and features

---

## 13. Architecture Principles

The project is built on these principles:

- separation of concerns
- reusability first
- one-way dependency flow
- composable modules
- typed public APIs
- app-level orchestration with package-level reuse

---

## 14. Recommended Mental Model

Think of the repo as a pyramid:

1. shared UI primitives at the bottom
2. reusable feature logic above that
3. system modules above features
4. platform shell above systems
5. applications at the top consuming everything below

This structure makes it easy to add new features without rewriting existing code.

---

## 15. Summary

SkillSwap uses a layered frontend monorepo architecture:

- [packages/ui-components](packages/ui-components) provides shared UI primitives
- [packages/auth-feature](packages/auth-feature) provides reusable authentication flows
- [apps/system-feature-1](apps/system-feature-1) and [apps/system-feature-2](apps/system-feature-2) compose domain modules
- [apps/platform-shell](apps/platform-shell) integrates system modules into one shell
- [apps/web](apps/web) and [apps/docs](apps/docs) consume the shared architecture as applications

The result is a scalable, reusable, and maintainable frontend structure.
