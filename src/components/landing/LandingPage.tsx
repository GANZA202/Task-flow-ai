import React from 'react';
import { LandingNavbar } from './Navbar';
import { HeroSection } from './HeroSection';
import { FeaturesSection } from './FeaturesSection';
import { ProductPreview } from './ProductPreview';
import { TestimonialsSection } from './TestimonialsSection';
import { PricingSection } from './PricingSection';
import { FaqSection } from './FaqSection';
import { LandingFooter } from './Footer';

export const LandingPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-indigo-500 selection:text-white">
      <LandingNavbar />
      <HeroSection />
      <FeaturesSection />
      <ProductPreview />
      <TestimonialsSection />
      <PricingSection />
      <FaqSection />
      <LandingFooter />
    </div>
  );
};
