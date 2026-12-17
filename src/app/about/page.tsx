import FiveCStrategy from "@/components/FiveCStrategy";
import ContactCTA from "@/components/ContactCTA";

export default function AboutPage() {
  return (
    <div className="pt-28 pb-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center space-y-4">
        <p className="text-xs font-semibold tracking-[0.2em] text-[#FF781F] uppercase">
          About TAVAS Labs
        </p>
        <h1 className="text-4xl font-bold tracking-tight text-[#F5F7FA] sm:text-5xl">
          Civilizational Intelligence
        </h1>
        <p className="mx-auto max-w-2xl text-base text-[#A5B1C2]">
          We build AI and digital companions that connect Knowledge, People &amp; Progress
          across governments, enterprises, and academic institutions.
        </p>
      </div>
      <FiveCStrategy />
      <ContactCTA />
    </div>
  );
}
