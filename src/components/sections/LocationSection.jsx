import React from 'react';
import { FaMapMarkerAlt, FaShip, FaClock, FaPhone } from 'react-icons/fa';

const LocationSection = () => {
  return (
    <section className="section-padding bg-gray-50">
      <div className="container-custom">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-primary-blue mb-4">
            Strategically Located at Tema Port
          </h2>
          <div className="w-20 h-1 bg-accent-orange mx-auto mb-6"></div>
          <p className="text-lg text-gray-600">
            Direct port access for quick and efficient vessel wastewater management
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Map/Image Placeholder */}
          <div className="bg-primary-blue/5 rounded-2xl h-96 flex items-center justify-center border-2 border-primary-blue/20">
            <div className="text-center p-8">
              <FaMapMarkerAlt size={64} className="text-accent-orange mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-primary-blue mb-2">Tema Port, Ghana</h3>
              <p className="text-gray-600 mb-4">Meridian Port Services • Terminal 3</p>
              <div className="bg-white p-4 rounded-lg shadow-sm">
                <p className="text-sm text-gray-500">GPS Coordinates:</p>
                <p className="text-primary-blue font-mono">5.6389° N, 0.0000° E</p>
              </div>
            </div>
          </div>

          {/* Location Details */}
          <div className="space-y-6">
            <div className="flex gap-4">
              <div className="w-12 h-12 bg-primary-blue/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <FaShip className="text-primary-blue" size={24} />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-primary-blue mb-2">Direct Port Access</h3>
                <p className="text-gray-600">
                  Located within the port precinct for immediate response to vessel calls. 
                  We meet you at the dock.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-12 h-12 bg-primary-blue/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <FaClock className="text-primary-blue" size={24} />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-primary-blue mb-2">24/7 Availability</h3>
                <p className="text-gray-600">
                  Round-the-clock service for vessels arriving at any time. 
                  No delays, no waiting.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-12 h-12 bg-primary-blue/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <FaPhone className="text-primary-blue" size={24} />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-primary-blue mb-2">Emergency Contact</h3>
                <p className="text-gray-600 mb-2">
                  24/7 Emergency Line:
                </p>
                <a href="tel:+233244123456" className="text-accent-orange font-semibold hover:underline">
                  +233 (0)24 412 3456
                </a>
              </div>
            </div>

            <div className="bg-accent-orange/10 p-6 rounded-xl mt-4">
              <p className="text-gray-700 italic">
                "Serving all vessels calling at Tema Port with compliant waste management solutions"
              </p>
            </div>

            <a
              href="mailto:ops@enawaste.com"
              className="inline-flex items-center gap-2 bg-primary-blue text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-800 transition-all duration-300 mt-4"
            >
              <FaMapMarkerAlt size={18} />
              Schedule Port Call
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LocationSection;