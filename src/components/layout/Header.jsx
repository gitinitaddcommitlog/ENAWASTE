import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FaBars, FaTimes, FaEnvelope } from 'react-icons/fa';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Partners', path: '/partners' },
    { name: 'Compliance', path: '/compliance' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm shadow-md">
      <nav className="container-custom py-4">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="w-12 h-12 bg-primary-blue rounded-xl flex items-center justify-center 
                          transform group-hover:scale-110 transition-transform duration-300">
              <span className="text-white font-bold text-2xl">E</span>
            </div>
            <span className="text-2xl font-bold text-primary-blue tracking-tight">
              ENAWASTE
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className={`font-medium transition-all duration-300 hover:text-primary-blue relative
                  ${location.pathname === item.path 
                    ? 'text-primary-blue after:absolute after:bottom-[-4px] after:left-0 after:w-full after:h-0.5 after:bg-accent-orange' 
                    : 'text-gray-600 hover:text-primary-blue'
                  }`}
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* Contact Button */}
          <a
            href="mailto:contact@enawaste.com"
            className="hidden md:flex items-center gap-2 bg-accent-orange text-white px-5 py-2.5 
                     rounded-lg font-semibold hover:bg-orange-600 transition-all duration-300 
                     hover:scale-105 hover:shadow-lg"
          >
            <FaEnvelope size={18} />
            <span>Contact Us</span>
          </a>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-gray-700 hover:text-primary-blue"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden mt-4 pb-4 animate-fadeIn">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className="block py-3 text-gray-600 hover:text-primary-blue hover:bg-gray-50 
                         px-4 rounded-lg transition-colors"
                onClick={() => setIsOpen(false)}
              >
                {item.name}
              </Link>
            ))}
            <a
              href="mailto:contact@enawaste.com"
              className="flex items-center justify-center gap-2 bg-accent-orange text-white 
                       mt-4 px-4 py-3 rounded-lg font-semibold hover:bg-orange-600 
                       transition-colors"
            >
              <FaEnvelope size={18} />
              <span>Contact via Gmail</span>
            </a>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;
