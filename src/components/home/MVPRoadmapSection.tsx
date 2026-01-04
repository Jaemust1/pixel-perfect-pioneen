import { useState } from "react";
import Badge from "../Badge";
import { Check, Wallet, ShoppingCart, Stethoscope, Layers } from "lucide-react";
import { Link } from "react-router-dom";

const MVPRoadmapSection = () => {
  const [activeTab, setActiveTab] = useState("fintech");

  const tabs = [
    { id: "fintech", name: "Fintech", icon: Wallet },
    { id: "ecommerce", name: "Ecommerce", icon: ShoppingCart },
    { id: "healthtech", name: "HealthTech", icon: Stethoscope },
    { id: "saas", name: "SaaS", icon: Layers },
  ];

  const phases = {
    fintech: {
      phase1: {
        title: "Foundation",
        duration: "4 weeks",
        items: [
          "User authentication with KYC",
          "Basic profile & identity setup",
          "Wallet management system",
          "Payment gateway integration",
        ],
      },
      phase2: {
        title: "Growth",
        duration: "6 weeks",
        items: [
          "Multi-currency support",
          "Transaction history & analytics",
          "Push notifications",
          "Customer support chat",
        ],
      },
      phase3: {
        title: "Scale",
        duration: "8+ weeks",
        items: [
          "Advanced fraud detection",
          "Add 3rd party integrations",
          "API ecosystem & sandbox",
          "Analytics, compliance & security",
        ],
      },
    },
    ecommerce: {
      phase1: {
        title: "Foundation",
        duration: "4 weeks",
        items: [
          "Product catalog setup",
          "Shopping cart functionality",
          "User account system",
          "Basic payment integration",
        ],
      },
      phase2: {
        title: "Growth",
        duration: "6 weeks",
        items: [
          "Inventory management",
          "Order tracking system",
          "Customer reviews",
          "Email notifications",
        ],
      },
      phase3: {
        title: "Scale",
        duration: "8+ weeks",
        items: [
          "Multi-vendor marketplace",
          "Advanced analytics",
          "Loyalty programs",
          "International shipping",
        ],
      },
    },
    healthtech: {
      phase1: {
        title: "Foundation",
        duration: "4 weeks",
        items: [
          "Patient registration",
          "Appointment scheduling",
          "Medical records system",
          "Basic telemedicine",
        ],
      },
      phase2: {
        title: "Growth",
        duration: "6 weeks",
        items: [
          "Electronic prescriptions",
          "Lab results integration",
          "Patient portal",
          "Notification system",
        ],
      },
      phase3: {
        title: "Scale",
        duration: "8+ weeks",
        items: [
          "AI diagnostics support",
          "Insurance integration",
          "Multi-facility support",
          "HIPAA compliance tools",
        ],
      },
    },
    saas: {
      phase1: {
        title: "Foundation",
        duration: "4 weeks",
        items: [
          "User authentication",
          "Core feature development",
          "Basic dashboard",
          "Subscription management",
        ],
      },
      phase2: {
        title: "Growth",
        duration: "6 weeks",
        items: [
          "Team collaboration",
          "Advanced reporting",
          "API access",
          "Custom integrations",
        ],
      },
      phase3: {
        title: "Scale",
        duration: "8+ weeks",
        items: [
          "Enterprise features",
          "White-label options",
          "Advanced security",
          "Global deployment",
        ],
      },
    },
  };

  const currentPhases = phases[activeTab as keyof typeof phases];

  return (
    <section className="py-16">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-10">
          <Badge className="mx-auto mb-5">10 Clients on Projects Two Months to MVP</Badge>
          
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-8">
            MVP Studio Roadmaps
          </h2>
          
          {/* Tabs */}
          <div className="flex flex-wrap justify-center gap-3 mb-10">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-200 ${
                  activeTab === tab.id
                    ? "bg-primary text-primary-foreground shadow-md"
                    : "bg-muted text-foreground hover:bg-muted/80"
                }`}
              >
                <tab.icon size={16} />
                {tab.name}
              </button>
            ))}
          </div>
        </div>

        {/* Phases Grid */}
        <div className="grid md:grid-cols-3 gap-5 max-w-5xl mx-auto">
          {/* Phase 1 */}
          <div className="bg-card rounded-xl p-6 border border-border">
            <span className="phase-badge mb-4 inline-block">Phase 1</span>
            <h3 className="text-xl font-bold text-foreground mb-1">{currentPhases.phase1.title}</h3>
            <p className="text-sm text-muted-foreground mb-5">{currentPhases.phase1.duration}</p>
            <ul className="space-y-3">
              {currentPhases.phase1.items.map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check size={11} className="text-primary" />
                  </div>
                  <span className="text-sm text-foreground">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Phase 2 */}
          <div className="bg-card rounded-xl p-6 border border-border">
            <span className="phase-badge mb-4 inline-block">Phase 2</span>
            <h3 className="text-xl font-bold text-foreground mb-1">{currentPhases.phase2.title}</h3>
            <p className="text-sm text-muted-foreground mb-5">{currentPhases.phase2.duration}</p>
            <ul className="space-y-3">
              {currentPhases.phase2.items.map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check size={11} className="text-primary" />
                  </div>
                  <span className="text-sm text-foreground">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Phase 3 */}
          <div className="bg-card rounded-xl p-6 border border-border">
            <span className="phase-badge mb-4 inline-block">Phase 3</span>
            <h3 className="text-xl font-bold text-foreground mb-1">{currentPhases.phase3.title}</h3>
            <p className="text-sm text-muted-foreground mb-5">{currentPhases.phase3.duration}</p>
            <ul className="space-y-3">
              {currentPhases.phase3.items.map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check size={11} className="text-primary" />
                  </div>
                  <span className="text-sm text-foreground">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* CTA Button */}
        <div className="text-center mt-10">
          <Link to="/contact" className="btn-primary inline-flex items-center gap-2">
            Start Building Your MVP
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default MVPRoadmapSection;
