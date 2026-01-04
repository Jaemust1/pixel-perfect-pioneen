import { useState } from "react";
import Badge from "../Badge";
import { Plus, X } from "lucide-react";

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(1);

  const faqs = [
    {
      question: "Name Of Question 1",
      answer: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    },
    {
      question: "Name Of Question 2",
      answer: "Answer to Question 2: We provide comprehensive solutions tailored to your business needs, from initial consultation to full deployment and support.",
    },
    {
      question: "Name Of Question 3",
      answer: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    },
    {
      question: "Name Of Question 4",
      answer: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    },
    {
      question: "Name Of Question 5",
      answer: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    },
  ];

  return (
    <section className="py-16">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-3 gap-10">
          {/* Left Side */}
          <div>
            <Badge className="mb-5">FAQ</Badge>
            
            <h2 className="text-3xl md:text-4xl font-bold text-foreground leading-tight">
              Frequently Asked<br />Questions
            </h2>
          </div>

          {/* Right Side - FAQ List */}
          <div className="lg:col-span-2">
            <div className="space-y-0">
              {faqs.map((faq, index) => (
                <div
                  key={index}
                  className="border-b border-border"
                >
                  <button
                    onClick={() => setOpenIndex(openIndex === index ? null : index)}
                    className="w-full flex items-center justify-between py-4 text-left"
                  >
                    <span className="font-medium text-foreground text-sm md:text-base">{faq.question}</span>
                    <div className="w-7 h-7 rounded-full bg-muted flex items-center justify-center flex-shrink-0 ml-4">
                      {openIndex === index ? (
                        <X size={14} className="text-foreground" />
                      ) : (
                        <Plus size={14} className="text-foreground" />
                      )}
                    </div>
                  </button>
                  
                  {openIndex === index && (
                    <div className="pb-4">
                      <p className="text-muted-foreground text-sm">{faq.answer}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
