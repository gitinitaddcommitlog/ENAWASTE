import React from 'react';
import { FaStar, FaQuoteLeft } from 'react-icons/fa';

const TestimonialsSection = () => {
  const testimonials = [
    {
      quote: "Enawaste has been our trusted waste management partner at Tema Port for over 5 years. Their documentation is always perfect for our MARPOL compliance.",
      author: "Capt. Kwame Asante",
      company: "Maersk Line",
      rating: 5
    },
    {
      quote: "Professional, reliable, and always available when we call. Their 24/7 service has been a game-changer for our vessel operations.",
      author: "Capt. Sarah Mensah",
      company: "MSC Ghana",
      rating: 5
    },
    {
      quote: "The team at Enawaste understands maritime regulations inside out. We trust them completely with all our vessel wastewater needs.",
      author: "George Osei",
      company: "Grimaldi Lines",
      rating: 5
    }
  ];

  return (
    <section className="section-padding bg-gray-50">
      <div className="container-custom">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-primary-blue mb-4">
            Trusted by Industry Leaders
          </h2>
          <div className="w-20 h-1 bg-accent-orange mx-auto mb-6"></div>
          <p className="text-lg text-gray-600">
            What our clients say about our services at Tema Port
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
              <FaQuoteLeft className="text-accent-orange/30 mb-4" size={32} />
              <p className="text-gray-700 mb-4 italic">"{testimonial.quote}"</p>
              <div className="flex mb-2">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <FaStar key={i} className="text-yellow-400" />
                ))}
              </div>
              <div>
                <p className="font-semibold text-primary-blue">{testimonial.author}</p>
                <p className="text-sm text-gray-500">{testimonial.company}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;