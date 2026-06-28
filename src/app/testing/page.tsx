import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import TestingSection from "@/components/TestingSection";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Electrical Testing & Inspection | EICR Oxfordshire & Buckinghamshire",
  description:
    "EICR reports, electrical inspections, safety certificates and compliance checks for domestic and commercial properties across Oxfordshire & Buckinghamshire. NICEIC registered.",
};

export default function TestingPage() {
  return (
    <>
      <PageHero
        eyebrow="Testing & Inspection"
        title="Certificates you can actually rely on."
        subtitle="NICEIC registered testing across Oxfordshire and Buckinghamshire. EICR reports, safety checks and electrical certificates — done properly."
      />
      <TestingSection />
      <CTASection />
    </>
  );
}
