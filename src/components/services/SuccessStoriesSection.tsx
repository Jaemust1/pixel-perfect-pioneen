import Badge from "../Badge";

interface SuccessStoriesSectionProps {
  title?: string;
  badgeText?: string;
}

const SuccessStoriesSection = ({ 
  title = "Real Success Stories From Our Partners",
  badgeText = "See What Device Built for Clients"
}: SuccessStoriesSectionProps) => {
  return (
    <section className="py-12">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-8">
          <Badge className="mx-auto mb-5">{badgeText}</Badge>
          
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            {title}
          </h2>
        </div>

        {/* Grid - 4 columns matching Figma */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto">
          {[1, 2, 3, 4].map((index) => (
            <div
              key={index}
              className="aspect-[3/4] card-placeholder"
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default SuccessStoriesSection;
