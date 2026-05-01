import { Button, Card, Layout, Navbar } from "@repo/ui-components";
import styles from "./page.module.css";

export default function Home() {
  return (
    <Layout header={<Navbar />}>
      <div className={styles.page}>
        <section className={styles.hero}>
          <p className={styles.kicker}>Documentation</p>
          <h1 className={styles.title}>
            Reference material for the SkillSwap monorepo.
          </h1>
          <p className={styles.description}>
            Use this workspace to document shared packages, platform modules,
            and implementation patterns that are reused across the product.
          </p>

          <div className={styles.ctas}>
            <Button appName="docs" variant="primary" className={styles.primary}>
              Explore documentation
            </Button>
            <Button
              appName="docs"
              variant="secondary"
              className={styles.secondary}
            >
              Review workspace layout
            </Button>
          </div>
        </section>

        <section className={styles.grid}>
          <Card>Package-level API references</Card>
          <Card>Reusable feature documentation</Card>
          <Card>Monorepo conventions</Card>
          <Card>Architecture notes and standards</Card>
        </section>
      </div>
    </Layout>
  );
}
