import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import ProjectsSection from "@/components/ProjectsSection";
import AreasSection from "@/components/AreasSection";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Recent Projects | JM Electrical & Testing Ltd",
  description:
    "Browse recent domestic and commercial electrical projects completed by JM Electrical & Testing Ltd across Oxfordshire and Buckinghamshire — kitchens, EV chargers, consumer units, lighting and more.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        eyebrow="Recent Projects"
        title="Work we're proud to put our name to."
        subtitle="A selection of recent jobs across Oxfordshire and Buckinghamshire — kitchens, EV chargers, consumer units and more."
      />
      <ProjectsSection />
      <AreasSection />
      <CTASection />
    </>
  );
}
