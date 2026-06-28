import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import EVSection from "@/components/EVSection";
import KitchenSection from "@/components/KitchenSection";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "EV Charger & Kitchen Electrical Installation | JM Electrical & Testing Ltd",
  description:
    "Hypervolt & Rolec EVO EV charger installation and complete kitchen electrical solutions across Oxfordshire & Buckinghamshire. Surge protection, certification and NICEIC registered.",
};

export default function EVKitchenPage() {
  return (
    <>
      <PageHero
        eyebrow="Specialist Installations"
        title="EV chargers & kitchen electrical."
        subtitle="Two of the most in-demand jobs we do — and the two we're most proud of getting exactly right."
      />
      <EVSection />
      <KitchenSection />
      <CTASection />
    </>
  );
}
