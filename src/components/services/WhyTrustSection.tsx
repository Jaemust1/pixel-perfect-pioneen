import Badge from "../Badge";
import { Zap, Shield, Users, LineChart } from "lucide-react";

const WhyTrustSection = () => {
  const features = [
    {
      icon: Zap,
      title: "Enterprise-Grade Hosting Platform for African Markets",
      description: "Our infrastructure is specifically designed for the African market, with edge locations and optimized performance across the continent.",
    },
    {
      icon: Shield,
      title: "Accelerated Development with AI Integration",
      description: "We leverage cutting-edge AI tools to accelerate development cycles while maintaining the highest quality standards.",
    },
    {
      icon: Users,
      title: "Seamless Business Integration with Industry Experience",
      description: "Years of experience across multiple industries means we understand your business context and can integrate solutions seamlessly.",
    },
    {
      icon: LineChart,
      title: "Scalable Growth Framework with Collaborative Partnership",
      description: "We don't just deliver projects - we become your technology partner, growing with you as your business scales.",
    },
  ];

  return (
    <section className="py-16 section-gray">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-10">
          {/* Left Content */}
          <div className="lg:pr-4">
            <Badge className="mb-5">How AI InfoMed Innovate to Lead the Market Spark</Badge>
            
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-5 leading-tight">
              Why Africa's Leading Brands Trust Us
            </h2>
            
            <p className="text-muted-foreground text-sm md:text-base leading-relaxed">
              At ABC InfoMed, we combine deep industry experience with a commitment to excellence, achieving near-perfect success rate on all projects. Our team brings global tech expertise with a human-centric approach, ensuring every solution delivers real value. We build lasting client relationships based on trust, align your business goals with our flexible approach, and focus on sustainable growth while also our network deep-rooted local markets.
            </p>
          </div>

          {/* Right - Feature Cards */}
          <div className="grid sm:grid-cols-2 gap-4">
            {features.map((feature, index) => (
              <div key={index} className="bg-card rounded-xl p-5 border border-border">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-3">
                  <feature.icon size={20} className="text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-2 text-sm leading-snug">{feature.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyTrustSection;
