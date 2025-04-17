
import { useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

const Testimonials = () => {
  const testimonials = [
    {
      quote: "Working with Elevate Executive transformed my approach to leadership. I've seen measurable improvements in my team's performance and my ability to navigate complex business challenges.",
      author: "Sarah Johnson",
      title: "CEO, TechVision Inc."
    },
    {
      quote: "The personalized coaching I received helped me transition into my first C-suite role with confidence. Their structured approach and actionable strategies made all the difference.",
      author: "Michael Chen",
      title: "CFO, Global Finance Partners"
    },
    {
      quote: "I was skeptical about executive coaching at first, but the results speak for themselves. My leadership effectiveness scores have improved by 40% according to our internal metrics.",
      author: "Priya Patel",
      title: "COO, NextGen Retail"
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1
    );
  };

  return (
    <section id="testimonials" className="section-padding bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-3xl mx-auto text-center mb-12 md:mb-16">
          <span className="text-gold-500 font-medium">Testimonials</span>
          <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-4 gradient-text">
            What Our Clients Say
          </h2>
          <p className="text-navy-700">
            Hear from executives who have transformed their leadership through our coaching programs.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="relative bg-navy-50 rounded-lg p-8 md:p-12">
            <div className="absolute top-6 left-6">
              <Quote className="w-10 h-10 text-gold-400 opacity-50" />
            </div>
            
            <div className="relative z-10 space-y-6">
              <p className="text-lg md:text-xl text-navy-800 italic">
                "{testimonials[currentIndex].quote}"
              </p>
              <div>
                <p className="font-bold text-navy-900">{testimonials[currentIndex].author}</p>
                <p className="text-navy-600">{testimonials[currentIndex].title}</p>
              </div>
            </div>

            <div className="flex justify-center mt-8 space-x-4">
              <button 
                onClick={prevTestimonial}
                className="p-2 rounded-full border border-navy-200 hover:bg-navy-100 transition-colors"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="w-5 h-5 text-navy-700" />
              </button>
              <div className="flex space-x-2">
                {testimonials.map((_, index) => (
                  <button 
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={`w-2 h-2 rounded-full ${index === currentIndex ? 'bg-gold-500' : 'bg-navy-200'}`}
                    aria-label={`Go to testimonial ${index + 1}`}
                  ></button>
                ))}
              </div>
              <button 
                onClick={nextTestimonial}
                className="p-2 rounded-full border border-navy-200 hover:bg-navy-100 transition-colors"
                aria-label="Next testimonial"
              >
                <ChevronRight className="w-5 h-5 text-navy-700" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
