import React from 'react';
import { FaShieldAlt, FaFileAlt, FaCheckCircle, FaLeaf, FaShip, FaGlobe } from 'react-icons/fa';

const Compliance = () => {
  const regulations = [
    {
      icon: <FaShip size={32} />,
      name: 'MARPOL Annex I',
      description: 'Regulations for the prevention of pollution by oil from ships',
      details: 'Full compliance with oily bilge water discharge standards'
    },
    {
      icon: <FaShip size={32} />,
      name: 'MARPOL Annex IV',
      description: 'Regulations for the prevention of pollution by sewage from ships',
      details: 'Proper handling and disposal of vessel sewage and greywater'
    },
    {
      icon: <FaGlobe size={32} />,
      name: 'IMO Standards',
      description: 'International Maritime Organization requirements',
      details: 'Adherence to global maritime environmental standards'
    },
    {
      icon: <FaLeaf size={32} />,
      name: 'Ghana EPA',
      description: 'Environmental Protection Agency (Ghana)',
      details: 'Licensed and regularly inspected by Ghana EPA'
    },
  ];

  const certifications = [
    {
      name: 'EPA Operating Permit',
      issuer: 'Ghana Environmental Protection Agency',
      number: 'EPA/WASTE/2024/0123',
      validUntil: 'December 2026'
    },
    {
      name: 'ISO 14001:2015',
      issuer: 'International Organization for Standardization',
      number: 'EMS-98765',
      validUntil: 'November 2026'
    },
    {
      name: 'MARPOL Reception Facility',
      issuer: 'Ghana Maritime Authority',
      number: 'MRF/TEMA/024',
      validUntil: 'March 2027'
    },
    {
      name: 'Port Operator License',
      issuer: 'Ghana Ports and Harbours Authority',
      number: 'POL/TEMA/2024/456',
      validUntil: 'December 2025'
    }
  ];

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="bg-primary-blue text-white py-20">
        <div className="container-custom text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Compliance & Certifications</h1>
          <div className="w-20 h-1 bg-accent-orange mx-auto mb-8"></div>
          <p className="text-xl max-w-3xl mx-auto">
            Meeting and exceeding international maritime environmental standards
          </p>
        </div>
      </section>

      {/* Compliance Statement */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <FaShieldAlt size={48} className="text-accent-orange mx-auto mb-6" />
            <h2 className="text-3xl font-bold text-primary-blue mb-6">
              Your Assurance of Compliance
            </h2>
            <p className="text-lg text-gray-700 mb-8">
              Every vessel we service receives complete, legally valid documentation.
              We ensure that your waste disposal meets all international and local
              regulations, protecting you from liability and environmental penalties.
            </p>
          </div>
        </div>
      </section>

      {/* Regulations Grid */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-primary-blue mb-4">
              Regulatory Compliance
            </h2>
            <div className="w-20 h-1 bg-accent-orange mx-auto mb-6"></div>
            <p className="text-lg text-gray-600">
              We operate in full compliance with these key regulations
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {regulations.map((reg, index) => (
              <div key={index} className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="w-16 h-16 bg-primary-blue/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <div className="text-primary-blue">{reg.icon}</div>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-primary-blue mb-2">{reg.name}</h3>
                    <p className="text-gray-600 mb-2">{reg.description}</p>
                    <p className="text-sm text-gray-500">{reg.details}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications Table */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-primary-blue mb-4">
              Our Certifications
            </h2>
            <div className="w-20 h-1 bg-accent-orange mx-auto mb-6"></div>
            <p className="text-lg text-gray-600">
              Current licenses and certifications
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            <table className="w-full">
              <thead className="bg-primary-blue text-white">
                <tr>
                  <th className="px-6 py-4 text-left">Certification</th>
                  <th className="px-6 py-4 text-left">Issuing Body</th>
                  <th className="px-6 py-4 text-left">License Number</th>
                  <th className="px-6 py-4 text-left">Valid Until</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {certifications.map((cert, index) => (
                  <tr key={index} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 font-medium text-primary-blue">{cert.name}</td>
                    <td className="px-6 py-4 text-gray-700">{cert.issuer}</td>
                    <td className="px-6 py-4 text-gray-600">{cert.number}</td>
                    <td className="px-6 py-4">
                      <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm">
                        {cert.validUntil}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-8 p-4 bg-blue-50 rounded-lg text-center">
            <p className="text-gray-700">
              <FaCheckCircle className="inline text-green-600 mr-2" />
              All certifications are current and available for verification upon request
            </p>
          </div>
        </div>
      </section>

      {/* Documentation CTA */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="bg-gradient-to-r from-primary-blue to-primary-green rounded-2xl p-12 text-white text-center">
            <FaFileAlt size={48} className="mx-auto mb-6 opacity-90" />
            <h2 className="text-3xl font-bold mb-4">Need Documentation?</h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
              Request compliance certificates or waste disposal documentation
            </p>
            <a
              href="mailto:compliance@enawaste.com"
              className="inline-flex items-center gap-2 bg-accent-orange text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-orange-600 transition-all duration-300"
            >
              Request Documents
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Compliance;