import React from 'react';
import { FaShip, FaWater, FaFlask, FaFileAlt, FaClock, FaCheckCircle } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const Services = () => {
  const detailedServices = [
    {
      icon: <FaShip size={40} />,
      title: 'Bilge Water Collection',
      description: 'Complete bilge water management for all vessel types.',
      details: [
        'Oily water separation and collection',
        'MARPOL Annex I compliant documentation',
        '24/7 availability for arriving vessels',
        'Certified reception facilities'
      ]
    },
    {
      icon: <FaWater size={40} />,
      title: 'Sewage & Greywater',
      description: 'Professional handling of all vessel sanitary waste.',
      details: [
        'Black water (sewage) collection',
        'Greywater (sinks, showers) processing',
        'MARPOL Annex IV compliance',
        'Discharge certificates provided'
      ]
    },
    {
      icon: <FaFlask size={40} />,
      title: 'Liquid Waste Processing',
      description: 'Advanced treatment for all liquid waste streams.',
      details: [
        'Chemical waste handling',
        'Oily sludge processing',
        'Wastewater treatment',
        'Environmental compliance guaranteed'
      ]
    },
    {
      icon: <FaFileAlt size={40} />,
      title: 'Legal Documentation',
      description: 'Complete paperwork for regulatory compliance.',
      details: [
        'MARPOL waste delivery receipts',
        'Ghana EPA documentation',
        'Port authority records',
        'Digital and physical copies'
      ]
    }
  ];

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="bg-primary-blue text-white py-20">
        <div className="container-custom text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Services</h1>
          <div className="w-20 h-1 bg-accent-orange mx-auto mb-8"></div>
          <p className="text-xl max-w-3xl mx-auto">
            Comprehensive vessel wastewater management at Tema Port
          </p>
        </div>
      </section>

      {/* Introduction */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom text-center max-w-3xl">
          <h2 className="text-3xl font-bold text-primary-blue mb-6">
            Complete Maritime Waste Solutions
          </h2>
          <p className="text-lg text-gray-700 mb-8">
            From bilge water to sewage, we handle all vessel wastewater streams with 
            full compliance to international and local regulations. Our Tema Port facility 
            is equipped to serve vessels of any size, 24 hours a day.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <div className="flex items-center gap-2 bg-green-100 text-green-700 px-4 py-2 rounded-full">
              <FaCheckCircle />
              <span>MARPOL Compliant</span>
            </div>
            <div className="flex items-center gap-2 bg-green-100 text-green-700 px-4 py-2 rounded-full">
              <FaCheckCircle />
              <span>EPA Approved</span>
            </div>
            <div className="flex items-center gap-2 bg-green-100 text-green-700 px-4 py-2 rounded-full">
              <FaCheckCircle />
              <span>24/7 Available</span>
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Services */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {detailedServices.map((service, index) => (
              <div key={index} className="bg-white border border-gray-200 rounded-2xl p-8 hover:shadow-xl transition-shadow">
                <div className="w-20 h-20 bg-primary-blue/10 rounded-2xl flex items-center justify-center text-primary-blue mb-6">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold text-primary-blue mb-3">{service.title}</h3>
                <p className="text-gray-600 mb-4">{service.description}</p>
                <ul className="space-y-2 mb-6">
                  {service.details.map((detail, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-gray-600">
                      <FaCheckCircle className="text-accent-orange mt-1 flex-shrink-0" size={16} />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href={`mailto:ops@enawaste.com?subject=Inquiry: ${service.title}`}
                  className="inline-flex items-center text-accent-orange font-semibold hover:text-orange-600 transition-colors"
                >
                  Request This Service
                  <span className="ml-2">→</span>
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-primary-blue mb-4">
              How It Works
            </h2>
            <div className="w-20 h-1 bg-accent-orange mx-auto mb-6"></div>
            <p className="text-lg text-gray-600">
              Simple, compliant process for vessel waste disposal
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-blue rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">1</div>
              <h3 className="text-xl font-semibold text-primary-blue mb-2">Contact Us</h3>
              <p className="text-gray-600">Call or email to schedule your port call</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-blue rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">2</div>
              <h3 className="text-xl font-semibold text-primary-blue mb-2">Vessel Arrival</h3>
              <p className="text-gray-600">Our team meets you at the dock</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-blue rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">3</div>
              <h3 className="text-xl font-semibold text-primary-blue mb-2">Waste Collection</h3>
              <p className="text-gray-600">Safe transfer of all wastewater</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-blue rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">4</div>
              <h3 className="text-xl font-semibold text-primary-blue mb-2">Documentation</h3>
              <p className="text-gray-600">Receive compliance certificates</p>
            </div>
          </div>
        </div>
      </section>

      {/* Emergency CTA */}
      <section className="bg-accent-orange text-white py-16">
        <div className="container-custom text-center">
          <FaClock size={48} className="mx-auto mb-6 opacity-90" />
          <h2 className="text-3xl font-bold mb-4">24/7 Emergency Response</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
            Immediate assistance for urgent waste disposal needs
          </p>
          <a
            href="mailto:emergency@enawaste.com"
            className="inline-flex items-center gap-2 bg-white text-accent-orange px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-all duration-300"
          >
            Contact Emergency Team
          </a>
        </div>
      </section>
    </div>
  );
};

export default Services;