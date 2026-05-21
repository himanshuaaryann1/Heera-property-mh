import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Phone, ChevronDown, Star, Shield, Award } from 'lucide-react';
import CustomDropdown from '../components/CustomDropdown';

const serviceOptions = [
  { value: 'buy', label: 'Buy Property', icon: '🏡' },
  { value: 'sell', label: 'Sell Property', icon: '💰' },
  { value: 'auction', label: 'Bank Auction Properties', icon: '🏦' },
  { value: 'invest', label: 'Investment Consulting', icon: '📈' },
  { value: 'commercial', label: 'Commercial Space', icon: '🏢' },
  { value: 'villa', label: 'Luxury Villa', icon: '🏰' },
];

const trustBadges = [
  { icon: Shield, label: 'RERA Certified' },
  { icon: Award, label: '25+ Years Trust' },
  { icon: Star, label: '10,000+ Clients' },
];

export default function HeroSection() {
  const [selectedService, setSelectedService] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const navigate = useNavigate();

  const handleScrollDown = () => {
    const el = document.getElementById('stats');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleExplore = () => {
    navigate('/featured-properties');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = `Hello Heera Properties! I am ${name || 'interested'}. My number is ${phone}. I need help with: ${serviceOptions.find(s => s.value === selectedService)?.label || 'Property Enquiry'}`;
    window.open(`https://wa.me/919766454966?text=${encodeURIComponent(msg)}`, '_blank');
  };

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="/images/hero-bg.jpg"
          alt="Luxury Property"
          className="w-full h-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a1628]/90 via-[#0a1628]/70 to-[#0a1628]/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a1628]/60 via-transparent to-transparent" />
      </div>

      {/* Floating orbs - subtle */}
      <div className="absolute top-1/4 right-1/4 w-96 h-96 rounded-full opacity-10 blur-3xl pointer-events-none"
        style={{ background: 'radial-gradient(circle, #3b82f6, transparent)' }} />
      <div className="absolute bottom-1/4 right-1/3 w-64 h-64 rounded-full opacity-8 blur-3xl pointer-events-none"
        style={{ background: 'radial-gradient(circle, #1e40af, transparent)' }} />

      <div className="relative z-10 max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10 w-full pt-28 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center min-h-[calc(100vh-8rem)]">
          {/* Left Content */}
          <div className="flex flex-col justify-center">
            {/* Trust badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 self-start"
              style={{
                background: 'rgba(255,255,255,0.12)',
                backdropFilter: 'blur(12px)',
                border: '1px solid rgba(255,255,255,0.2)'
              }}
            >
              <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span className="text-white/90 text-sm font-medium tracking-wide">25+ Years of Excellence in Real Estate</span>
            </motion.div>

            {/* Main heading */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
            >
              <h1 className="font-playfair text-5xl sm:text-6xl lg:text-7xl xl:text-[80px] font-bold text-white leading-[1.05] mb-6">
                Find Your
                <span className="block">
                  <span className="italic font-light text-blue-300">Dream</span>
                  {' '}Property
                </span>
                <span className="text-3xl sm:text-4xl lg:text-5xl font-normal text-white/70">
                  In Nashik & Beyond
                </span>
              </h1>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-white/70 text-lg leading-relaxed mb-8 max-w-lg font-inter"
            >
              Maharashtra's most trusted luxury real estate destination. From majestic villas 
              to premium apartments — we deliver excellence with every transaction.
            </motion.p>

            {/* Trust badges */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="flex flex-wrap gap-3 mb-10"
            >
              {trustBadges.map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-full text-sm text-white/80"
                  style={{
                    background: 'rgba(255,255,255,0.08)',
                    border: '1px solid rgba(255,255,255,0.15)'
                  }}
                >
                  <Icon size={13} className="text-blue-300" />
                  {label}
                </div>
              ))}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="flex flex-wrap gap-4"
            >
              <button
                onClick={handleExplore}
                className="px-8 py-4 rounded-2xl font-semibold text-white text-base transition-all duration-300 hover:shadow-2xl hover:shadow-blue-900/40 hover:-translate-y-1 active:scale-95"
                style={{ background: 'linear-gradient(135deg, #1e3a8a 0%, #2563eb 100%)' }}
              >
                Explore Properties
              </button>
              <a
                href="tel:+919766454966"
                className="flex items-center gap-2.5 px-8 py-4 rounded-2xl font-semibold text-white text-base border-2 border-white/30 transition-all duration-300 hover:bg-white/10 hover:-translate-y-1"
              >
                <Phone size={17} />
                +91 97664 54966
              </a>
            </motion.div>
          </div>

          {/* Right - Enquiry Card */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex justify-center lg:justify-end"
          >
            <div
              className="w-full max-w-md rounded-3xl p-8"
              style={{
                background: 'rgba(255, 255, 255, 0.95)',
                backdropFilter: 'blur(24px)',
                WebkitBackdropFilter: 'blur(24px)',
                border: '1px solid rgba(255, 255, 255, 0.4)',
                boxShadow: '0 40px 80px -20px rgba(0, 20, 80, 0.4), 0 8px 32px rgba(0, 0, 0, 0.15)'
              }}
            >
              <div className="mb-6">
                <div className="font-inter text-xs tracking-[0.2em] uppercase text-blue-500 mb-2 font-medium">
                  Free Consultation
                </div>
                <h2 className="font-playfair text-2xl font-bold text-[#0a1628]">
                  Get Property Enquiry
                </h2>
                <p className="text-slate-500 text-sm mt-1.5">Quick response within 30 minutes</p>
              </div>

              <form onSubmit={handleFormSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1.5 tracking-wide uppercase">
                    Your Name
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={e => setName(e.target.value)}
                    placeholder="Enter your full name"
                    className="luxury-input"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1.5 tracking-wide uppercase">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={e => setPhone(e.target.value)}
                    placeholder="+91 XXXXX XXXXX"
                    className="luxury-input"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1.5 tracking-wide uppercase">
                    I'm Looking To
                  </label>
                  <CustomDropdown
                    options={serviceOptions}
                    value={selectedService}
                    onChange={setSelectedService}
                    placeholder="Select a service..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 rounded-2xl font-semibold text-white text-sm tracking-wide transition-all duration-300 hover:shadow-xl hover:shadow-blue-900/30 hover:-translate-y-0.5 active:scale-95"
                  style={{ background: 'linear-gradient(135deg, #1e3a8a 0%, #2563eb 100%)' }}
                >
                  Send Enquiry via WhatsApp
                </button>

                <div className="flex items-center justify-center gap-3 pt-1">
                  <a href="tel:+919766454966" className="flex items-center gap-1.5 text-sm text-slate-500 hover:text-[#1e3a8a] transition-colors">
                    <Phone size={13} />
                    Call Now
                  </a>
                  <span className="text-slate-300">|</span>
                  <span className="text-xs text-slate-400">Response in 30 mins</span>
                </div>
              </form>

              {/* Ratings */}
              <div className="mt-6 pt-5 border-t border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={13} className="text-amber-400 fill-amber-400" />
                  ))}
                  <span className="text-sm font-semibold text-slate-700 ml-1.5">4.9/5</span>
                </div>
                <span className="text-xs text-slate-400">Based on 500+ reviews</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        onClick={handleScrollDown}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/60 hover:text-white transition-colors z-10 cursor-pointer"
      >
        <span className="text-xs tracking-widest uppercase font-medium">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown size={20} />
        </motion.div>
      </motion.button>
    </section>
  );
}
