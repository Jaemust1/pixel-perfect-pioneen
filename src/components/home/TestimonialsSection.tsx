import Badge from "../Badge";
import { Star } from "lucide-react";

const TestimonialsSection = () => {
  const testimonials = [
    {
      id: 1,
      rating: 5,
      text: "Working with ABC InfoMed transformed our entire digital presence. Their team's ability to understand our needs is truly exceptional.",
      author: "Samuel Okoro",
      role: "Founder, FinFlow Solutions",
    },
    {
      id: 2,
      rating: 5,
      text: "Incredible experience! The level of detail, responsiveness, and professionalism we've received is unmatched.",
      author: "Blessing Olawale",
      role: "Head of Tech, VeloTech",
    },
    {
      id: 3,
      rating: 5,
      text: "From MVP to full-scale deployment, ABC InfoMed has been an invaluable partner in our digital transformation journey.",
      author: "Samuel Okoro",
      role: "CTO, Cloud Innovations",
    },
  ];

  return (
    <section className="py-16 section-gray">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
            Trusted by Innovations
          </h2>
          
          <p className="text-muted-foreground max-w-xl mx-auto text-sm md:text-base">
            Join hundreds of businesses that have successfully transformed their operations with our expertise.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-5 max-w-5xl mx-auto">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-card rounded-xl p-5 border border-border"
            >
              {/* Stars */}
              <div className="flex gap-0.5 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={14} className="fill-star-gold text-star-gold" />
                ))}
              </div>

              {/* Quote */}
              <p className="text-foreground mb-5 text-sm leading-relaxed">
                "{testimonial.text}"
              </p>

              {/* Author */}
              <div>
                <p className="font-semibold text-foreground text-sm">{testimonial.author}</p>
                <p className="text-xs text-muted-foreground">{testimonial.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
