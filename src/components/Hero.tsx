
import { ArrowRight } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center bg-gradient-to-r from-navy-50 to-white">
      <div 
        className="absolute inset-0 z-0 opacity-10"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='0.2'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      ></div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 animate-fade-in">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight gradient-text">
              Unlock Your Executive Potential
            </h1>
            <p className="text-lg md:text-xl text-navy-700 max-w-xl">
              Transform your leadership abilities with personalized executive coaching that delivers measurable results and career-defining breakthroughs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <a href="#contact" className="button-primary flex items-center justify-center gap-2">
                Schedule a Consultation <ArrowRight size={18} />
              </a>
              <a href="#services" className="button-outline flex items-center justify-center">
                Explore Services
              </a>
            </div>
          </div>

          <div className="relative h-[400px] lg:h-[500px] rounded-lg overflow-hidden shadow-xl animate-fade-in">
            <div className="absolute inset-0 bg-navy-900/70 z-10 flex items-center justify-center">
              <div className="text-center text-white p-6">
                <span className="text-gold-400 font-medium block mb-2">Success Metric</span>
                <h3 className="text-3xl md:text-4xl font-bold mb-4">94%</h3>
                <p className="text-sm md:text-base">of our clients report significant improvement in leadership effectiveness within 6 months</p>
              </div>
            </div>
            <img 
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8" 
              alt="Executives in a meeting" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 hidden md:flex items-center flex-col gap-2">
          <span className="text-navy-600 text-sm">Scroll to explore</span>
          <div className="w-6 h-10 rounded-full border-2 border-navy-600 flex items-start justify-center p-1">
            <div className="w-1.5 h-1.5 bg-navy-600 rounded-full animate-bounce"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
