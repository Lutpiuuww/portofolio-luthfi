import BioSection from "@/components/about/BioSection";
import SkillsGrid from "@/components/about/SkillsGrid";
import Timeline from "@/components/about/Timeline";
import TechStack from "@/components/about/TechStack";
import PageTransition from "@/components/ui/PageTransition";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About | Luthfi Fadil",
  description: "Learn more about Muhammad Luthfi Fadil, a Full Stack Developer specializing in modern web technologies.",
};

export default function AboutPage() {
  return (
    <main className="min-h-screen pt-32 pb-16 px-6 md:px-12 max-w-7xl mx-auto">
      <PageTransition>
        <BioSection />
        <TechStack />
        <SkillsGrid />
        <Timeline />
      </PageTransition>
    </main>
  );
}
