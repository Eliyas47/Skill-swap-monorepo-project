import { SystemFeatureOne } from "@repo/system-feature-1";
import { SystemFeatureTwo } from "@repo/system-feature-2";
import { Layout, Navbar } from "@repo/ui-components";

export const PlatformShell = () => {
  return (
    <Layout>
      <Navbar />

      <h1>Skill Swap Platform Frontend Shell</h1>

      <SystemFeatureOne />

      <SystemFeatureTwo />
    </Layout>
  );
};
