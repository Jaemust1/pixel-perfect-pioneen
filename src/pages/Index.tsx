import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HeroSection from "@/components/home/HeroSection";
import InsightsSection from "@/components/home/InsightsSection";
import MVPRoadmapSection from "@/components/home/MVPRoadmapSection";
import TalentSection from "@/components/home/TalentSection";
import SolutionFinderSection from "@/components/home/SolutionFinderSection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import FAQSection from "@/components/home/FAQSection";
import CTASection from "@/components/CTASection";

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <InsightsSection />
        <MVPRoadmapSection />
        <TalentSection />
        <SolutionFinderSection />
        <TestimonialsSection />
        <FAQSection />
        <CTASection 
          title="Translate Your Vision to a Working Solution"
          description="From concept to a scalable product. Leverage our expertise in Design, Cloud Architecture, and Business Research to build your market-ready MVP fast."
          buttonText="Book Consultation"
          buttonLink="/contact"
        />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
