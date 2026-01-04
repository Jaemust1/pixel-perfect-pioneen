import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ServicesHeroSection from "@/components/services/ServicesHeroSection";
import SolutionsGridSection from "@/components/services/SolutionsGridSection";
import WhyTrustSection from "@/components/services/WhyTrustSection";
import SuccessStoriesSection from "@/components/services/SuccessStoriesSection";
import CTASection from "@/components/CTASection";

const Services = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <ServicesHeroSection />
        <SolutionsGridSection />
        <WhyTrustSection />
        <SuccessStoriesSection badgeText="See What Device Built for Clients" />
        <SuccessStoriesSection 
          title="Real Success Stories From Our Partners" 
          badgeText="See What Device Built for Clients"
        />
        <CTASection 
          title="Let's build your project Intelligently"
          description="From concept to a scalable product. Leverage our expertise in Design, Cloud Architecture, and Business Research to build your market-ready MVP fast."
          buttonText="Book Consultation"
          buttonLink="/contact"
        />
      </main>
      <Footer />
    </div>
  );
};

export default Services;
