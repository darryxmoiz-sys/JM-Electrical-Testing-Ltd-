import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import AboutSection from "@/components/AboutSection";
import ReviewsSection from "@/components/ReviewsSection";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "About Jamie | JM Electrical & Testing Ltd",
  description:
    "Meet Jamie — NICEIC registered electrician with 12+ years experience. JM Electrical & Testing Ltd is built on quality workmanship, honest service and genuine care for every customer across Oxfordshire and Buckinghamshire.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="12 years. One standard. Always happy to help."
        subtitle="A bit about who we are, how we work, and why the quality of the finish matters as much as the wiring behind it."
      />
      <AboutSection />
      <ReviewsSection />
      <CTASection />
    </>
  );
}
