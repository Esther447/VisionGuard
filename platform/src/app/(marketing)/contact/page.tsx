import Page from "@/components/Page";
import PageHead from "@/components/PageHead";
import ContactForm from "@/components/sections/contact/ContactForm";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Contact Us in Kigali",
  description: "Call +250 798 334 054 or +250 793 316 246, or write to VisionGuard in Kigali about a website, custom software, IoT project, E-Mboni or an internship.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <Page>
      <PageHead trail={[{ label: "Contact", href: "/contact" }]} title="Let’s talk about your project" lede="Call, email, or use the form. We respond within 24 hours." />
      <ContactForm />
    </Page>
  );
}
