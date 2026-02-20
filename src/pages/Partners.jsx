import React from 'react';
import { FaShip, FaIndustry, FaHandshake, FaGlobeAfrica } from 'react-icons/fa';

const Partners = () => {
  // You can replace these with actual partner names later
  const shippingLines = [
    { name: 'Maersk Line', description: 'Regular client since 2020' },
    { name: 'MSC', description: 'Container vessel operator' },
    { name: 'CMA CGM', description: 'Container shipping line' },
    { name: 'Grimaldi Lines', description: 'Ro-Ro vessel operator' },
  ];

  const portAuthorities = [
    { name: 'Tema Port Authority', description: 'Licensed waste handler' },
    { name: 'Ghana Ports and Harbours Authority', description: 'Official partner' },
    { name: 'Meridian Port Services', description: 'Terminal 3 operator' },
  ];

  const industryPartners = [
    { name: 'Ghana Maritime Authority', description: 'Regulatory partner' },
    { name: 'Environmental Protection Agency', description: 'Compliance partner' },
    { name: 'International Maritime Organization', description: 'Standards compliance' },
  ];

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="bg-primary-blue text-white py-20">
        <div className="container-custom text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Partners</h1>
          <div className="w-20 h-1 bg-accent-orange mx-auto mb-8"></div>
          <p className="text-xl max-w-3xl mx-auto">
            Trusted by leading maritime organizations at Tema Port and beyond
          </p>
        </div>
      </section>

      {/* Trust Statement */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <FaHandshake size={48} className="text-accent-orange mx-auto mb-6" />
            <h2 className="text-3xl font-bold text-primary-blue mb-6">
              Built on Trust and Reliability
            </h2>
            <p className="text-lg text-gray-700 mb-8">
              We're proud to serve as the preferred waste management partner for vessel operators,
              port authorities, and maritime organizations operating at Tema Port.
            </p>
          </div>
        </div>
      </section>

      {/* Shipping Lines */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="flex items-center gap-4 mb-8">
            <FaShip size={32} className="text-primary-blue" />
            <h2 className="text-3xl font-bold text-primary-blue">Shipping Lines</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {shippingLines.map((partner, index) => (
              <div key={index} className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-shadow">
                <div className="w-16 h-16 bg-primary-blue/10 rounded-full flex items-center justify-center mb-4">
                  <span className="text-primary-blue font-bold text-xl">{partner.name.charAt(0)}</span>
                </div>
                <h3 className="text-xl font-semibold text-primary-blue mb-2">{partner.name}</h3>
                <p className="text-gray-600 text-sm">{partner.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Port Authorities */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="flex items-center gap-4 mb-8">
            <FaIndustry size={32} className="text-primary-blue" />
            <h2 className="text-3xl font-bold text-primary-blue">Port Authorities</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {portAuthorities.map((partner, index) => (
              <div key={index} className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-shadow">
                <div className="w-16 h-16 bg-primary-blue/10 rounded-full flex items-center justify-center mb-4">
                  <span className="text-primary-blue font-bold text-xl">{partner.name.charAt(0)}</span>
                </div>
                <h3 className="text-xl font-semibold text-primary-blue mb-2">{partner.name}</h3>
                <p className="text-gray-600 text-sm">{partner.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industry Partners */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="flex items-center gap-4 mb-8">
            <FaGlobeAfrica size={32} className="text-primary-blue" />
            <h2 className="text-3xl font-bold text-primary-blue">Industry & Regulatory</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {industryPartners.map((partner, index) => (
              <div key={index} className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-shadow">
                <div className="w-16 h-16 bg-primary-blue/10 rounded-full flex items-center justify-center mb-4">
                  <span className="text-primary-blue font-bold text-xl">{partner.name.charAt(0)}</span>
                </div>
                <h3 className="text-xl font-semibold text-primary-blue mb-2">{partner.name}</h3>
                <p className="text-gray-600 text-sm">{partner.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Become a Partner CTA */}
      <section className="bg-accent-orange text-white py-16">
        <div className="container-custom text-center">
          <h2 className="text-3xl font-bold mb-6">Become a Partner</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
            Join the trusted maritime organizations working with Enawaste at Tema Port
          </p>
          <a
            href="mailto:partnerships@enawaste.com"
            className="inline-flex items-center gap-2 bg-white text-accent-orange px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-all duration-300"
          >
            <FaHandshake size={20} />
            Inquire About Partnerships
          </a>
        </div>
      </section>
    </div>
  );
};

export default Partners;