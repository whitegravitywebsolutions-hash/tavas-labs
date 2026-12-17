import ServiceLines from "@/components/ServiceLines";
import EngagementModels from "@/components/EngagementModels";
import ContactCTA from "@/components/ContactCTA";

export default function TavasNexusPage() {
  return (
    <div className="pt-28 pb-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center space-y-4">
        <p className="text-xs font-semibold tracking-[0.2em] text-[#168BFF] uppercase">
          TAVAS NEXUS
        </p>
        <h1 className="text-4xl font-bold tracking-tight text-[#F5F7FA] sm:text-5xl">
          Strategic AI Advisory &amp; Platforms
        </h1>
        <p className="mx-auto max-w-2xl text-base text-[#A5B1C2]">
          One integrated partner for consulting, capability building, and intelligent
          enterprise platforms.
        </p>
      </div>
      <ServiceLines />
      <EngagementModels />
      <ContactCTA />
    </div>
  );
}
