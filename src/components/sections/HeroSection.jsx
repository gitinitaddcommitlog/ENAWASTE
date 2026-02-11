import React from 'react';
import { FaEnvelope } from 'react-icons/fa';

const HeroSection = () => {
  return (
    <section className="relative bg-gradient-to-br from-primary-blue via-primary-dark to-primary-green text-white">
      <div className="absolute inset-0 bg-black/20"></div>
      <div className="container-custom relative py-20 md:py-28 lg:py-32">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm 
                        px-4 py-2 rounded-full mb-6">
            <span className="w-2 h-2 bg-accent-yellow rounded-full animate-pulse"></span>
            <span className="text-sm font-medium">Trusted by Industry Leaders</span>
          </div>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
            Sustainable Oil Waste Management{' '}
            <span className="text-accent-yellow">Solutions</span>
          </h1>
          
          <p className="text-lg md:text-xl text-gray-200 mb-10 max-w-2xl mx-auto">
            Partner with Enawaste for compliant, efficient, and environmentally responsible 
            oil waste management. 1000+ successful projects, 99% compliance rate.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="mailto:partnerships@enawaste.com"
              className="inline-flex items-center justify-center gap-2 bg-accent-orange 
                       text-white px-8 py-4 rounded-lg font-semibold text-lg
                       hover:bg-orange-600 transition-all duration-300 
                       hover:scale-105 hover:shadow-xl"
            >
              <FaEnvelope size={20} />
              Partner With Us
            </a>
            <a
              href="#services"
              className="inline-flex items-center justify-center gap-2 bg-white/10 
                       backdrop-blur-sm text-white px-8 py-4 rounded-lg font-semibold text-lg
                       border-2 border-white/20 hover:bg-white/20 
                       transition-all duration-300"
            >
              Explore Services
            </a>
          </div>

          {/* Trust Badges */}
          <div className="mt-16 pt-8 border-t border-white/20">
            <p className="text-sm uppercase tracking-wider text-gray-300 mb-6">
              Certified & Compliant With
            </p>
            <div className="flex flex-wrap justify-center gap-6 items-center">
              <span className="bg-white/10 px-4 py-2 rounded-lg text-sm">EPA</span>
              <span className="bg-white/10 px-4 py-2 rounded-lg text-sm">ISO 14001</span>
              <span className="bg-white/10 px-4 py-2 rounded-lg text-sm">OSHA</span>
              <span className="bg-white/10 px-4 py-2 rounded-lg text-sm">RCRA</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
