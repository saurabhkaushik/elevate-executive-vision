
import { Facebook, Instagram, Linkedin, Twitter } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-navy-900 text-white py-12">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <Link to="/" className="flex items-center">
              <h1 className="text-2xl font-bold text-white">
                <span className="text-gold-500">Elevate</span> Executive
              </h1>
            </Link>
            <p className="mt-4 text-gray-400 max-w-xs">
              Transforming executives into exceptional leaders through personalized coaching and proven methodologies.
            </p>
            <div className="flex space-x-4 mt-6">
              <SocialLink href="https://linkedin.com" icon={<Linkedin size={18} />} />
              <SocialLink href="https://twitter.com" icon={<Twitter size={18} />} />
              <SocialLink href="https://facebook.com" icon={<Facebook size={18} />} />
              <SocialLink href="https://instagram.com" icon={<Instagram size={18} />} />
            </div>
          </div>
          
          <div>
            <h3 className="text-lg font-bold mb-4">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <a href="#services" className="text-gray-400 hover:text-gold-500 transition-colors">Services</a>
              </li>
              <li>
                <a href="#process" className="text-gray-400 hover:text-gold-500 transition-colors">Our Process</a>
              </li>
              <li>
                <a href="#testimonials" className="text-gray-400 hover:text-gold-500 transition-colors">Testimonials</a>
              </li>
              <li>
                <a href="#contact" className="text-gray-400 hover:text-gold-500 transition-colors">Contact</a>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-bold mb-4">Services</h3>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-gray-400 hover:text-gold-500 transition-colors">Executive Coaching</a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-gold-500 transition-colors">Leadership Development</a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-gold-500 transition-colors">Team Performance</a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-gold-500 transition-colors">Strategic Planning</a>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-bold mb-4">Contact Us</h3>
            <address className="not-italic text-gray-400 space-y-3">
              <p>123 Leadership Avenue</p>
              <p>Suite 500</p>
              <p>San Francisco, CA 94105</p>
              <p className="mt-4">info@elevateexecutive.com</p>
              <p>(555) 123-4567</p>
            </address>
          </div>
        </div>
        
        <hr className="border-navy-700 my-8" />
        
        <div className="flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            © {currentYear} Elevate Executive Coaching. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="text-gray-400 hover:text-gold-500 text-sm">Privacy Policy</a>
            <a href="#" className="text-gray-400 hover:text-gold-500 text-sm">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

const SocialLink = ({ href, icon }: { href: string; icon: React.ReactNode }) => (
  <a 
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="w-8 h-8 rounded-full bg-navy-700 flex items-center justify-center text-white hover:bg-gold-500 transition-colors"
  >
    {icon}
  </a>
);

export default Footer;
