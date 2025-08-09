
import React from 'react';
import NavbarComponent from './NavBarComponent';
import HeroSection from './TopSection';
import StatsSection from './StatsSection';
import HowItWorks from './HowItWorks';
import RecentlyResolved from './RecentlyResolved';
import Features from './Features';
import Testimonials from './Testimonials';
import Contact from './Contacts';
import BenefitsCarousel from './BenefitsCarousel';
import SanitationTips from './SanitationsTips';
import WhyCleanlinessMatters from './WhyCleanlinessMatters';
import CallToActionStrip from './CallToActionStrip';
import FAQSection from './FAQSection';
import Footer from './Footer';


function App() {
  return (
    <>
      <NavbarComponent />
      <HeroSection />
      <StatsSection />
      <WhyCleanlinessMatters /> 
      <HowItWorks />
      {/*<RecentlyResolved />*/}
      <BenefitsCarousel />
      <SanitationTips />
      {/*<Features />*/}
      <Testimonials />
      <CallToActionStrip />
      <FAQSection />
      <Contact />
      <Footer />
    </>
  );
}

export default App;
