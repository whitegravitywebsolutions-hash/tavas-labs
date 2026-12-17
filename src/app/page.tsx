import HeroSection from "@/components/HeroSection";
import CapabilitiesStrip from "@/components/CapabilitiesStrip";
import FiveCStrategy from "@/components/FiveCStrategy";
import FourPillars from "@/components/FourPillars";
import DataInsights from "@/components/DataInsights";
import ServiceLines from "@/components/ServiceLines";
import WhoWeServe from "@/components/WhoWeServe";
import IndustriesGrid from "@/components/IndustriesGrid";
import EngagementModels from "@/components/EngagementModels";
import FAQSection from "@/components/FAQSection";
import ContactCTA from "@/components/ContactCTA";

export default function Home() {
  return (
    <>
      <HeroSection />
      <CapabilitiesStrip />
      <FiveCStrategy />
      <FourPillars />
      <DataInsights />
      <ServiceLines />
      <WhoWeServe />
      <IndustriesGrid />
      <EngagementModels />
      <FAQSection />
      <ContactCTA />
    </>
  );
}
