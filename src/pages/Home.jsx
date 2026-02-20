import React from 'react';
import HeroSection from '../components/sections/HeroSection';
import ServicesSection from '../components/sections/ServicesSection';
import StatsSection from '../components/sections/StatsSection';
import LocationSection from '../components/sections/LocationSection';
import CertificationsSection from '../components/sections/CertificationsSection';
import TestimonialsSection from '../components/sections/TestimonialsSection';
import CTASection from '../components/sections/CTASection';

const Home = () => {
  return (
    <div>
      <HeroSection />
      <ServicesSection />
      <StatsSection />
      <LocationSection />
      <CertificationsSection />
      <CTASection />
    </div>
  );
};

export default Home;