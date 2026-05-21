import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';

const testimonials = [
  {
    name: 'Rajesh Sharma',
    role: 'Entrepreneur, Nashik',
    rating: 5,
    text: 'Heera Properties helped me find my dream villa in just 3 weeks. Their expertise and transparency throughout the process was exceptional. The team made sure every legal aspect was perfect. I couldn\'t have asked for a better experience.',
    avatar: 'RS',
    property: 'Luxury Villa — Gangapur Road',
    color: 'from-blue-500 to-blue-700',
  },
  {
    name: 'Priya & Vikram Joshi',
    role: 'IT Professionals, Pune',
    rating: 5,
    text: 'We invested in a bank auction property through Heera Properties and got 35% below market price. Their auction expertise and guidance was invaluable. The ROI has been phenomenal — we couldn\'t be more satisfied.',
    avatar: 'PV',
    property: 'Bank Auction Apartment — Nashik',
    color: 'from-indigo-500 to-indigo-700',
  },
  {
    name: 'Suresh Kulkarni',
    role: 'Business Owner, Mumbai',
    rating: 5,
    text: 'The loan approval support from Heera Properties was outstanding. They have excellent bank tie-ups and got me the best interest rate in the market. My commercial space purchase was seamless and well-guided.',
    avatar: 'SK',
    property: 'Commercial Space — Nashik Road',
    color: 'from-sky-500 to-sky-700',
  },
  {
    name: 'Anita Deshmukh',
    role: 'Doctor, Nashik',
    rating: 5,
    text: 'Selling my inherited property seemed daunting, but Heera Properties handled everything with utmost professionalism. Got 15% above the expected price. Their marketing reach is truly impressive.',
    avatar: 'AD',
    property: 'Residential Plot — Dwarka',
    color: 'from-blue-600 to-blue-800',
  },
  {
    name: 'Mohammed Patel',
    role: 'NRI Investor, Dubai',
    rating: 5,
    text: 'As an NRI investor, I needed complete trust and reliability. Heera Properties managed my entire property portfolio remotely with regular updates and transparent dealings. Truly international standard service.',
    avatar: 'MP',
    property: 'Investment Portfolio — Nashik',
    color: 'from-indigo-600 to-blue-700',
  },
];

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const [direction, setDirection] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1);
      setActive(prev => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const goTo = (index: number) => {
    setDirection(index > active ? 1 : -1);
    setActive(index);
  };

  const prev = () => {
    setDirection(-1);
    setActive(p => (p - 1 + testimonials.length) % testimonials.length);
  };

  const next = () => {
    setDirection(1);
    setActive(p => (p + 1) % testimonials.length);
  };

  const t = testimonials[active];

  return (
    <section className="relative py-28 overflow-hidden">
      {/* Soft background */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50/60 via-white to-indigo-50/40" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-200 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-200 to-transparent" />

      <div className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="font-inter text-xs tracking-[0.25em] uppercase text-blue-500 font-semibold mb-4">
              Client Stories
            </div>
            <h2 className="font-playfair text-4xl lg:text-5xl xl:text-6xl font-bold text-[#0a1628] mb-5">
              What Our Clients Say
            </h2>
            <p className="text-slate-500 text-lg max-w-2xl mx-auto">
              Over 10,000 happy clients across Maharashtra trust Heera Properties 
              for their most important life decisions.
            </p>
          </motion.div>
        </div>

        {/* Main testimonial */}
        <div className="max-w-4xl mx-auto mb-10">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={active}
              custom={direction}
              initial={{ opacity: 0, x: direction * 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction * -50 }}
              transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="relative rounded-3xl p-8 lg:p-12 bg-white border border-slate-100"
              style={{
                boxShadow: '0 20px 60px -15px rgba(0, 30, 100, 0.12), 0 4px 20px rgba(0, 0, 0, 0.06)',
              }}
            >
              {/* Quote icon */}
              <div className="absolute top-8 right-8 lg:top-12 lg:right-12 opacity-10">
                <Quote size={80} className="text-[#1e3a8a]" />
              </div>

              {/* Stars */}
              <div className="flex gap-1 mb-6">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} size={18} className="text-amber-400 fill-amber-400" />
                ))}
              </div>

              <blockquote className="font-playfair text-xl lg:text-2xl font-medium text-[#0a1628] leading-relaxed mb-8 italic">
                "{t.text}"
              </blockquote>

              <div className="flex items-center justify-between flex-wrap gap-4">
                <div className="flex items-center gap-4">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${t.color} flex items-center justify-center flex-shrink-0`}>
                    <span className="font-playfair text-white text-xl font-bold">{t.avatar}</span>
                  </div>
                  <div>
                    <div className="font-semibold text-[#0a1628] text-base">{t.name}</div>
                    <div className="text-slate-500 text-sm">{t.role}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xs text-slate-400 uppercase tracking-wide font-medium mb-1">Property</div>
                  <div className="text-sm font-semibold text-[#1e3a8a]">{t.property}</div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-6">
          <button
            onClick={prev}
            className="w-10 h-10 rounded-full border-2 border-slate-200 flex items-center justify-center text-slate-500 hover:border-blue-500 hover:text-blue-500 transition-all duration-200"
          >
            <ChevronLeft size={18} />
          </button>

          <div className="flex gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                className={`transition-all duration-300 rounded-full ${
                  i === active
                    ? 'w-8 h-2.5 bg-gradient-to-r from-[#1e3a8a] to-[#3b82f6]'
                    : 'w-2.5 h-2.5 bg-slate-300 hover:bg-slate-400'
                }`}
              />
            ))}
          </div>

          <button
            onClick={next}
            className="w-10 h-10 rounded-full border-2 border-slate-200 flex items-center justify-center text-slate-500 hover:border-blue-500 hover:text-blue-500 transition-all duration-200"
          >
            <ChevronRight size={18} />
          </button>
        </div>

        {/* Mini testimonials grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-4 mt-12">
          {testimonials.map((t, i) => (
            <motion.button
              key={i}
              onClick={() => goTo(i)}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className={`p-4 rounded-2xl text-left transition-all duration-200 cursor-pointer ${
                i === active
                  ? 'bg-gradient-to-br from-[#1e3a8a] to-[#2563eb] shadow-lg shadow-blue-900/20'
                  : 'bg-white border border-slate-100 hover:border-blue-200 hover:shadow-md'
              }`}
            >
              <div className="flex gap-0.5 mb-2">
                {[...Array(5)].map((_, j) => (
                  <Star key={j} size={10} className={i === active ? 'text-amber-300 fill-amber-300' : 'text-amber-400 fill-amber-400'} />
                ))}
              </div>
              <div className={`text-xs font-semibold mb-0.5 ${i === active ? 'text-white' : 'text-slate-800'}`}>
                {t.name}
              </div>
              <div className={`text-[10px] ${i === active ? 'text-blue-200' : 'text-slate-400'}`}>
                {t.role}
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
