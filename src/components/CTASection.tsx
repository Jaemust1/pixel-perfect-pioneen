import { Link } from "react-router-dom";

interface CTASectionProps {
  title: string;
  description: string;
  buttonText: string;
  buttonLink?: string;
}

const CTASection = ({ title, description, buttonText, buttonLink = "#" }: CTASectionProps) => {
  return (
    <section className="py-12">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="cta-gradient rounded-2xl px-6 py-10 md:px-12 md:py-14">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div className="max-w-xl">
              <h2 className="text-2xl md:text-3xl font-bold text-primary-foreground mb-3">
                {title}
              </h2>
              <p className="text-primary-foreground/80 text-sm md:text-base leading-relaxed">
                {description}
              </p>
            </div>
            <div className="flex-shrink-0">
              <Link
                to={buttonLink}
                className="inline-flex items-center justify-center px-6 py-3 bg-primary-foreground text-primary rounded-lg font-semibold text-sm hover:bg-primary-foreground/90 transition-all duration-200"
              >
                {buttonText}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
