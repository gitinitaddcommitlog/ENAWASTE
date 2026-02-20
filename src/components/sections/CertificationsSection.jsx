import React from 'react';
import { FaShieldAlt, FaLeaf, FaFileSignature, FaCheckCircle } from 'react-icons/fa';

const CertificationsSection = () => {
  const certifications = [
    {
      icon: <FaShieldAlt size={32} />,
      name: 'MARPOL Compliant',
      description: 'International Convention for the Prevention of Pollution from Ships',
      standard: 'Annex I & IV'
    },
    {
      icon: <FaLeaf size={32} />,
      name: 'Ghana EPA Approved',
      description: 'Licensed by Ghana Environmental Protection Agency',
      standard: 'EPA/WASTE/2024'
    },
    {
      icon: <FaFileSignature size={32} />,
      name: 'ISO 14001:2015',
      description: 'Environmental Management System Certified',
      standard: 'EMS-98765'
    },
    {
      icon: <FaCheckCircle size={32} />,
      name: 'GPHA Licensed',
      description: 'Ghana Ports and Harbours Authority Approved Operator',
      standard: 'POL/TEMA/2024'
    }
  ];

  return (
    <section className="section-padding">
      <div className="container-custom">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-primary-blue mb-4">
            Certified & Compliant
          </h2>
          <div className="w-20 h-1 bg-accent-orange mx-auto mb-6"></div>
          <p className="text-lg text-gray-600">
            Fully licensed to handle vessel waste in accordance with international and Ghanaian regulations
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {certifications.map((cert, index) => (
            <div key={index} className="text-center p-6 border border-gray-200 rounded-xl hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <div className="w-16 h-16 bg-primary-blue/10 rounded-full flex items-center justify-center mx-auto mb-4 text-primary-blue">
                {cert.icon}
              </div>
              <h3 className="text-xl font-semibold text-primary-blue mb-2">{cert.name}</h3>
              <p className="text-gray-600 text-sm mb-3">{cert.description}</p>
              <span className="inline-block bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-semibold">
                {cert.standard}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <a
            href="/compliance"
            className="inline-flex items-center gap-2 text-primary-blue font-semibold hover:text-accent-orange transition-colors"
          >
            View All Certifications
            <span>→</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default CertificationsSection;