import React from 'react';
import { FaShip, FaWater, FaFlask, FaFileAlt } from 'react-icons/fa';

const services = [
  {
    icon: <FaShip size={32} />,
    title: 'Bilge Water Collection',
    description: 'Safe and compliant collection of oily bilge water from vessels at Tema Port. Fully documented for MARPOL compliance.',
    color: 'from-blue-500 to-blue-600'
  },
  {
    icon: <FaWater size={32} />,
    title: 'Sewage & Greywater',
    description: 'Professional handling of vessel sewage and greywater with complete legal documentation for Ghana Ports Authority.',
    color: 'from-green-500 to-green-600'
  },
  {
    icon: <FaFlask size={32} />,
    title: 'Liquid Waste Processing',
    description: 'Advanced treatment of all liquid waste types to meet international maritime standards and EPA requirements.',
    color: 'from-orange-500 to-orange-600'
  },
  {
    icon: <FaFileAlt size={32} />,
    title: 'Legal Documentation',
    description: 'Complete compliance paperwork for MARPOL, IMO, and Ghana Maritime Authority regulations.',
    color: 'from-red-500 to-red-600'
  }
];

const ServicesSection = () => {
  return (
    <section id="services" className="section-padding bg-gray-50">
      <div className="container-custom">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-primary-blue mb-4">
            Maritime Waste Services at Tema Port
          </h2>
          <div className="w-20 h-1 bg-accent-orange mx-auto mb-6"></div>
          <p className="text-lg text-gray-600">
            Specialized vessel wastewater management for ships calling at Ghana's premier port
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="group bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl 
                       transition-all duration-300 hover:-translate-y-2"
            >
              <div className={`w-16 h-16 bg-gradient-to-br ${service.color} 
                            rounded-xl flex items-center justify-center text-white 
                            mb-4 group-hover:scale-110 transition-transform duration-300`}>
                {service.icon}
              </div>
              <h3 className="text-xl font-semibold text-primary-blue mb-3">
                {service.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {service.description}
              </p>
              <a
                href={`mailto:ops@enawaste.com?subject=Inquiry: ${service.title}`}
                className="inline-flex items-center text-accent-orange font-medium 
                         mt-4 hover:text-orange-600 transition-colors group/link"
              >
                Request Service
                <span className="ml-1 group-hover/link:translate-x-1 transition-transform">→</span>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;