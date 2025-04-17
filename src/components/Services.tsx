
import { 
  Award, 
  Briefcase, 
  Building, 
  GraduationCap, 
  LineChart, 
  Users 
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const Services = () => {
  const services = [
    {
      title: "Executive Leadership Development",
      description: "Personalized coaching to enhance your leadership style, decision-making abilities, and executive presence.",
      icon: <Award className="w-8 h-8 text-gold-500" />
    },
    {
      title: "Strategic Decision Making",
      description: "Learn frameworks to make critical decisions with confidence and clarity, even in times of uncertainty.",
      icon: <Briefcase className="w-8 h-8 text-gold-500" />
    },
    {
      title: "Team Performance Optimization",
      description: "Enhance your ability to build, lead, and inspire high-performing teams that deliver exceptional results.",
      icon: <Users className="w-8 h-8 text-gold-500" />
    },
    {
      title: "Organizational Management",
      description: "Develop strategies to navigate complex organizational dynamics and drive meaningful change.",
      icon: <Building className="w-8 h-8 text-gold-500" />
    },
    {
      title: "Leadership Transition Support",
      description: "Prepare for and successfully navigate new leadership roles, whether it's your first C-suite position or a new challenge.",
      icon: <GraduationCap className="w-8 h-8 text-gold-500" />
    },
    {
      title: "Performance & Results Coaching",
      description: "Set ambitious but achievable goals and develop action plans to reach them with measured success.",
      icon: <LineChart className="w-8 h-8 text-gold-500" />
    }
  ];

  return (
    <section id="services" className="section-padding bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-3xl mx-auto text-center mb-12 md:mb-16">
          <span className="text-gold-500 font-medium">Our Services</span>
          <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-4 gradient-text">
            Specialized Executive Coaching Services
          </h2>
          <p className="text-navy-700">
            Customized solutions designed to address the unique challenges faced by today's executive leaders.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {services.map((service, index) => (
            <Card key={index} className="border border-gray-100 hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-6 space-y-4">
                <div className="mb-4">{service.icon}</div>
                <h3 className="text-xl font-bold text-navy-800">{service.title}</h3>
                <p className="text-navy-600">{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <div className="mt-12 md:mt-16 text-center">
          <a href="#contact" className="button-primary inline-flex items-center gap-2">
            Discuss Your Leadership Goals
          </a>
        </div>
      </div>
    </section>
  );
};

export default Services;
