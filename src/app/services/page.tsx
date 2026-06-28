import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import ServicesSection from "@/components/ServicesSection";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Electrical Services | JM Electrical & Testing Ltd",
  description:
    "Full range of domestic and commercial electrical services — rewiring, consumer units, testing & inspection (EICR), EV charger installation, kitchen electrical, lighting & smart home solutions across Oxfordshire and Buckinghamshire.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="What We Do"
        title="Every job done right. No shortcuts."
        subtitle="From a single socket to a full commercial installation — 12 years of getting it done properly across Oxfordshire and Buckinghamshire."
      />
      <ServicesSection />
      <CTASection />
    </>
  );
}
