# `@repo/auth-feature`

Reusable authentication feature package for the SkillSwap monorepo.

## Exports

- `@repo/auth-feature`
- `@repo/auth-feature/login-form`
- `@repo/auth-feature/register-form`

## Components

### `LoginForm`

Props:

- `title?: string`
- `submitLabel?: string`
- `defaultValues?: Partial<{ email: string; password: string }>`
- `onSubmit?: (values: { email: string; password: string }) => void | Promise<void>`

### `RegisterForm`

Props:

- `title?: string`
- `submitLabel?: string`
- `defaultValues?: Partial<{ name: string; email: string; password: string }>`
- `onSubmit?: (values: { name: string; email: string; password: string }) => void | Promise<void>`

## Usage

```tsx
import { LoginForm, RegisterForm } from "@repo/auth-feature";

export function AuthSection() {
  return (
    <>
      <RegisterForm />
      <LoginForm />
    </>
  );
}
```

Use per-component entry points when you only need one component:

```tsx
import { LoginForm } from "@repo/auth-feature/login-form";
```

## Scripts

- `npm run check-types`
