import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-lg' : 'bg-white/95 shadow-md'
        }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-gradient-to-br">
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ4WUOrLIqiiBk3MMmduNAIDywIlZpMwFIjug&s"
                alt="Odisha Police Logo"
                className="w-15 h-15 object-cover rounded-full border-2 border-blue-900"
              />
            </div>
            <div>
              <h1 className="text-xl font-bold text-blue-900">Odisha Police</h1>
              <span className="text-xs text-gray-600">Intelligence Platform</span>
            </div>
          </div>


          <nav className="hidden md:flex items-center gap-8">
            <button onClick={() => scrollToSection('home')} className="text-blue-900 hover:text-amber-600 font-medium transition-colors">
              Home
            </button>
            <button onClick={() => scrollToSection('features')} className="text-blue-900 hover:text-amber-600 font-medium transition-colors">
              Features
            </button>
            <button onClick={() => scrollToSection('mission')} className="text-blue-900 hover:text-amber-600 font-medium transition-colors">
              Mission
            </button>
            <button onClick={() => scrollToSection('videos')} className="text-blue-900 hover:text-amber-600 font-medium transition-colors">
              Videos
            </button>
            <button onClick={() => scrollToSection('contact')} className="text-blue-900 hover:text-amber-600 font-medium transition-colors">
              Contact
            </button>
            <a
              href="http://localhost:3000/login"
              className="px-6 py-2 bg-blue-900 text-white rounded-full hover:bg-amber-600 transition-all duration-300 transform hover:scale-105 shadow-md inline-block text-center"
            >
              Login
            </a>

          </nav>

          <button
            className="md:hidden text-blue-900"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-white border-t"
        >
          <div className="px-4 py-4 space-y-3">
            <button onClick={() => scrollToSection('home')} className="block w-full text-left py-2 text-blue-900 hover:text-amber-600">
              Home
            </button>
            <button onClick={() => scrollToSection('features')} className="block w-full text-left py-2 text-blue-900 hover:text-amber-600">
              Features
            </button>
            <button onClick={() => scrollToSection('mission')} className="block w-full text-left py-2 text-blue-900 hover:text-amber-600">
              Mission
            </button>
            <button onClick={() => scrollToSection('videos')} className="block w-full text-left py-2 text-blue-900 hover:text-amber-600">
              Videos
            </button>
            <button onClick={() => scrollToSection('contact')} className="block w-full text-left py-2 text-blue-900 hover:text-amber-600">
              Contact
            </button>
            <button className="w-full px-6 py-2 bg-blue-900 text-white rounded-full hover:bg-amber-600 transition-all">
              Login
            </button>
          </div>
        </motion.div>
      )}
    </motion.header>
  );
}
