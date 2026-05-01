"use client";

import { FormEvent, useState } from "react";
import { Button, Card, Input } from "@repo/ui-components";

export interface RegisterFormValues {
  name: string;
  email: string;
  password: string;
}

export interface RegisterFormProps {
  title?: string;
  submitLabel?: string;
  defaultValues?: Partial<RegisterFormValues>;
  onSubmit?: (values: RegisterFormValues) => void | Promise<void>;
}

export const RegisterForm = ({
  title = "Create account",
  submitLabel = "Register",
  defaultValues,
  onSubmit,
}: RegisterFormProps) => {
  const [name, setName] = useState(defaultValues?.name ?? "");
  const [email, setEmail] = useState(defaultValues?.email ?? "");
  const [password, setPassword] = useState(defaultValues?.password ?? "");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    await onSubmit?.({ name, email, password });
  };

  return (
    <Card title={title} tone="accent" padding="lg">
      <form
        onSubmit={handleSubmit}
        style={{ display: "flex", flexDirection: "column", gap: 14 }}
      >
        <Input
          value={name}
          onChange={(event) => setName(event.target.value)}
          label="Name"
          placeholder="Your full name"
          type="text"
          required
        />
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
          placeholder="Create a secure password"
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
