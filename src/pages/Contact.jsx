import React from 'react';
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaClock, FaShip } from 'react-icons/fa';

const Contact = () => {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="bg-primary-blue text-white py-20">
        <div className="container-custom text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Contact Us</h1>
          <div className="w-20 h-1 bg-accent-orange mx-auto mb-8"></div>
          <p className="text-xl max-w-3xl mx-auto">
            Reach out to schedule port calls or inquire about our services
          </p>
        </div>
      </section>

      {/* Contact Info Grid */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            <div className="bg-gray-50 p-6 rounded-xl text-center hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-primary-blue/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaEnvelope className="text-primary-blue" size={24} />
              </div>
              <h3 className="text-xl font-semibold text-primary-blue mb-2">Email</h3>
              <p className="text-gray-600 mb-2">General Inquiries</p>
              <a href="mailto:info@enawaste.com" className="text-accent-orange hover:underline">
                info@enawaste.com
              </a>
              <p className="text-gray-600 mt-4 mb-2">Operations</p>
              <a href="mailto:ops@enawaste.com" className="text-accent-orange hover:underline">
                ops@enawaste.com
              </a>
            </div>

            <div className="bg-gray-50 p-6 rounded-xl text-center hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-primary-blue/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaPhone className="text-primary-blue" size={24} />
              </div>
              <h3 className="text-xl font-semibold text-primary-blue mb-2">Phone</h3>
              <p className="text-gray-600 mb-2">Office</p>
              <a href="tel:+233302123456" className="text-accent-orange hover:underline">
                +233 (0)30 212 3456
              </a>
              <p className="text-gray-600 mt-4 mb-2">24/7 Emergency</p>
              <a href="tel:+233244123456" className="text-accent-orange hover:underline">
                +233 (0)24 412 3456
              </a>
            </div>

            <div className="bg-gray-50 p-6 rounded-xl text-center hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-primary-blue/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaMapMarkerAlt className="text-primary-blue" size={24} />
              </div>
              <h3 className="text-xl font-semibold text-primary-blue mb-2">Location</h3>
              <p className="text-gray-600">
                Tema Port<br />
                Meridian Port Services<br />
                Terminal 3<br />
                Tema, Ghana
              </p>
            </div>

            <div className="bg-gray-50 p-6 rounded-xl text-center hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-primary-blue/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaClock className="text-primary-blue" size={24} />
              </div>
              <h3 className="text-xl font-semibold text-primary-blue mb-2">Hours</h3>
              <p className="text-gray-600">
                Port Operations:<br />
                24/7 - 365 days<br />
                <br />
                Office:<br />
                Mon-Fri: 8am - 5pm
              </p>
            </div>
          </div>

          {/* Map Section */}
          <div className="bg-gray-100 rounded-2xl h-96 flex items-center justify-center mb-12">
            <div className="text-center">
              <FaShip size={64} className="text-primary-blue mx-auto mb-4 opacity-30" />
              <p className="text-gray-500">Map of Tema Port coming soon</p>
              <p className="text-gray-400 text-sm mt-2">GPS: 5.6389° N, 0.0000° E</p>
            </div>
          </div>

          {/* Contact Form Section */}
          <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-xl p-8">
            <h2 className="text-2xl font-bold text-primary-blue mb-6 text-center">
              Send Us a Message
            </h2>
            <p className="text-gray-600 text-center mb-8">
              For immediate port calls, please use email or phone. For general inquiries, fill out the form below.
            </p>
            
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-blue"
                />
                <input
                  type="email"
                  placeholder="Your Email"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-blue"
                />
              </div>
              <input
                type="text"
                placeholder="Vessel Name (if applicable)"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-blue"
              />
              <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-blue">
                <option>Select Service Needed</option>
                <option>Bilge Water Collection</option>
                <option>Sewage & Greywater</option>
                <option>Liquid Waste Processing</option>
                <option>Documentation Request</option>
                <option>General Inquiry</option>
                <option>Emergency Port Call</option>
              </select>
              <textarea
                rows="5"
                placeholder="Your Message"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-blue"
              ></textarea>
              <button className="w-full bg-accent-orange text-white py-3 rounded-lg font-semibold hover:bg-orange-600 transition-colors">
                Send Message
              </button>
            </div>
            
            <p className="text-sm text-gray-500 text-center mt-6">
              Note: This is a demo form. For actual inquiries, please use the email links above.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;