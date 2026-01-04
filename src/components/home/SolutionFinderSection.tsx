import { useState } from "react";
import Badge from "../Badge";
import { Link } from "react-router-dom";

const SolutionFinderSection = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);

  const questions = [
    {
      question: "What stage is your business currently at?",
      options: [
        "Just an idea / Very early",
        "Early-stage startup",
        "Growing business",
        "Established enterprise",
      ],
    },
  ];

  const handleOptionSelect = (option: string) => {
    setSelectedOption(option);
  };

  return (
    <section className="py-16">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-10">
          <Badge className="mx-auto mb-5">Digital Strategy and Tailored Results</Badge>
          
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Find Your Perfect Solution
          </h2>
          
          <p className="text-muted-foreground max-w-2xl mx-auto text-sm md:text-base">
            Answer a few quick questions to help us understand your needs, and we'll recommend the perfect solution for your business and specific needs.
          </p>
        </div>

        {/* Question Card */}
        <div className="max-w-xl mx-auto">
          <div className="bg-card rounded-2xl border border-border p-6 md:p-8">
            {/* Progress */}
            <div className="flex items-center justify-between mb-5">
              <span className="text-sm text-muted-foreground">
                Question {currentStep + 1}/{questions.length}
              </span>
              <div className="flex gap-1">
                {[1, 2, 3].map((_, index) => (
                  <div
                    key={index}
                    className={`w-8 h-1 rounded-full ${
                      index <= currentStep ? "bg-primary" : "bg-muted"
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Question */}
            <h3 className="text-lg font-semibold text-foreground mb-5">
              {questions[currentStep].question}
            </h3>

            {/* Options */}
            <div className="space-y-2.5 mb-6">
              {questions[currentStep].options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => handleOptionSelect(option)}
                  className={`w-full text-left px-4 py-3 rounded-lg border transition-all duration-200 ${
                    selectedOption === option
                      ? "border-primary bg-primary/5"
                      : "border-border hover:border-primary/50"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-4 h-4 rounded-full border-2 flex items-center justify-center transition-colors ${
                        selectedOption === option
                          ? "border-primary"
                          : "border-muted-foreground/50"
                      }`}
                    >
                      {selectedOption === option && (
                        <div className="w-2 h-2 rounded-full bg-primary" />
                      )}
                    </div>
                    <span className="text-sm text-foreground">{option}</span>
                  </div>
                </button>
              ))}
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-between">
              <button className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
                ← Back
              </button>
              <Link to="/contact" className="btn-primary text-sm px-5 py-2.5">
                Next →
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Badge */}
        <div className="text-center mt-8">
          <Badge className="mx-auto">Empowering startups with personalized growth strategies</Badge>
        </div>
      </div>
    </section>
  );
};

export default SolutionFinderSection;
