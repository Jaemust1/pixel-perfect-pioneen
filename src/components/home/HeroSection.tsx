import { Link } from "react-router-dom";
import Badge from "../Badge";

const HeroSection = () => {
  return (
    <section className="py-20 md:py-28">
      <div className="container mx-auto px-4 lg:px-8 text-center">
        <Badge className="mx-auto mb-6">Digital Strategy and Consulting 3.0</Badge>
        
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 max-w-4xl mx-auto leading-[1.1]">
          From Idea to Market: Strategy, Design, and Scalable
        </h1>
        
        <p className="text-muted-foreground text-base md:text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
          We don't just deliver; we design, build, and scale high-performance solutions from your first MVP to enterprise-level products — all powered by 50% young talents.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/contact" className="btn-primary">
            Book Consultation
          </Link>
          <Link to="/services" className="btn-outline">
            See Our Expertise
          </Link>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
