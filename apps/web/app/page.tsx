import { LoginForm, RegisterForm } from "@repo/auth-feature";
import { Button, Card, Layout, Navbar } from "@repo/ui-components";
import styles from "./page.module.css";

export default function Home() {
  return (
    <Layout header={<Navbar />}>
      <div className={styles.page}>
        <section className={styles.hero}>
          <p className={styles.kicker}>SkillSwap monorepo</p>
          <h1 className={styles.title}>
            Reusable frontend modules in one coordinated workspace.
          </h1>
          <p className={styles.description}>
            The web app consumes shared authentication, UI, and platform modules
            from the monorepo to keep implementation consistent and
            maintainable.
          </p>

          <div className={styles.ctas}>
            <Button appName="web" variant="primary" className={styles.primary}>
              Open web workspace
            </Button>
            <Button
              appName="web"
              variant="secondary"
              className={styles.secondary}
            >
              Review shared modules
            </Button>
          </div>
        </section>

        <section className={styles.grid}>
          <Card>Shared authentication workflows</Card>
          <Card>Reusable UI component library</Card>
          <Card>Platform shell orchestration</Card>
          <Card>Feature-first monorepo composition</Card>
        </section>

        <section className={styles.auth}>
          <RegisterForm />
          <LoginForm />
        </section>
      </div>
    </Layout>
  );
}
