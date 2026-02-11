import React from 'react';
import { FaOilCan, FaRecycle, FaTruck, FaFlask } from 'react-icons/fa';

const services = [
  {
    icon: <FaOilCan size={32} />,
    title: 'Oil Collection',
    description: 'Efficient and safe collection of waste oil from industrial sites, rigs, and facilities.',
    color: 'from-blue-500 to-blue-600'
  },
  {
    icon: <FaFlask size={32} />,
    title: 'Waste Treatment',
    description: 'Advanced treatment processes to neutralize contaminants and reduce environmental impact.',
    color: 'from-green-500 to-green-600'
  },
  {
    icon: <FaRecycle size={32} />,
    title: 'Recycling & Recovery',
    description: 'State-of-the-art recycling technology to recover valuable resources from waste oil.',
    color: 'from-orange-500 to-orange-600'
  },
  {
    icon: <FaTruck size={32} />,
    title: 'Emergency Response',
    description: '24/7 rapid response team for spills and environmental emergencies.',
    color: 'from-red-500 to-red-600'
  }
];

const ServicesSection = () => {
  return (
    <section id="services" className="section-padding bg-gray-50">
      <div className="container-custom">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-primary-blue mb-4">
            Our Comprehensive Services
          </h2>
          <div className="w-20 h-1 bg-accent-orange mx-auto mb-6"></div>
          <p className="text-lg text-gray-600">
            End-to-end oil waste management solutions tailored to your specific needs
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
                href={`mailto:services@enawaste.com?subject=Inquiry: ${service.title}`}
                className="inline-flex items-center text-accent-orange font-medium 
                         mt-4 hover:text-orange-600 transition-colors group/link"
              >
                Learn More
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
