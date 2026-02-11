import React from 'react';

const Compliance = () => {
  return (
    <div className="container-custom section-padding">
      <h1 className="text-4xl font-bold text-primary-blue mb-6">Compliance</h1>
      <div className="w-20 h-1 bg-accent-orange mb-8"></div>
      <p className="text-lg text-gray-600">
        This page is under construction. Please check back soon.
      </p>
      <a
        href="mailto:info@enawaste.com"
        className="inline-flex items-center gap-2 bg-accent-orange text-white 
                 px-6 py-3 rounded-lg font-semibold hover:bg-orange-600 
                 transition-all duration-300 mt-8"
      >
        Contact Us for More Information
      </a>
    </div>
  );
};

export default Compliance;
