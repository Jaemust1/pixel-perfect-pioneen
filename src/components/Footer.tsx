import { Link } from "react-router-dom";
import { Twitter, Facebook, Instagram, Linkedin } from "lucide-react";

const Footer = () => {
  const quickMenu = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: "About Us", path: "/about" },
    { name: "Industries", path: "/insights" },
    { name: "Products", path: "/products" },
  ];

  const industries = ["Fintech", "Healthcare", "Edtech", "Ecommerce", "Logistics", "Travel"];
  const expertise = ["Design", "Product", "Marketing", "AI/Data", "DevOps", "Staffing"];
  const aboutUs = ["Privacy", "Terms", "Health", "Branches", "Contact"];
  const healthcare = ["Capital Management Systems", "Hospital/Clinic Type", "Medi-AI-Interface", "Provider", "E-Nurse"];
  const dataAI = ["Business Intelligence/Mining", "Business Analytics, Inc"];

  return (
    <footer className="bg-foreground text-background py-12">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-6 mb-10">
          {/* Logo & Description */}
          <div className="col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-3">
              <div className="w-7 h-7 rounded-lg bg-primary flex items-center justify-center">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M2 17L12 22L22 17" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M2 12L12 17L22 12" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <span className="font-bold text-base">ABC InfoMed</span>
            </Link>
            <p className="text-xs text-background/70 mb-4 max-w-xs leading-relaxed">
              We don't just deliver; we design, build, and scale high-performance solutions for your first MVP to enterprise-level products.
            </p>
            <div className="flex gap-2">
              <a href="#" className="w-7 h-7 rounded-full bg-background/10 flex items-center justify-center hover:bg-background/20 transition-colors">
                <Twitter size={14} />
              </a>
              <a href="#" className="w-7 h-7 rounded-full bg-background/10 flex items-center justify-center hover:bg-background/20 transition-colors">
                <Facebook size={14} />
              </a>
              <a href="#" className="w-7 h-7 rounded-full bg-background/10 flex items-center justify-center hover:bg-background/20 transition-colors">
                <Instagram size={14} />
              </a>
              <a href="#" className="w-7 h-7 rounded-full bg-background/10 flex items-center justify-center hover:bg-background/20 transition-colors">
                <Linkedin size={14} />
              </a>
            </div>
          </div>

          {/* Quick Menu */}
          <div>
            <h4 className="font-semibold mb-3 text-xs">Quick Menu</h4>
            <ul className="space-y-1.5">
              {quickMenu.map((item) => (
                <li key={item.name}>
                  <Link to={item.path} className="text-xs text-background/70 hover:text-background transition-colors">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Industries */}
          <div>
            <h4 className="font-semibold mb-3 text-xs">Industries</h4>
            <ul className="space-y-1.5">
              {industries.map((item) => (
                <li key={item}>
                  <span className="text-xs text-background/70">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Expertise */}
          <div>
            <h4 className="font-semibold mb-3 text-xs">Expertise</h4>
            <ul className="space-y-1.5">
              {expertise.map((item) => (
                <li key={item}>
                  <span className="text-xs text-background/70">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* About Us */}
          <div>
            <h4 className="font-semibold mb-3 text-xs">About Us</h4>
            <ul className="space-y-1.5">
              {aboutUs.map((item) => (
                <li key={item}>
                  <span className="text-xs text-background/70">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Healthcare & Data/AI */}
          <div>
            <h4 className="font-semibold mb-3 text-xs">Healthcare</h4>
            <ul className="space-y-1.5 mb-4">
              {healthcare.map((item) => (
                <li key={item}>
                  <span className="text-xs text-background/70">{item}</span>
                </li>
              ))}
            </ul>
            <h4 className="font-semibold mb-3 text-xs">Data & AI</h4>
            <ul className="space-y-1.5">
              {dataAI.map((item) => (
                <li key={item}>
                  <span className="text-xs text-background/70">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-6 border-t border-background/10 text-center">
          <p className="text-xs text-background/60">
            Copyright © {new Date().getFullYear()} All Rights Reserved. Terms of Use | Cookies | Privacy Policy
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
