import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Home, TrendingUp, Gavel, BarChart3, Building2, Castle } from 'lucide-react';

const services = [
  {
    icon: Home,
    title: 'Buy Property',
    description: 'Find your dream home from our extensive portfolio of residential properties across Nashik and Maharashtra.',
    features: ['Personal Property Advisor', 'Legal Documentation', 'Loan Assistance'],
    color: 'from-blue-500 to-blue-700',
    bg: '#f0f7ff',
    border: '#bfdbfe',
    action: '/featured-properties',
  },
  {
    icon: TrendingUp,
    title: 'Sell Property',
    description: 'Get the best market value for your property with our expert valuation and premium marketing services.',
    features: ['Free Valuation', 'Premium Marketing', 'Quick Closures'],
    color: 'from-indigo-500 to-indigo-700',
    bg: '#f5f3ff',
    border: '#c7d2fe',
    action: '/#contact',
  },
  {
    icon: Gavel,
    title: 'Auction Properties',
    description: 'Exclusive bank auction & distress sale properties at 20-40% below market price. Maximum ROI guaranteed.',
    features: ['Bank Certified', 'Below Market Price', 'Investment Grade'],
    color: 'from-sky-500 to-sky-700',
    bg: '#f0f9ff',
    border: '#bae6fd',
    action: '/auction-properties',
    featured: true,
  },
  {
    icon: BarChart3,
    title: 'Investment Consulting',
    description: 'Strategic real estate investment guidance with detailed ROI analysis and market insights.',
    features: ['ROI Analysis', 'Market Research', 'Portfolio Management'],
    color: 'from-blue-600 to-blue-800',
    bg: '#eff6ff',
    border: '#bfdbfe',
    action: '/#contact',
  },
  {
    icon: Building2,
    title: 'Commercial Spaces',
    description: 'Premium office spaces, retail outlets and warehouses in prime commercial locations across Maharashtra.',
    features: ['Prime Locations', 'Flexible Terms', 'Infrastructure Ready'],
    color: 'from-slate-600 to-slate-800',
    bg: '#f8fafc',
    border: '#cbd5e1',
    action: '/featured-properties',
  },
  {
    icon: Castle,
    title: 'Luxury Villas',
    description: 'Exclusive luxury villas with premium amenities, private gardens and breathtaking views across Nashik.',
    features: ['Premium Amenities', 'Gated Community', 'Exclusive Lifestyle'],
    color: 'from-blue-700 to-blue-900',
    bg: '#eff6ff',
    border: '#93c5fd',
    action: '/featured-properties',
  },
];

export default function ServicesSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  const navigate = useNavigate();

  const handleAction = (action: string) => {
    if (action.startsWith('/#')) {
      const id = action.replace('/#', '');
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate(action);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <section id="services" className="relative py-28 bg-white overflow-hidden" ref={ref}>
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-white to-blue-50/30 pointer-events-none" />

      <div className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <div className="font-inter text-xs tracking-[0.25em] uppercase text-blue-500 font-semibold mb-4">
              What We Offer
            </div>
            <h2 className="font-playfair text-4xl lg:text-5xl xl:text-6xl font-bold text-[#0a1628] mb-5">
              Our Premium Services
            </h2>
            <p className="text-slate-500 text-lg max-w-2xl mx-auto leading-relaxed">
              From buying to investment consulting — we offer end-to-end real estate solutions 
              crafted for discerning clients.
            </p>
          </motion.div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                onClick={() => handleAction(service.action)}
                className={`group relative rounded-3xl p-8 cursor-pointer transition-all duration-400 hover-lift ${service.featured ? 'ring-2 ring-blue-500 ring-offset-2' : ''}`}
                style={{
                  background: service.bg,
                  border: `1.5px solid ${service.border}`,
                  boxShadow: '0 4px 20px rgba(0, 30, 100, 0.05)',
                }}
              >
                {service.featured && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-xs font-bold text-white"
                    style={{ background: 'linear-gradient(135deg, #1e3a8a, #2563eb)' }}>
                    Most Popular
                  </div>
                )}

                {/* Icon */}
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                  <Icon size={24} className="text-white" strokeWidth={1.8} />
                </div>

                <h3 className="font-playfair text-xl font-bold text-[#0a1628] mb-3">
                  {service.title}
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed mb-5">
                  {service.description}
                </p>

                {/* Features */}
                <ul className="space-y-2 mb-6">
                  {service.features.map(f => (
                    <li key={f} className="flex items-center gap-2 text-sm text-slate-600">
                      <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${service.color}`} />
                      {f}
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <div className={`flex items-center gap-2 text-sm font-semibold bg-gradient-to-r ${service.color} bg-clip-text text-transparent group-hover:gap-3 transition-all duration-200`}>
                  Learn More
                  <span className="text-base">→</span>
                </div>

                {/* Hover overlay */}
                <div className={`absolute inset-0 rounded-3xl bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`} />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
