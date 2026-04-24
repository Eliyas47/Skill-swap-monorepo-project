import { LoginForm, RegisterForm } from "@repo/auth-feature";
import { Navbar, Layout } from "@repo/ui-components";

export const SystemFeatureOne = () => {
  return (
    <Layout>
      <Navbar />

      <h1>Skill Swap Authentication System Feature</h1>

      <LoginForm />
      <RegisterForm />
    </Layout>
  );
};
