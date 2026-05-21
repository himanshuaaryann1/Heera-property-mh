import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import FeaturedPropertiesPage from './pages/FeaturedPropertiesPage';
import AuctionPropertiesPage from './pages/AuctionPropertiesPage';
import WhatsAppButton from './components/WhatsAppButton';

function AppContent() {
  const location = useLocation();

  useEffect(() => {
    const selectors = [
      'iframe[src*="arena"]',
      '[class*="arena"]',
      '[id*="arena"]'
    ];

    const removeArenaElements = () => {
      selectors.forEach(selector => {
        document.querySelectorAll(selector).forEach(el => el.remove());
      });
    };

    removeArenaElements();

    const observer = new MutationObserver(() => {
      removeArenaElements();
    });

    observer.observe(document.documentElement, {
      childList: true,
      subtree: true,
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="relative min-h-screen bg-white overflow-x-hidden">
      <Navbar />
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<HomePage />} />
          <Route path="/featured-properties" element={<FeaturedPropertiesPage />} />
          <Route path="/auction-properties" element={<AuctionPropertiesPage />} />
        </Routes>
      </AnimatePresence>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
