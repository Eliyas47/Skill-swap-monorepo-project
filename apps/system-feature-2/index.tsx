import { Navbar, Layout, Card } from "@repo/ui-components";

export const SystemFeatureTwo = () => {
  return (
    <Layout>
      <Navbar />

      <h1>Skill Swap Dashboard System Feature</h1>

      <Card>Recommended Swaps</Card>
      <Card>Upcoming Sessions</Card>
      <Card>Profile Completion</Card>
    </Layout>
  );
};
