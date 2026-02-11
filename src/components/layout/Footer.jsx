import { Link } from 'react-router-dom';
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaLinkedin, FaTwitter } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-primary-dark text-white">
      <div className="container-custom section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
                <span className="text-primary-blue font-bold text-xl">E</span>
              </div>
              <span className="text-2xl font-bold">ENAWASTE</span>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed">
              Leading provider of sustainable oil waste management solutions, 
              committed to environmental responsibility and regulatory compliance.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-gray-300">
              <li>
                <Link to="/about" className="hover:text-white hover:translate-x-2 inline-block transition">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-white hover:translate-x-2 inline-block transition">
                  Our Services
                </Link>
              </li>
              <li>
                <Link to="/partners" className="hover:text-white hover:translate-x-2 inline-block transition">
                  Partners
                </Link>
              </li>
              <li>
                <Link to="/compliance" className="hover:text-white hover:translate-x-2 inline-block transition">
                  Compliance
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white hover:translate-x-2 inline-block transition">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Our Services</h3>
            <ul className="space-y-2 text-gray-300">
              <li>Oil Collection & Transport</li>
              <li>Waste Treatment</li>
              <li>Recycling & Recovery</li>
              <li>Emergency Response</li>
              <li>Waste Disposal</li>
              <li>Consulting Services</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-3 text-gray-300">
              <li className="flex items-start gap-3">
                <FaEnvelope className="mt-1 flex-shrink-0" />
                <a href="mailto:contact@enawaste.com" className="hover:text-white break-all">
                  contact@enawaste.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <FaPhone className="mt-1 flex-shrink-0" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-start gap-3">
                <FaMapMarkerAlt className="mt-1 flex-shrink-0" />
                <span>123 Industry Way, Houston, TX 77001</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 mt-12 pt-8 flex flex-col md:flex-row 
                      justify-between items-center text-gray-400 text-sm">
          <p>© {new Date().getFullYear()} Enawaste. All rights reserved.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition">Privacy Policy</a>
            <a href="#" className="hover:text-white transition">Terms of Service</a>
            <a href="#" className="hover:text-white transition">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
