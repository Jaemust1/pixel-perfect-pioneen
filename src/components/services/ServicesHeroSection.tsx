import { Link } from "react-router-dom";
import Badge from "../Badge";

const ServicesHeroSection = () => {
  return (
    <section className="py-16 md:py-24 section-gray">
      <div className="container mx-auto px-4 lg:px-8 text-center">
        <Badge className="mx-auto mb-6">The intelligent partner for structured digital success, powered by AI & young talent</Badge>
        
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6 max-w-4xl mx-auto leading-[1.1]">
          Build, Scale, and Win: End-to-End Solutions in App/Web Development, AI, and Cloud Architecture.
        </h1>
        
        <p className="text-muted-foreground text-sm md:text-base max-w-3xl mx-auto mb-10 leading-relaxed">
          We take your vision from idea to high-performance solution. Our expertise spans the full spectrum: AI-ready software for the African market, intuitive design, robust app development, cutting-edge Data & AI integration, and secure, scalable Cloud Hosting. We build what you need for what's next.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/contact" className="btn-primary">
            Start Your Project with a Strategy Session
          </Link>
          <Link to="/services" className="btn-outline">
            Explore All Services
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ServicesHeroSection;
