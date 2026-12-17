import FourPillars from "@/components/FourPillars";
import DataInsights from "@/components/DataInsights";
import ContactCTA from "@/components/ContactCTA";

export default function CapabilitiesPage() {
  return (
    <div className="pt-28 pb-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center space-y-4">
        <p className="text-xs font-semibold tracking-[0.2em] text-[#168BFF] uppercase">
          Capabilities
        </p>
        <h1 className="text-4xl font-bold tracking-tight text-[#F5F7FA] sm:text-5xl">
          Intelligence by Design
        </h1>
        <p className="mx-auto max-w-2xl text-base text-[#A5B1C2]">
          From AI-powered design and digital-twin simulation to predictive optimisation and
          sustainability engineering.
        </p>
      </div>
      <FourPillars />
      <DataInsights />
      <ContactCTA />
    </div>
  );
}
