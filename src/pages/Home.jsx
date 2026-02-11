import React from 'react';
import HeroSection from '../components/sections/HeroSection';
import ServicesSection from '../components/sections/ServicesSection';
import StatsSection from '../components/sections/StatsSection';
import CTASection from '../components/sections/CTASection';

const Home = () => {
  return (
    <div>
      <HeroSection />
      <ServicesSection />
      <StatsSection />
      <CTASection />
    </div>
  );
};

export default Home;
