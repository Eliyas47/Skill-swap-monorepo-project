"use client";

import { FormEvent, useState } from "react";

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
    <form onSubmit={handleSubmit}>
      <h2>{title}</h2>
      <input
        value={name}
        onChange={(event) => setName(event.target.value)}
        placeholder="Name"
        type="text"
        required
      />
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
