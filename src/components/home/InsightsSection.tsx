import Badge from "../Badge";
import insight1 from "@/assets/insight-1.jpg";
import insight2 from "@/assets/insight-2.jpg";
import insight3 from "@/assets/insight-3.jpg";
import insight4 from "@/assets/insight-4.jpg";

const InsightsSection = () => {
  const insights = [
    { id: 1, image: insight1, alt: "Digital technology network" },
    { id: 2, image: insight2, alt: "AI and machine learning" },
    { id: 3, image: insight3, alt: "Cloud computing" },
    { id: 4, image: insight4, alt: "Mobile app development" },
  ];

  return (
    <section className="py-16 section-gray">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-10">
          <Badge className="mx-auto mb-5">Early Bytes Insights</Badge>
          
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 max-w-2xl mx-auto leading-tight">
            Cutting Through the Hype: Insights for Your Next Leap
          </h2>
          
          <p className="text-muted-foreground max-w-xl mx-auto text-sm md:text-base">
            Explore our bite-sized analyses on technology, market trends, and maximizing returns.
          </p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {insights.map((insight) => (
            <div key={insight.id} className="insight-card aspect-[4/5]">
              <img
                src={insight.image}
                alt={insight.alt}
                className="w-full h-full object-cover rounded-2xl"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default InsightsSection;
