import React from 'react';
import { FaShip, FaFileAlt, FaClock, FaAward } from 'react-icons/fa';

const stats = [
  {
    icon: <FaShip size={32} />,
    value: '500+',
    label: 'Vessels Served',
    color: 'text-blue-600'
  },
  {
    icon: <FaFileAlt size={32} />,
    value: '100%',
    label: 'Compliance Rate',
    color: 'text-green-600'
  },
  {
    icon: <FaClock size={32} />,
    value: '24/7',
    label: 'Port Availability',
    color: 'text-orange-600'
  },
  {
    icon: <FaAward size={32} />,
    value: '15+',
    label: 'Years at Tema Port',
    color: 'text-yellow-600'
  }
];

const StatsSection = () => {
  return (
    <section className="py-16 bg-primary-blue">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="text-center text-white p-6 rounded-xl 
                       bg-white/10 backdrop-blur-sm hover:bg-white/20 
                       transition-all duration-300 group"
            >
              <div className={`${stat.color} bg-white rounded-full w-16 h-16 
                            mx-auto mb-4 flex items-center justify-center 
                            group-hover:scale-110 transition-transform duration-300`}>
                {stat.icon}
              </div>
              <div className="text-3xl md:text-4xl font-bold mb-2">
                {stat.value}
              </div>
              <div className="text-sm uppercase tracking-wider text-gray-200">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;