import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Bed, Bath, Square, Heart, Phone, Eye, Star, Check } from 'lucide-react';
import CustomDropdown from '../components/CustomDropdown';

const categoryOptions = [
  { value: 'all', label: 'All Properties' },
  { value: 'villa', label: 'Luxury Villas' },
  { value: 'apartment', label: 'Premium Apartments' },
  { value: 'commercial', label: 'Commercial Spaces' },
  { value: 'penthouse', label: 'Penthouses' },
];

const priceOptions = [
  { value: 'all', label: 'All Budgets' },
  { value: '20-50L', label: '₹20L - ₹50L' },
  { value: '50L-1Cr', label: '₹50L - ₹1 Cr' },
  { value: '1-2Cr', label: '₹1 Cr - ₹2 Cr' },
  { value: '2-5Cr', label: '₹2 Cr - ₹5 Cr' },
  { value: '5Cr+', label: '₹5 Cr+' },
];

const locationOptions = [
  { value: 'all', label: 'All Locations' },
  { value: 'nashik', label: 'Nashik' },
  { value: 'mumbai', label: 'Mumbai' },
  { value: 'pune', label: 'Pune' },
  { value: 'thane', label: 'Thane' },
];

const properties = [
  {
    id: 1,
    title: 'Vineyard View Villa',
    location: 'Gangapur Road, Nashik',
    city: 'nashik',
    price: '₹3.2 Cr',
    priceRange: '2-5Cr',
    type: 'villa',
    image: '/images/villa-1.jpg',
    beds: 4,
    baths: 4,
    area: '4200 sq.ft',
    status: 'Ready to Move',
    featured: true,
    rating: 4.9,
    tag: 'Luxury',
    description: 'An architectural masterpiece with vineyard views, private pool, and premium fittings. Live the wine country lifestyle in Nashik.',
  },
  {
    id: 2,
    title: 'Sky Penthouse',
    location: 'Bandra West, Mumbai',
    city: 'mumbai',
    price: '₹8.5 Cr',
    priceRange: '5Cr+',
    type: 'penthouse',
    image: '/images/penthouse-1.jpg',
    beds: 4,
    baths: 5,
    area: '5800 sq.ft',
    status: 'Under Construction',
    featured: true,
    rating: 4.8,
    tag: 'Premium',
    description: 'Iconic penthouse with 360° sea view, private terrace pool, and butler service. The pinnacle of Mumbai luxury living.',
  },
  {
    id: 3,
    title: 'Prestige Business Hub',
    location: 'Nashik Road, Nashik',
    city: 'nashik',
    price: '₹1.8 Cr',
    priceRange: '1-2Cr',
    type: 'commercial',
    image: '/images/commercial-1.jpg',
    beds: 0,
    baths: 4,
    area: '3200 sq.ft',
    status: 'Ready to Move',
    featured: false,
    rating: 4.7,
    tag: 'Commercial',
    description: 'Premium commercial space in Nashik\'s prime business district. Ideal for corporate offices and premium retail.',
  },
  {
    id: 4,
    title: 'Garden Residency Apartment',
    location: 'Koregaon Park, Pune',
    city: 'pune',
    price: '₹1.4 Cr',
    priceRange: '1-2Cr',
    type: 'apartment',
    image: '/images/apartment-1.jpg',
    beds: 3,
    baths: 3,
    area: '1850 sq.ft',
    status: 'Ready to Move',
    featured: false,
    rating: 4.6,
    tag: 'Premium',
    description: 'Thoughtfully designed 3BHK in Pune\'s most sought-after locality with club amenities and park-facing views.',
  },
  {
    id: 5,
    title: 'Heritage Estate Villa',
    location: 'Panchavati, Nashik',
    city: 'nashik',
    price: '₹5.6 Cr',
    priceRange: '5Cr+',
    type: 'villa',
    image: '/images/villa-1.jpg',
    beds: 5,
    baths: 6,
    area: '7500 sq.ft',
    status: 'New Launch',
    featured: true,
    rating: 5.0,
    tag: 'Exclusive',
    description: 'Grand estate villa with sprawling gardens, home theater, gym, and private entrance. The ultimate luxury address in Nashik.',
  },
  {
    id: 6,
    title: 'Summit Heights Penthouse',
    location: 'Hiranandani, Thane',
    city: 'thane',
    price: '₹4.2 Cr',
    priceRange: '2-5Cr',
    type: 'penthouse',
    image: '/images/penthouse-1.jpg',
    beds: 3,
    baths: 4,
    area: '3600 sq.ft',
    status: 'Ready to Move',
    featured: false,
    rating: 4.7,
    tag: 'Premium',
    description: 'Duplex penthouse with private jacuzzi, skyline views, and premium European fittings in Thane\'s premium township.',
  },
  {
    id: 7,
    title: 'Sapphire Business Centre',
    location: 'Viman Nagar, Pune',
    city: 'pune',
    price: '₹2.8 Cr',
    priceRange: '2-5Cr',
    type: 'commercial',
    image: '/images/commercial-1.jpg',
    beds: 0,
    baths: 6,
    area: '4800 sq.ft',
    status: 'Under Construction',
    featured: false,
    rating: 4.5,
    tag: 'Commercial',
    description: 'Grade-A office complex in Pune\'s IT hub with IGBC green certification and smart building technology.',
  },
  {
    id: 8,
    title: 'Royal Crest Apartment',
    location: 'Nashik Road, Nashik',
    city: 'nashik',
    price: '₹85 L',
    priceRange: '50L-1Cr',
    type: 'apartment',
    image: '/images/apartment-1.jpg',
    beds: 3,
    baths: 2,
    area: '1550 sq.ft',
    status: 'Ready to Move',
    featured: false,
    rating: 4.5,
    tag: 'Value',
    description: 'Beautifully finished 3BHK with modular kitchen, smart home features, and gated community lifestyle at an exceptional price.',
  },
  {
    id: 9,
    title: 'Azure Luxury Villa',
    location: 'Andheri West, Mumbai',
    city: 'mumbai',
    price: '₹12 Cr',
    priceRange: '5Cr+',
    type: 'villa',
    image: '/images/villa-1.jpg',
    beds: 5,
    baths: 5,
    area: '6200 sq.ft',
    status: 'New Launch',
    featured: true,
    rating: 5.0,
    tag: 'Ultra Luxury',
    description: 'Mumbai\'s most prestigious address — a sprawling villa with private garden, infinity pool, and world-class architecture.',
  },
];

