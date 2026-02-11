import React from 'react';
import { FaEnvelope } from 'react-icons/fa';

const CTASection = () => {
  return (
    <section className="section-padding bg-gradient-to-r from-primary-dark to-primary-blue">
      <div className="container-custom">
        <div className="max-w-3xl mx-auto text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Transform Your Oil Waste Management?
          </h2>
          <p className="text-xl mb-10 text-gray-200">
            Get a free consultation and customized solution for your facility.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="mailto:sales@enawaste.com"
              className="inline-flex items-center justify-center gap-2 bg-accent-orange 
                       text-white px-8 py-4 rounded-lg font-semibold text-lg
                       hover:bg-orange-600 transition-all duration-300 
                       hover:scale-105 hover:shadow-xl"
            >
              <FaEnvelope size={20} />
              Get Free Consultation
            </a>
            <a
              href="mailto:support@enawaste.com"
              className="inline-flex items-center justify-center gap-2 bg-white/10 
                       backdrop-blur-sm text-white px-8 py-4 rounded-lg font-semibold text-lg
                       border-2 border-white/20 hover:bg-white/20 
                       transition-all duration-300"
            >
              Emergency Contact
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
