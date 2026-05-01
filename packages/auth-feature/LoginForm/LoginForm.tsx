"use client";

import { FormEvent, useState } from "react";
import { Button, Card, Input } from "@repo/ui-components";

export interface LoginFormValues {
  email: string;
  password: string;
}

export interface LoginFormProps {
  title?: string;
  submitLabel?: string;
  defaultValues?: Partial<LoginFormValues>;
  onSubmit?: (values: LoginFormValues) => void | Promise<void>;
}

export const LoginForm = ({
  title = "Login",
  submitLabel = "Login",
  defaultValues,
  onSubmit,
}: LoginFormProps) => {
  const [email, setEmail] = useState(defaultValues?.email ?? "");
  const [password, setPassword] = useState(defaultValues?.password ?? "");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    await onSubmit?.({ email, password });
  };

  return (
    <Card title={title} tone="accent" padding="lg">
      <form
        onSubmit={handleSubmit}
        style={{ display: "flex", flexDirection: "column", gap: 14 }}
      >
        <Input
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          label="Email"
          placeholder="you@example.com"
          type="email"
          required
        />
        <Input
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          label="Password"
          placeholder="Enter your password"
          type="password"
          required
        />
        <Button type="submit" variant="primary" fullWidth>
          {submitLabel}
        </Button>
      </form>
    </Card>
  );
};
