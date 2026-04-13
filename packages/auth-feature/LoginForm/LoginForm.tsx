"use client";

import { FormEvent, useState } from "react";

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
    <form onSubmit={handleSubmit}>
      <h2>{title}</h2>
      <input
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        placeholder="Email"
        type="email"
        required
      />
      <input
        value={password}
        onChange={(event) => setPassword(event.target.value)}
        placeholder="Password"
        type="password"
        required
      />
      <button type="submit">{submitLabel}</button>
    </form>
  );
};
