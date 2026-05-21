import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { CheckCircle, Award, Building, Users } from 'lucide-react';

const features = [
  { icon: CheckCircle, text: 'Expert loan approval support & EMI guidance' },
  { icon: CheckCircle, text: 'Transparent dealings with full documentation' },
  { icon: CheckCircle, text: 'Investment expertise across all property types' },
  { icon: CheckCircle, text: 'RERA registered & legally compliant' },
  { icon: CheckCircle, text: 'Post-sale support & legal assistance' },
  { icon: CheckCircle, text: 'Bank auction & distress property specialists' },
];

const highlights = [
  { icon: Award, label: 'RERA Certified', desc: 'Licensed & registered' },
  { icon: Building, label: 'Pan Maharashtra', desc: 'Nashik, Mumbai, Pune' },
  { icon: Users, label: 'Dedicated Team', desc: '50+ expert professionals' },
];

export default function AboutSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="about" className="relative py-28 overflow-hidden bg-white" ref={ref}>
      {/* Subtle background */}
      <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-gradient-to-l from-blue-50/50 to-transparent pointer-events-none" />

      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left: Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden aspect-[4/3]">
              <img
                src="/images/about-bg.jpg"
                alt="Heera Properties Office"
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a1628]/30 to-transparent" />
            </div>

            {/* Floating card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="absolute -bottom-6 -right-4 lg:-right-8 rounded-2xl p-5 bg-white shadow-[0_20px_60px_rgba(0,30,100,0.15)] border border-slate-100 max-w-[220px]"
            >
              <div className="font-playfair text-3xl font-bold text-[#1e3a8a] mb-1">1999</div>
              <div className="text-slate-600 text-sm font-medium">Year Founded</div>
              <div className="text-slate-400 text-xs mt-1">Building trust for 25+ years</div>
              <div className="mt-3 flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="h-1 flex-1 rounded-full bg-gradient-to-r from-[#1e3a8a] to-[#3b82f6]" />
                ))}
              </div>
            </motion.div>

            {/* Top-left badge */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="absolute -top-4 -left-4 lg:-left-6 rounded-2xl p-4 bg-gradient-to-br from-[#1e3a8a] to-[#2563eb] shadow-xl"
            >
              <Award size={28} className="text-white mb-1" />
              <div className="text-white text-xs font-semibold">ISO Certified</div>
            </motion.div>
          </motion.div>

          {/* Right: Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            <div className="font-inter text-xs tracking-[0.25em] uppercase text-blue-500 font-semibold mb-4">
              About Heera Properties
            </div>
            <h2 className="font-playfair text-4xl lg:text-5xl xl:text-6xl font-bold text-[#0a1628] leading-[1.1] mb-6">
              Nashik's Most
              <span className="block italic font-light text-[#1e3a8a]">Trusted</span>
              Real Estate Brand
            </h2>

            <p className="text-slate-600 text-lg leading-relaxed mb-4">
              Founded in 1999, Heera Properties has been Nashik's premier real estate destination 
              for over 25 years. We've helped thousands of families find their perfect homes, 
              smart investments, and commercial spaces across Maharashtra.
            </p>

            <p className="text-slate-500 leading-relaxed mb-8">
              Our approach is rooted in trust, transparency, and expertise. Whether you're buying 
              your first home, upgrading to a luxury villa, or seeking high-return investment 
              properties, our seasoned team guides you through every step — from loan approvals 
              to property registration.
            </p>

            {/* Features grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-10">
              {features.map((f, i) => {
                const Icon = f.icon;
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.4, delay: 0.3 + i * 0.08 }}
                    className="flex items-start gap-2.5"
                  >
                    <Icon size={17} className="text-blue-500 mt-0.5 flex-shrink-0" strokeWidth={2.5} />
                    <span className="text-slate-600 text-sm leading-snug">{f.text}</span>
                  </motion.div>
                );
              })}
            </div>

            {/* Highlights */}
            <div className="flex flex-wrap gap-4 mb-8">
              {highlights.map((h, i) => {
                const Icon = h.icon;
                return (
                  <div key={i} className="flex items-center gap-3 px-4 py-3 rounded-2xl bg-blue-50 border border-blue-100">
                    <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#1e3a8a] to-[#3b82f6] flex items-center justify-center">
                      <Icon size={16} className="text-white" strokeWidth={1.8} />
                    </div>
                    <div>
                      <div className="font-semibold text-[#0a1628] text-sm">{h.label}</div>
                      <div className="text-slate-400 text-xs">{h.desc}</div>
                    </div>
                  </div>
                );
              })}
            </div>

            <a
              href="tel:+919766454966"
              className="inline-flex items-center gap-2.5 px-8 py-4 rounded-2xl font-semibold text-white text-sm transition-all duration-300 hover:shadow-xl hover:shadow-blue-900/25 hover:-translate-y-0.5"
              style={{ background: 'linear-gradient(135deg, #1e3a8a 0%, #2563eb 100%)' }}
            >
              Schedule Free Consultation
              <span className="text-lg">→</span>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
