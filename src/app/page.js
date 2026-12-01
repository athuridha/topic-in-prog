import { HeroSection } from "@/components/HeroSection";
import { FundamentalsSection } from "@/components/FundamentalsSection";
import { StructuresOverview } from "@/components/StructuresOverview";
import { ComparisonSection } from "@/components/ComparisonSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FundamentalsSection />
      <StructuresOverview />
      <ComparisonSection variant="teaser" />
    </>
  );
}
