import WhoWeServe from "@/components/WhoWeServe";
import IndustriesGrid from "@/components/IndustriesGrid";
import ContactCTA from "@/components/ContactCTA";

export default function IndustriesPage() {
  return (
    <div className="pt-28 pb-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center space-y-4">
        <p className="text-xs font-semibold tracking-[0.2em] text-[#FF781F] uppercase">
          Industries
        </p>
        <h1 className="text-4xl font-bold tracking-tight text-[#F5F7FA] sm:text-5xl">
          Sectors We Transform
        </h1>
        <p className="mx-auto max-w-2xl text-base text-[#A5B1C2]">
          Deep domain expertise across public sector, enterprise manufacturing, energy,
          healthcare, and research ecosystems.
        </p>
      </div>
      <WhoWeServe />
      <IndustriesGrid />
      <ContactCTA />
    </div>
  );
}
