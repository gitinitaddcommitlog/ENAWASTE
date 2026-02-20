import React from 'react';
import { FaShip, FaUsers, FaLeaf, FaAward, FaMapMarkerAlt } from 'react-icons/fa';

const About = () => {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="bg-primary-blue text-white py-20">
        <div className="container-custom text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">About Enawaste</h1>
          <div className="w-20 h-1 bg-accent-orange mx-auto mb-8"></div>
          <p className="text-xl max-w-3xl mx-auto">
            Ghana's trusted partner for vessel wastewater management at Tema Port
          </p>
        </div>
      </section>

      {/* Company Story */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-primary-blue mb-6">
                Our Story
              </h2>
              <div className="w-20 h-1 bg-accent-orange mb-6"></div>
              <p className="text-gray-700 mb-4 leading-relaxed">
                Enawaste was founded to address a critical need at Tema Port: proper management of vessel wastewater. As maritime traffic increased at Ghana's premier port, so did the need for compliant, professional waste handling services.
              </p>
              <p className="text-gray-700 mb-4 leading-relaxed">
                Today, we operate a fully licensed facility within the port precinct, providing seamless collection, processing, and documentation of bilge water, sewage, and greywater from ships of all sizes.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Our team of marine environmental specialists ensures that every vessel calling at Tema Port can meet strict international and Ghanaian maritime pollution regulations with confidence.
              </p>
            </div>
            <div className="bg-gray-100 rounded-2xl h-96 flex items-center justify-center">
              <div className="text-center p-8">
                <FaMapMarkerAlt size={64} className="text-primary-blue mx-auto mb-4 opacity-50" />
                <p className="text-gray-500">Tema Port Facility</p>
                <p className="text-gray-400 text-sm mt-2">(Photo coming soon)</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-primary-blue mb-4">
              Our Values
            </h2>
            <div className="w-20 h-1 bg-accent-orange mx-auto mb-6"></div>
            <p className="text-lg text-gray-600">
              What drives us every day
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-lg text-center">
              <div className="w-16 h-16 bg-primary-blue/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaShip className="text-primary-blue" size={28} />
              </div>
              <h3 className="text-xl font-semibold text-primary-blue mb-2">Maritime Focus</h3>
              <p className="text-gray-600">Specialized exclusively in vessel waste management</p>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-lg text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaLeaf className="text-green-600" size={28} />
              </div>
              <h3 className="text-xl font-semibold text-primary-blue mb-2">Environmental Care</h3>
              <p className="text-gray-600">Protecting Ghana's marine environment</p>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-lg text-center">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaAward className="text-orange-600" size={28} />
              </div>
              <h3 className="text-xl font-semibold text-primary-blue mb-2">Full Compliance</h3>
              <p className="text-gray-600">Meeting all MARPOL and EPA requirements</p>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-lg text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaUsers className="text-blue-600" size={28} />
              </div>
              <h3 className="text-xl font-semibold text-primary-blue mb-2">Experienced Team</h3>
              <p className="text-gray-600">15+ years serving Tema Port</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary-blue text-white py-16">
        <div className="container-custom text-center">
          <h2 className="text-3xl font-bold mb-6">Ready to work with us?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
            Contact our team to discuss your vessel's waste management needs at Tema Port
          </p>
          <a
            href="mailto:info@enawaste.com"
            className="inline-flex items-center gap-2 bg-accent-orange text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-orange-600 transition-all duration-300"
          >
            Contact Us
          </a>
        </div>
      </section>
    </div>
  );
};

export default About;