import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import ContactSection from "@/components/ContactSection";
import FAQSection from "@/components/FAQSection";
import MapSection from "@/components/MapSection";

export const metadata: Metadata = {
  title: "Contact Us | JM Electrical & Testing Ltd",
  description:
    "Get in touch for a free no-obligation quote. Call 07852 720840, email jamie@jmelectricalandtesting.co.uk. Based in Arncott, serving Oxfordshire and Buckinghamshire.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Get In Touch"
        title="Free quote. No pressure."
        subtitle="Call, email, or fill in the form below. We aim to get back to every enquiry the same day."
      />
      <ContactSection />
      <FAQSection />
      <MapSection />
    </>
  );
}
