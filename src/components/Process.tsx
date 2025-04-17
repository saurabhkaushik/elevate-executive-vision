
import { Card, CardContent } from "@/components/ui/card";

const Process = () => {
  const steps = [
    {
      number: "01",
      title: "Discovery & Assessment",
      description: "We begin with a comprehensive assessment of your current leadership style, strengths, and areas for growth. This includes 360° feedback and leadership assessments."
    },
    {
      number: "02",
      title: "Goal Setting",
      description: "Together, we establish clear, measurable goals that align with your personal aspirations and organizational objectives. We identify specific competencies to develop."
    },
    {
      number: "03",
      title: "Customized Development Plan",
      description: "We create a personalized coaching plan with targeted strategies, tools, and frameworks specifically designed for your unique challenges and goals."
    },
    {
      number: "04",
      title: "Implementation & Practice",
      description: "Through regular coaching sessions, you'll implement new approaches, receive feedback, and refine your leadership skills in real-world scenarios."
    },
    {
      number: "05",
      title: "Measurement & Reflection",
      description: "We continuously measure progress against established goals, gathering feedback and making adjustments to ensure meaningful development."
    }
  ];

  return (
    <section id="process" className="section-padding bg-navy-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-3xl mx-auto text-center mb-12 md:mb-16">
          <span className="text-gold-500 font-medium">Our Process</span>
          <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-4 gradient-text">
            The Executive Coaching Journey
          </h2>
          <p className="text-navy-700">
            Our structured approach ensures measurable growth and sustainable leadership development.
          </p>
        </div>

        <div className="space-y-8 md:space-y-12 max-w-4xl mx-auto">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              <Card className={`border-l-4 ${index % 2 === 0 ? 'border-l-navy-800' : 'border-l-gold-500'}`}>
                <CardContent className="p-6 md:p-8">
                  <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-8">
                    <div className="flex-shrink-0">
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-bold ${index % 2 === 0 ? 'bg-navy-800' : 'bg-gold-500'}`}>
                        {step.number}
                      </div>
                    </div>
                    <div>
                      <h3 className="text-xl md:text-2xl font-bold text-navy-800 mb-2">{step.title}</h3>
                      <p className="text-navy-600">{step.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              {index < steps.length - 1 && (
                <div className="absolute left-6 top-full h-8 w-0.5 bg-gray-200"></div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;