const statusColors: Record<string, string> = {
  'Ready to Move': 'bg-green-100 text-green-700',
  'Under Construction': 'bg-amber-100 text-amber-700',
  'New Launch': 'bg-blue-100 text-blue-700',
};

const tagColors: Record<string, string> = {
  'Luxury': 'from-blue-600 to-blue-800',
  'Premium': 'from-indigo-600 to-indigo-800',
  'Commercial': 'from-slate-600 to-slate-800',
  'Exclusive': 'from-purple-600 to-purple-800',
  'Value': 'from-green-600 to-green-800',
  'Ultra Luxury': 'from-blue-700 to-blue-900',
};

export default function FeaturedPropertiesPage() {
  const [category, setCategory] = useState('all');
  const [priceRange, setPriceRange] = useState('all');
  const [location, setLocation] = useState('all');
  const [saved, setSaved] = useState<number[]>([]);
  const [activeProperty, setActiveProperty] = useState<number | null>(null);

  const filtered = properties.filter(p => {
    if (category !== 'all' && p.type !== category) return false;
    if (priceRange !== 'all' && p.priceRange !== priceRange) return false;
    if (location !== 'all' && p.city !== location) return false;
    return true;
  });

  const toggleSave = (id: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setSaved(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
  };

  const handleInquiry = (p: typeof properties[0]) => {
    const msg = `Hello Heera Properties! I'm interested in "${p.title}" at ${p.location} (${p.price}). Please share more details.`;
    window.open(`https://wa.me/919766454966?text=${encodeURIComponent(msg)}`, '_blank');
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="min-h-screen bg-white"
    >
      {/* Hero Banner */}
      <div className="relative pt-24 pb-16 overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #0a1628 0%, #1e3a8a 50%, #0d2040 100%)' }}>
        <div className="absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
            backgroundSize: '32px 32px'
          }}
        />
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white to-transparent" />
        <div className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10 py-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="font-inter text-xs tracking-[0.25em] uppercase text-blue-300 font-semibold mb-4">
              Premium Portfolio
            </div>
            <h1 className="font-playfair text-5xl lg:text-6xl xl:text-7xl font-bold text-white mb-4">
              Featured Properties
            </h1>
            <p className="text-white/70 text-xl max-w-2xl">
              Discover our exclusive portfolio of luxury villas, premium apartments, penthouses 
              and commercial spaces across Maharashtra.
            </p>

            <div className="flex flex-wrap gap-4 mt-8">
              {['9 Properties', 'Pan Maharashtra', 'RERA Verified'].map(b => (
                <div key={b} className="flex items-center gap-2 px-4 py-2 rounded-full"
                  style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.15)' }}>
                  <Check size={13} className="text-blue-300" />
                  <span className="text-white/90 text-sm">{b}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Filters */}
      <div className="sticky top-20 lg:top-24 z-[500] bg-white/90 backdrop-blur-xl border-b border-slate-100 shadow-sm">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10 py-4">
          <div className="flex flex-wrap gap-3 items-center">
            <span className="text-slate-500 text-sm font-medium hidden sm:block">Filter:</span>
            <div className="flex flex-wrap gap-3 flex-1">
              <div className="w-full sm:w-48">
                <CustomDropdown
                  options={categoryOptions}
                  value={category}
                  onChange={setCategory}
                  placeholder="Property Type"
                />
              </div>
              <div className="w-full sm:w-44">
                <CustomDropdown
                  options={priceOptions}
                  value={priceRange}
                  onChange={setPriceRange}
                  placeholder="Budget Range"
                />
              </div>
              <div className="w-full sm:w-44">
                <CustomDropdown
                  options={locationOptions}
                  value={location}
                  onChange={setLocation}
                  placeholder="Location"
                />
              </div>
            </div>
            <div className="text-slate-500 text-sm ml-auto">
              {filtered.length} properties found
            </div>
          </div>
        </div>
      </div>

      {/* Properties Grid */}
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10 py-16">
        {filtered.length === 0 ? (
          <div className="text-center py-24">
            <div className="text-6xl mb-4">🏠</div>
            <h3 className="font-playfair text-2xl font-bold text-[#0a1628] mb-2">No Properties Found</h3>
            <p className="text-slate-500">Try adjusting your filters to find more properties.</p>
            <button
              onClick={() => { setCategory('all'); setPriceRange('all'); setLocation('all'); }}
              className="mt-6 px-6 py-3 rounded-2xl text-sm font-semibold text-white"
              style={{ background: 'linear-gradient(135deg, #1e3a8a, #2563eb)' }}
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
            {filtered.map((property, i) => (
              <motion.div
                key={property.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="group bg-white rounded-3xl overflow-hidden border border-slate-100 hover-lift"
                style={{ boxShadow: '0 4px 20px rgba(0, 30, 100, 0.06)' }}
              >
                {/* Image */}
                <div className="relative overflow-hidden h-[260px]">
                  <img
                    src={property.image}
                    alt={property.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

                  {/* Tag */}
                  <div className="absolute top-4 left-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold text-white bg-gradient-to-r ${tagColors[property.tag] || 'from-blue-600 to-blue-800'}`}>
                      {property.tag}
                    </span>
                  </div>

                  {/* Save */}
                  <button
                    onClick={(e) => toggleSave(property.id, e)}
                    className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/90 backdrop-blur flex items-center justify-center transition-all duration-200 hover:bg-white hover:scale-110"
                  >
                    <Heart
                      size={16}
                      className={saved.includes(property.id) ? 'text-red-500 fill-red-500' : 'text-slate-600'}
                      strokeWidth={2}
                    />
                  </button>

                  {/* Status */}
                  <div className="absolute bottom-4 left-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${statusColors[property.status]}`}>
                      {property.status}
                    </span>
                  </div>

                  {/* Price */}
                  <div className="absolute bottom-4 right-4">
                    <span className="px-3 py-1.5 rounded-xl bg-white/95 backdrop-blur text-sm font-bold text-[#1e3a8a]">
                      {property.price}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h3 className="font-playfair text-xl font-bold text-[#0a1628] leading-tight">
                      {property.title}
                    </h3>
                    <div className="flex items-center gap-1 flex-shrink-0">
                      <Star size={12} className="text-amber-400 fill-amber-400" />
                      <span className="text-sm font-semibold text-slate-700">{property.rating}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 text-slate-500 text-sm mb-3">
                    <MapPin size={13} className="text-blue-400 flex-shrink-0" />
                    {property.location}
                  </div>

                  <p className="text-slate-500 text-sm leading-relaxed mb-5 line-clamp-2">
                    {property.description}
                  </p>

                  {/* Specs */}
                  {property.type !== 'commercial' ? (
                    <div className="flex gap-4 text-sm text-slate-600 mb-5 pb-5 border-b border-slate-100">
                      <div className="flex items-center gap-1.5">
                        <Bed size={14} className="text-blue-400" />
                        <span>{property.beds} Beds</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Bath size={14} className="text-blue-400" />
                        <span>{property.baths} Baths</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Square size={14} className="text-blue-400" />
                        <span>{property.area}</span>
                      </div>
                    </div>
                  ) : (
                    <div className="flex gap-4 text-sm text-slate-600 mb-5 pb-5 border-b border-slate-100">
                      <div className="flex items-center gap-1.5">
                        <Square size={14} className="text-blue-400" />
                        <span>{property.area}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Bath size={14} className="text-blue-400" />
                        <span>{property.baths} Washrooms</span>
                      </div>
                    </div>
                  )}

                  {/* Actions */}
                  <div className="flex gap-3">
                    <button
                      onClick={() => handleInquiry(property)}
                      className="flex-1 flex items-center justify-center gap-2 py-3 rounded-2xl text-sm font-semibold text-white transition-all duration-300 hover:shadow-lg hover:shadow-blue-900/20 hover:-translate-y-0.5"
                      style={{ background: 'linear-gradient(135deg, #1e3a8a, #2563eb)' }}
                    >
                      <Phone size={14} />
                      Enquire Now
                    </button>
                    <button
                      onClick={() => setActiveProperty(activeProperty === property.id ? null : property.id)}
                      className="flex items-center justify-center gap-2 py-3 px-4 rounded-2xl text-sm font-semibold text-[#1e3a8a] border-2 border-[#1e3a8a]/20 hover:border-[#1e3a8a] transition-all duration-200"
                    >
                      <Eye size={14} />
                    </button>
                  </div>

                  {/* Expanded details */}
                  {activeProperty === property.id && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.2 }}
                      className="mt-4 pt-4 border-t border-slate-100"
                    >
                      <p className="text-sm text-slate-600 leading-relaxed">{property.description}</p>
                      <a
                        href={`tel:+919766454966`}
                        className="mt-3 flex items-center gap-2 text-[#1e3a8a] text-sm font-semibold hover:underline"
                      >
                        <Phone size={13} />
                        Call +91 97664 54966
                      </a>
                    </motion.div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* CTA Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 rounded-3xl overflow-hidden relative"
          style={{ background: 'linear-gradient(135deg, #0a1628 0%, #1e3a8a 100%)' }}
        >
          <div className="absolute inset-0 opacity-5"
            style={{
              backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
              backgroundSize: '32px 32px'
            }}
          />
          <div className="relative px-8 py-12 lg:px-16 text-center">
            <h3 className="font-playfair text-3xl lg:text-4xl font-bold text-white mb-3">
              Can't Find What You're Looking For?
            </h3>
            <p className="text-white/70 text-lg mb-8 max-w-xl mx-auto">
              Our team has access to 2,500+ properties across Maharashtra. 
              Tell us your requirements and we'll find the perfect match.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <a
                href="tel:+919766454966"
                className="flex items-center gap-2 px-8 py-4 rounded-2xl font-semibold text-[#1e3a8a] bg-white transition-all duration-300 hover:shadow-2xl hover:-translate-y-1"
              >
                <Phone size={16} />
                Call +91 97664 54966
              </a>
              <a
                href="https://wa.me/919766454966"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-8 py-4 rounded-2xl font-semibold text-white border-2 border-white/30 transition-all duration-300 hover:bg-white/10 hover:-translate-y-1"
              >
                WhatsApp Us
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
