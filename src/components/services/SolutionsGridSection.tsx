import Badge from "../Badge";

const SolutionsGridSection = () => {
  return (
    <section className="py-16">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-10">
          <Badge className="mx-auto mb-5">Explore Our Full Suite of Services</Badge>
          
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            Solutions Built for Every Business Need
          </h2>
        </div>

        {/* Grid - 3x2 layout matching Figma */}
        <div className="grid md:grid-cols-3 gap-5 max-w-5xl mx-auto">
          {[1, 2, 3, 4, 5, 6].map((index) => (
            <div
              key={index}
              className="aspect-[4/3] card-placeholder"
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default SolutionsGridSection;
