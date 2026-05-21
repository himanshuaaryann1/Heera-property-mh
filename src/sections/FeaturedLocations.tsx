import { motion } from 'framer-motion';
import { MapPin, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const locations = [
  {
    city: 'Nashik',
    state: 'Maharashtra',
    properties: '800+',
    type: 'Primary Market',
    description: 'Our home base — from vineyards to premium gated communities, Nashik offers unmatched ROI.',
    gradient: 'from-[#1e3a8a] to-[#2563eb]',
    badge: 'Primary Market',
    emoji: '🍇',
    features: ['Wine Capital', 'Spiritual City', 'Growing IT Hub'],
  },
  {
    city: 'Mumbai',
    state: 'Maharashtra',
    properties: '500+',
    type: 'Premium Market',
    description: 'India\'s financial capital — luxury apartments, penthouses and commercial spaces in prime localities.',
    gradient: 'from-[#1e40af] to-[#0284c7]',
    badge: 'Premium Market',
    emoji: '🏙️',
    features: ['Financial Hub', 'Premium Lifestyle', 'Top Returns'],
  },
  {
    city: 'Pune',
    state: 'Maharashtra',
    properties: '400+',
    type: 'Growth Market',
    description: 'The Oxford of the East — tech parks, premium residential and student accommodation.',
    gradient: 'from-[#0369a1] to-[#1e3a8a]',
    badge: 'Growth Market',
    emoji: '🎓',
    features: ['Education Hub', 'IT Corridor', 'Vibrant Culture'],
  },
  {
    city: 'Thane',
    state: 'Maharashtra',
    properties: '300+',
    type: 'Emerging Market',
    description: 'Rising real estate hotspot with excellent connectivity and emerging commercial zones.',
    gradient: 'from-[#1d4ed8] to-[#4f46e5]',
    badge: 'Emerging Market',
    emoji: '🌿',
    features: ['Green City', 'Metro Connectivity', 'Smart Township'],
  },
];

export default function FeaturedLocations() {
  const navigate = useNavigate();

  return (
    <section className="relative py-28 bg-white overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-white via-blue-50/20 to-white pointer-events-none" />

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
              Our Markets
            </div>
            <h2 className="font-playfair text-4xl lg:text-5xl xl:text-6xl font-bold text-[#0a1628] mb-5">
              Featured Locations
            </h2>
            <p className="text-slate-500 text-lg max-w-2xl mx-auto leading-relaxed">
              Strategic presence across Maharashtra's most sought-after real estate markets, 
              from Nashik's premium villas to Mumbai's luxury apartments.
            </p>
          </motion.div>
        </div>

        {/* Location cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {locations.map((loc, i) => (
            <motion.div
              key={loc.city}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              onClick={() => { navigate('/featured-properties'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className="group relative rounded-3xl overflow-hidden cursor-pointer hover-lift"
              style={{ boxShadow: '0 4px 30px rgba(0, 30, 100, 0.08)' }}
            >
              {/* Gradient background */}
              <div className={`absolute inset-0 bg-gradient-to-br ${loc.gradient}`} />

              {/* Pattern */}
              <div className="absolute inset-0 opacity-10"
                style={{
                  backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
                  backgroundSize: '24px 24px'
                }}
              />

              <div className="relative p-7">
                {/* Badge */}
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 text-white/90 text-xs font-medium mb-6">
                  <span>{loc.emoji}</span>
                  {loc.badge}
                </div>

                <div className="mb-5">
                  <h3 className="font-playfair text-3xl font-bold text-white mb-1">{loc.city}</h3>
                  <p className="text-white/70 text-sm">{loc.state}</p>
                </div>

                <p className="text-white/70 text-sm leading-relaxed mb-5">{loc.description}</p>

                {/* Features */}
                <div className="space-y-1.5 mb-6">
                  {loc.features.map(f => (
                    <div key={f} className="flex items-center gap-2 text-white/80 text-xs">
                      <div className="w-1 h-1 rounded-full bg-white/60 flex-shrink-0" />
                      {f}
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-white font-bold text-lg">{loc.properties}</div>
                    <div className="text-white/60 text-xs">Properties</div>
                  </div>
                  <div className="flex items-center gap-1.5 text-white text-sm font-medium opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0 transition-all duration-300">
                    View
                    <ArrowRight size={15} />
                  </div>
                </div>

                {/* MapPin */}
                <div className="absolute top-6 right-6 opacity-20">
                  <MapPin size={48} className="text-white" strokeWidth={1} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
