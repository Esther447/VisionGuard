import ContactHero from "@/components/sections/contact/ContactHero";
import ContactForm from "@/components/sections/contact/ContactForm";

export const metadata = {
  title: "Contact Us",
  description: "Get in touch with VisionGuard. Let's talk about your project and how we can help you grow online.",
};

export default function ContactPage() {
  return (
    <>
      <ContactHero />
      <ContactForm />
    </>
  );
}
