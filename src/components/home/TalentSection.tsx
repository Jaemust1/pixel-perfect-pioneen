import Badge from "../Badge";
import teamWorking from "@/assets/team-working.jpg";
import techWorkspace from "@/assets/tech-workspace.jpg";
import africanTalent from "@/assets/african-talent.jpg";

const TalentSection = () => {
  return (
    <section className="py-16 section-gray">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left Content */}
          <div className="lg:pr-8">
            <Badge className="mb-5">Africa's Young Talent Advantage</Badge>
            
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-5 leading-tight">
              Powered by Africa's Youngest, Most Dynamic Talent Pool
            </h2>
            
            <p className="text-muted-foreground mb-8 text-sm md:text-base leading-relaxed">
              Africa is now the world's youngest continent, with over 60% of its population under 25. As a tech hub rooted in Nigeria and expanding across the continent, we tap into this vibrant demographic to power cutting-edge digital solutions. With proven ability to build and scale software, we've built a reputation for delivering on complexity with agility. And we're a network deeply rooted in local markets.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4">
              <div>
                <p className="text-3xl md:text-4xl font-bold text-primary">90%</p>
                <p className="text-xs md:text-sm text-muted-foreground mt-1">Young professionals 18-35</p>
              </div>
              <div>
                <p className="text-3xl md:text-4xl font-bold text-primary">50%</p>
                <p className="text-xs md:text-sm text-muted-foreground mt-1">Remote workforce</p>
              </div>
              <div>
                <p className="text-3xl md:text-4xl font-bold text-primary">10+</p>
                <p className="text-xs md:text-sm text-muted-foreground mt-1">Countries active</p>
              </div>
            </div>
          </div>

          {/* Right Image Grid */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-3">
                <div className="aspect-[4/3] rounded-xl overflow-hidden">
                  <img src={teamWorking} alt="Team working" className="w-full h-full object-cover" />
                </div>
                <div className="aspect-square rounded-xl overflow-hidden">
                  <img src={techWorkspace} alt="Tech workspace" className="w-full h-full object-cover" />
                </div>
              </div>
              <div className="pt-8">
                <div className="aspect-[3/4] rounded-xl overflow-hidden">
                  <img src={africanTalent} alt="African tech talent" className="w-full h-full object-cover" />
                </div>
              </div>
            </div>

            {/* Stats Badge */}
            <div className="absolute -top-2 right-0 bg-primary text-primary-foreground rounded-xl px-4 py-3 shadow-lg">
              <p className="text-2xl md:text-3xl font-bold">98%</p>
              <p className="text-xs">Client Satisfaction</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TalentSection;
