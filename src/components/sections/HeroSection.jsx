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
            <span className="text-sm font-medium">Tema Port • Ghana</span>
          </div>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
            Vessel Wastewater Management at{' '}
            <span className="text-accent-yellow">Tema Port</span>
          </h1>
          
          <p className="text-lg md:text-xl text-gray-200 mb-10 max-w-2xl mx-auto">
            Professional collection, processing, and documentation of bilge water, 
            sewage, and greywater for ships calling at Ghana's premier port.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="mailto:ops@enawaste.com"
              className="inline-flex items-center justify-center gap-2 bg-accent-orange 
                       text-white px-8 py-4 rounded-lg font-semibold text-lg
                       hover:bg-orange-600 transition-all duration-300 
                       hover:scale-105 hover:shadow-xl"
            >
              <FaEnvelope size={20} />
              Schedule Port Call
            </a>
            <a
              href="#services"
              className="inline-flex items-center justify-center gap-2 bg-white/10 
                       backdrop-blur-sm text-white px-8 py-4 rounded-lg font-semibold text-lg
                       border-2 border-white/20 hover:bg-white/20 
                       transition-all duration-300"
            >
              Our Services
            </a>
          </div>

          <div className="mt-16 pt-8 border-t border-white/20">
            <p className="text-sm uppercase tracking-wider text-gray-300 mb-4">
              Fully Compliant With
            </p>
            <div className="flex flex-wrap justify-center gap-6 items-center">
              <span className="bg-white/10 px-4 py-2 rounded-lg text-sm">MARPOL</span>
              <span className="bg-white/10 px-4 py-2 rounded-lg text-sm">IMO</span>
              <span className="bg-white/10 px-4 py-2 rounded-lg text-sm">Ghana EPA</span>
              <span className="bg-white/10 px-4 py-2 rounded-lg text-sm">GPHA</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;