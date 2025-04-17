
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  
  const toggleMenu = () => setIsOpen(!isOpen);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <nav className={cn(
      "fixed w-full z-50 transition-all duration-300", 
      scrolled ? "bg-white/95 backdrop-blur-sm py-3 shadow-md" : "bg-transparent py-5"
    )}>
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex justify-between items-center">
          <Link to="/" className="flex items-center">
            <h1 className="text-2xl font-bold text-navy-900">
              <span className="text-gold-500">Elevate</span> Executive
            </h1>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8">
            <NavLink href="#services">Services</NavLink>
            <NavLink href="#process">Process</NavLink>
            <NavLink href="#testimonials">Testimonials</NavLink>
            <NavLink href="#contact">Contact</NavLink>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button 
              onClick={toggleMenu}
              aria-label={isOpen ? "Close Menu" : "Open Menu"}
              className="text-navy-800 hover:text-gold-500 transition-colors"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Menu */}
          <div className={`fixed inset-0 bg-white flex flex-col p-8 z-50 md:hidden transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
            <div className="flex justify-between items-center mb-8">
              <Link to="/" className="flex items-center" onClick={() => setIsOpen(false)}>
                <h1 className="text-2xl font-bold text-navy-900">
                  <span className="text-gold-500">Elevate</span> Executive
                </h1>
              </Link>
              <button 
                onClick={toggleMenu}
                aria-label="Close Menu"
                className="text-navy-800 hover:text-gold-500 transition-colors"
              >
                <X size={24} />
              </button>
            </div>
            <div className="flex flex-col space-y-6">
              <MobileNavLink href="#services" onClick={() => setIsOpen(false)}>Services</MobileNavLink>
              <MobileNavLink href="#process" onClick={() => setIsOpen(false)}>Process</MobileNavLink>
              <MobileNavLink href="#testimonials" onClick={() => setIsOpen(false)}>Testimonials</MobileNavLink>
              <MobileNavLink href="#contact" onClick={() => setIsOpen(false)}>Contact</MobileNavLink>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

const NavLink = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <a 
    href={href}
    className="text-navy-800 hover:text-gold-500 transition-colors font-medium"
  >
    {children}
  </a>
);

const MobileNavLink = ({ 
  href, 
  onClick, 
  children 
}: { 
  href: string; 
  onClick?: () => void;
  children: React.ReactNode;
}) => (
  <a 
    href={href}
    onClick={onClick}
    className="text-navy-800 hover:text-gold-500 transition-colors text-xl font-medium"
  >
    {children}
  </a>
);

export default Navigation;
