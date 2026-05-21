import { motion } from 'framer-motion';
import HeroSection from '../sections/HeroSection';
import StatsSection from '../sections/StatsSection';
import AboutSection from '../sections/AboutSection';
import ServicesSection from '../sections/ServicesSection';
import EMICalculator from '../sections/EMICalculator';
import FeaturedLocations from '../sections/FeaturedLocations';
import Testimonials from '../sections/Testimonials';
import ContactSection from '../sections/ContactSection';

export default function HomePage() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="min-h-screen"
    >
      <HeroSection />
      <StatsSection />
      <AboutSection />
      <ServicesSection />
      <EMICalculator />
      <FeaturedLocations />
      <Testimonials />
      <ContactSection />
    </motion.div>
  );
}
