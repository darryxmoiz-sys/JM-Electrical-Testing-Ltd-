import type { Metadata } from "next";
import Hero from "@/components/Hero";
import TrustBar from "@/components/TrustBar";
import ServicesPreview from "@/components/ServicesPreview";
import WhyChooseUs from "@/components/WhyChooseUs";
import FeaturedProjects from "@/components/FeaturedProjects";
import ReviewsPreview from "@/components/ReviewsPreview";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "JM Electrical & Testing Ltd | NICEIC Electrician Oxfordshire & Buckinghamshire",
  description:
    "NICEIC registered electrician covering Oxfordshire & Buckinghamshire. 12+ years experience in domestic & commercial electrical, EV chargers, EICR testing, kitchen wiring & consumer unit upgrades. Free quotes.",
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustBar />
      <ServicesPreview />
      <WhyChooseUs />
      <FeaturedProjects />
      <ReviewsPreview />
      <CTASection />
    </>
  );
}
