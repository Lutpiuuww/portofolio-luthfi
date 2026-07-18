import PageTransition from "@/components/layout/PageTransition";
import HeroSection from "@/components/home/HeroSection";
import StatsSection from "@/components/home/StatsSection";
import FeaturedProjects from "@/components/home/FeaturedProjects";
import CTASection from "@/components/home/CTASection";

export default function Home() {
  return (
    <PageTransition>
      <div className="flex flex-col min-h-screen">
        <HeroSection />
        <StatsSection />
        <FeaturedProjects />
        <CTASection />
      </div>
    </PageTransition>
  );
}
