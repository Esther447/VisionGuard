import Page from "@/components/Page";
import PageHead from "@/components/PageHead";
import CTA from "@/components/sections/CTA";
import OwnProduct from "@/components/sections/OwnProduct";
import ServiceRows from "@/components/sections/Services";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Projects",
  description: "What VisionGuard builds in Kigali: websites, software, IoT and brands for clients, and E-Mboni, our own hackathon-winning wearable for blind people.",
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <Page>
      <PageHead trail={[{ label: "Projects", href: "/projects" }]} title="What we build, for clients and for ourselves" lede="Most of our work is for businesses, schools and organisations. We also develop our own technology." />
      <OwnProduct eager />
      <section className="wrap section">
        <h2 className="title mb-8" data-reveal="wipe">What we build for clients</h2>
        <ServiceRows />
      </section>
      <CTA title="Your project could be next." />
    </Page>
  );
}
