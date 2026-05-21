import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Building2, Gavel, AlertCircle, CheckCircle, Filter, ChevronRight } from 'lucide-react';
import CustomDropdown from '../components/CustomDropdown';

const budgetOptions = [
  { value: 'all', label: 'All Budgets' },
  { value: '10-30L', label: '₹10L - ₹30L' },
  { value: '30-75L', label: '₹30L - ₹75L' },
  { value: '75L-1.5Cr', label: '₹75L - ₹1.5 Cr' },
  { value: '1.5Cr+', label: '₹1.5 Cr+' },
];

const typeOptions = [
  { value: 'all', label: 'All Types' },
  { value: 'residential', label: 'Residential' },
  { value: 'commercial', label: 'Commercial' },
  { value: 'land', label: 'Land / Plot' },
  { value: 'industrial', label: 'Industrial' },
];

const cityOptions = [
  { value: 'all', label: 'All Cities' },
  { value: 'nashik', label: 'Nashik' },
  { value: 'mumbai', label: 'Mumbai' },
  { value: 'pune', label: 'Pune' },
  { value: 'thane', label: 'Thane' },
];

const bankOptions = [
  { value: 'all', label: 'All Banks' },
  { value: 'sbi', label: 'SBI' },
  { value: 'hdfc', label: 'HDFC Bank' },
  { value: 'icici', label: 'ICICI Bank' },
  { value: 'bank-of-maharashtra', label: 'Bank of Maharashtra' },
  { value: 'pnb', label: 'PNB' },
];

const auctionProperties = [
  {
    id: 1,
    title: 'SBI Auction: 3BHK Premium Flat',
    location: 'Gangapur Road, Nashik',
    city: 'nashik',
    bank: 'SBI',
    bankFull: 'State Bank of India',
    reservePrice: '₹48 L',
    marketValue: '₹72 L',
    discount: '33%',
    priceRange: '30-75L',
    type: 'residential',
    area: '1450 sq.ft',
    image: '/images/apartment-1.jpg',
    auctionDate: 'Feb 15, 2025',
    roi: '14-18%',
    status: 'Upcoming',
    highlights: ['Bank Verified', 'Clear Title', 'Ready to Move'],
    emi: '₹38,500/mo',
    deposit: '₹4.8 L',
    description: 'Excellent investment opportunity — SBI auction property in prime Nashik location. Grab at 33% below market value.',
  },
  {
    id: 2,
    title: 'HDFC Distress Sale: Commercial',
    location: 'College Road, Nashik',
    city: 'nashik',
    bank: 'HDFC',
    bankFull: 'HDFC Bank',
    reservePrice: '₹85 L',
    marketValue: '₹1.3 Cr',
    discount: '35%',
    priceRange: '75L-1.5Cr',
    type: 'commercial',
    area: '2200 sq.ft',
    image: '/images/commercial-1.jpg',
    auctionDate: 'Feb 22, 2025',
    roi: '16-20%',
    status: 'Active',
    highlights: ['High ROI', 'Prime Location', 'Ready for Tenancy'],
    emi: '₹68,000/mo',
    deposit: '₹8.5 L',
    description: 'HDFC Bank auction of prime commercial space in Nashik\'s busiest corridor. Exceptional ROI opportunity.',
  },
  {
    id: 3,
    title: 'ICICI Auction: Independent Villa',
    location: 'Panchavati, Nashik',
    city: 'nashik',
    bank: 'ICICI',
    bankFull: 'ICICI Bank',
    reservePrice: '₹1.8 Cr',
    marketValue: '₹2.8 Cr',
    discount: '36%',
    priceRange: '1.5Cr+',
    type: 'residential',
    area: '3800 sq.ft',
    image: '/images/villa-1.jpg',
    auctionDate: 'Mar 5, 2025',
    roi: '18-22%',
    status: 'Upcoming',
    highlights: ['Corner Plot', 'Massive Discount', 'Garden Area'],
    emi: '₹1,44,000/mo',
    deposit: '₹18 L',
    description: 'Rare ICICI Bank auction of an independent villa in Nashik\'s premium Panchavati area. Breathtaking ROI potential.',
  },
  {
    id: 4,
    title: 'BOM Auction: Residential Plot',
    location: 'Satpur, Nashik',
    city: 'nashik',
    bank: 'bank-of-maharashtra',
    bankFull: 'Bank of Maharashtra',
    reservePrice: '₹22 L',
    marketValue: '₹38 L',
    discount: '42%',
    priceRange: '10-30L',
    type: 'land',
    area: '2400 sq.ft',
    image: '/images/auction-1.jpg',
    auctionDate: 'Feb 10, 2025',
    roi: '25-30%',
    status: 'Active',
    highlights: ['Best ROI', 'NA Plot', 'Clear Documents'],
    emi: '₹17,600/mo',
    deposit: '₹2.2 L',
    description: 'Bank of Maharashtra auction of NA plot in Nashik\'s upcoming Satpur zone. Massive 42% discount with huge appreciation potential.',
  },
  {
    id: 5,
    title: 'SBI Auction: Industrial Shed',
    location: 'MIDC, Nashik',
    city: 'nashik',
    bank: 'SBI',
    bankFull: 'State Bank of India',
    reservePrice: '₹1.2 Cr',
    marketValue: '₹1.9 Cr',
    discount: '37%',
    priceRange: '1.5Cr+',
    type: 'industrial',
    area: '8500 sq.ft',
    image: '/images/commercial-1.jpg',
    auctionDate: 'Mar 12, 2025',
    roi: '20-25%',
    status: 'Upcoming',
    highlights: ['MIDC Location', 'Industrial Zone', 'Immediate Occupation'],
    emi: '₹96,000/mo',
    deposit: '₹12 L',
    description: 'SBI auction of MIDC industrial shed in Nashik\'s prime industrial corridor. Ideal for manufacturing and warehousing.',
  },
  {
    id: 6,
    title: 'PNB Distress Sale: 2BHK Flat',
    location: 'Mumbai Naka, Nashik',
    city: 'nashik',
    bank: 'PNB',
    bankFull: 'Punjab National Bank',
    reservePrice: '₹32 L',
    marketValue: '₹52 L',
    discount: '38%',
    priceRange: '30-75L',
    type: 'residential',
    area: '980 sq.ft',
    image: '/images/apartment-1.jpg',
    auctionDate: 'Feb 28, 2025',
    roi: '16-20%',
    status: 'Active',
    highlights: ['Budget Pick', 'Metro Area', 'High Rental Yield'],
    emi: '₹25,600/mo',
    deposit: '₹3.2 L',
    description: 'PNB distress sale of 2BHK flat in Nashik\'s rapidly growing Mumbai Naka zone. Excellent rental income potential.',
  },
];

const statusColors: Record<string, { bg: string; text: string; dot: string }> = {
  'Active': { bg: 'bg-green-50', text: 'text-green-700', dot: 'bg-green-500' },
  'Upcoming': { bg: 'bg-amber-50', text: 'text-amber-700', dot: 'bg-amber-500' },
  'Closed': { bg: 'bg-red-50', text: 'text-red-700', dot: 'bg-red-500' },
};

const bankColorMap: Record<string, string> = {
  'SBI': 'from-blue-700 to-blue-900',
  'HDFC': 'from-red-600 to-red-800',
  'ICICI': 'from-orange-600 to-orange-800',
  'bank-of-maharashtra': 'from-blue-600 to-blue-800',
  'PNB': 'from-indigo-600 to-indigo-800',
};

export default function AuctionPropertiesPage() {
  const [budget, setBudget] = useState('all');
  const [type, setType] = useState('all');
  const [city, setCity] = useState('all');
  const [bank, setBank] = useState('all');

  const filtered = auctionProperties.filter(p => {
    if (budget !== 'all' && p.priceRange !== budget) return false;
    if (type !== 'all' && p.type !== type) return false;
    if (city !== 'all' && p.city !== city) return false;
    if (bank !== 'all' && p.bank !== bank) return false;
    return true;
  });

  const handleInquiry = (p: typeof auctionProperties[0]) => {
    const msg = `Hello Heera Properties! I'm interested in the bank auction property "${p.title}" at ${p.location}. Reserve Price: ${p.reservePrice}. Please guide me through the process.`;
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
        style={{ background: 'linear-gradient(135deg, #0a1628 0%, #0d2040 50%, #1e3a8a 100%)' }}>
        <div className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
            backgroundSize: '32px 32px'
          }}
        />
        <div className="absolute top-0 right-0 w-1/3 h-full opacity-10"
          style={{ background: 'radial-gradient(circle at 70% 50%, #3b82f6, transparent)' }} />
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white to-transparent" />

        <div className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10 py-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6"
              style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.15)' }}>
              <Gavel size={14} className="text-blue-300" />
              <span className="text-blue-200 text-sm font-medium tracking-wide">Bank Auction & Distress Sales</span>
            </div>

            <h1 className="font-playfair text-5xl lg:text-6xl xl:text-7xl font-bold text-white mb-4">
              Auction Properties
            </h1>
            <p className="text-white/70 text-xl max-w-2xl mb-8">
              Exclusive bank auction and distress sale properties at 20–45% below market value. 
              Maximum ROI. Verified by Heera Properties experts.
            </p>

            {/* Investment highlights */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl">
              {[
                { label: 'Avg Discount', value: '35%' },
                { label: 'Avg ROI', value: '18-25%' },
                { label: 'Properties', value: '50+' },
                { label: 'Banks Tied Up', value: '15+' },
              ].map((stat) => (
                <div key={stat.label} className="text-center px-4 py-3 rounded-2xl"
                  style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.12)' }}>
                  <div className="font-playfair text-2xl font-bold text-white">{stat.value}</div>
                  <div className="text-white/60 text-xs mt-0.5">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Disclaimer */}
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10 py-6">
        <div className="flex items-start gap-3 px-5 py-4 rounded-2xl bg-amber-50 border border-amber-200">
          <AlertCircle size={18} className="text-amber-600 mt-0.5 flex-shrink-0" />
          <p className="text-amber-800 text-sm leading-relaxed">
            <strong>Important:</strong> Bank auction properties require proper due diligence. 
            Heera Properties provides end-to-end guidance including legal verification, loan assistance, 
            and bid support. Contact us before bidding.
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="sticky top-20 lg:top-24 z-[500] bg-white/90 backdrop-blur-xl border-b border-slate-100 shadow-sm">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10 py-4">
          <div className="flex flex-wrap gap-3 items-center">
            <div className="flex items-center gap-1.5 text-slate-500 text-sm font-medium hidden sm:flex">
              <Filter size={14} />
              Filters:
            </div>
            <div className="flex flex-wrap gap-3 flex-1">
              <div className="w-full sm:w-44">
                <CustomDropdown options={budgetOptions} value={budget} onChange={setBudget} placeholder="Budget" />
              </div>
              <div className="w-full sm:w-44">
                <CustomDropdown options={typeOptions} value={type} onChange={setType} placeholder="Property Type" />
              </div>
              <div className="w-full sm:w-40">
                <CustomDropdown options={cityOptions} value={city} onChange={setCity} placeholder="City" />
              </div>
              <div className="w-full sm:w-44">
                <CustomDropdown options={bankOptions} value={bank} onChange={setBank} placeholder="Bank" />
              </div>
            </div>
            <div className="text-slate-500 text-sm">{filtered.length} found</div>
          </div>
        </div>
      </div>

      {/* Properties */}
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10 py-12">
        {filtered.length === 0 ? (
          <div className="text-center py-24">
            <Gavel size={48} className="text-slate-300 mx-auto mb-4" />
            <h3 className="font-playfair text-2xl font-bold text-[#0a1628] mb-2">No Properties Found</h3>
            <p className="text-slate-500 mb-6">Try adjusting your filters.</p>
            <button
              onClick={() => { setBudget('all'); setType('all'); setCity('all'); setBank('all'); }}
              className="px-6 py-3 rounded-2xl text-sm font-semibold text-white"
              style={{ background: 'linear-gradient(135deg, #1e3a8a, #2563eb)' }}
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
            {filtered.map((property, i) => {
              const status = statusColors[property.status];
              const bankColor = bankColorMap[property.bank] || 'from-blue-600 to-blue-800';

              return (
                <motion.div
                  key={property.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className="group bg-white rounded-3xl overflow-hidden border border-slate-100 hover-lift"
                  style={{ boxShadow: '0 4px 20px rgba(0, 30, 100, 0.06)' }}
                >
                  {/* Image */}
                  <div className="relative h-[220px] overflow-hidden">
                    <img
                      src={property.image}
                      alt={property.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />

                    {/* Bank badge */}
                    <div className="absolute top-4 left-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-bold text-white bg-gradient-to-r ${bankColor}`}>
                        {property.bankFull}
                      </span>
                    </div>

                    {/* Status */}
                    <div className="absolute top-4 right-4">
                      <span className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${status.bg} ${status.text}`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${status.dot}`} />
                        {property.status}
                      </span>
                    </div>

                    {/* Prices */}
                    <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                      <div>
                        <div className="text-white/70 text-xs mb-0.5">Reserve Price</div>
                        <div className="text-white font-bold text-xl">{property.reservePrice}</div>
                      </div>
                      <div className="text-right">
                        <div className="text-white/70 text-xs mb-0.5">Market Value</div>
                        <div className="text-white/80 text-sm line-through">{property.marketValue}</div>
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    {/* Discount badge */}
                    <div className="flex items-center gap-3 mb-3">
                      <span className="px-3 py-1 rounded-full text-xs font-bold text-white"
                        style={{ background: 'linear-gradient(135deg, #16a34a, #15803d)' }}>
                        🎯 {property.discount} Below Market
                      </span>
                      <span className="px-3 py-1 rounded-full text-xs font-semibold text-blue-700 bg-blue-50">
                        ROI: {property.roi}
                      </span>
                    </div>

                    <h3 className="font-playfair text-xl font-bold text-[#0a1628] mb-2 leading-tight">
                      {property.title}
                    </h3>

                    <div className="flex items-center gap-1.5 text-slate-500 text-sm mb-3">
                      <MapPin size={13} className="text-blue-400 flex-shrink-0" />
                      {property.location}
                    </div>

                    <p className="text-slate-500 text-sm leading-relaxed mb-4 line-clamp-2">
                      {property.description}
                    </p>

                    {/* Property Details */}
                    <div className="grid grid-cols-3 gap-2 mb-4">
                      <div className="text-center py-2 rounded-xl bg-slate-50">
                        <Building2 size={14} className="text-blue-400 mx-auto mb-1" />
                        <div className="text-xs text-slate-600 font-medium">{property.area}</div>
                      </div>
                      <div className="text-center py-2 rounded-xl bg-blue-50">
                        <div className="text-xs text-blue-600 font-bold">{property.emi}</div>
                        <div className="text-[10px] text-blue-400">EMI/month</div>
                      </div>
                      <div className="text-center py-2 rounded-xl bg-amber-50">
                        <div className="text-xs text-amber-700 font-bold">{property.deposit}</div>
                        <div className="text-[10px] text-amber-500">Deposit</div>
                      </div>
                    </div>

                    {/* Auction date */}
                    <div className="flex items-center justify-between text-sm mb-4 px-3 py-2.5 rounded-xl bg-slate-50">
                      <span className="text-slate-500">Auction Date:</span>
                      <span className="font-bold text-[#1e3a8a]">{property.auctionDate}</span>
                    </div>

                    {/* Highlights */}
                    <div className="flex flex-wrap gap-2 mb-5">
                      {property.highlights.map(h => (
                        <span key={h} className="flex items-center gap-1 text-xs font-medium text-green-700 bg-green-50 px-2.5 py-1 rounded-full">
                          <CheckCircle size={10} />
                          {h}
                        </span>
                      ))}
                    </div>

                    {/* Actions */}
                    <div className="flex gap-3">
                      <button
                        onClick={() => handleInquiry(property)}
                        className="flex-1 flex items-center justify-center gap-2 py-3 rounded-2xl text-sm font-semibold text-white transition-all duration-300 hover:shadow-lg hover:shadow-blue-900/20 hover:-translate-y-0.5"
                        style={{ background: 'linear-gradient(135deg, #1e3a8a, #2563eb)' }}
                      >
                        <Phone size={14} />
                        Get Auction Details
                      </button>
                      <a
                        href="https://wa.me/919766454966"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-2 py-3 px-4 rounded-2xl text-sm font-semibold text-white transition-all duration-200 hover:shadow-lg"
                        style={{ background: 'linear-gradient(135deg, #25d366, #128c7e)' }}
                      >
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="white">
                          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                        </svg>
                      </a>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}

        {/* Why Invest Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20"
        >
          <div className="text-center mb-12">
            <div className="font-inter text-xs tracking-[0.25em] uppercase text-blue-500 font-semibold mb-4">Why Choose Auction</div>
            <h2 className="font-playfair text-4xl font-bold text-[#0a1628] mb-4">Why Invest in Bank Auction Properties?</h2>
            <p className="text-slate-500 text-lg max-w-2xl mx-auto">
              Bank auction properties offer some of the highest ROI opportunities in real estate.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: '💰', title: 'Below Market Price', desc: 'Get properties at 20-45% below the actual market value — massive instant equity gain.' },
              { icon: '🏦', title: 'Bank Verified', desc: 'All properties are legally verified by banks. Minimal risk of title disputes.' },
              { icon: '📈', title: 'High ROI', desc: 'Average returns of 18-25% p.a. — far superior to FDs, mutual funds or gold.' },
              { icon: '🛡️', title: 'Heera Guidance', desc: 'Our experts guide you through the entire process — from bidding to registration.' },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="rounded-3xl p-6 bg-white border border-slate-100"
                style={{ boxShadow: '0 4px 20px rgba(0, 30, 100, 0.06)' }}
              >
                <div className="text-4xl mb-4">{item.icon}</div>
                <h4 className="font-playfair text-lg font-bold text-[#0a1628] mb-2">{item.title}</h4>
                <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 rounded-3xl overflow-hidden"
          style={{ background: 'linear-gradient(135deg, #0a1628, #1e3a8a)' }}
        >
          <div className="px-8 py-12 lg:px-16 flex flex-col lg:flex-row items-center justify-between gap-8">
            <div>
              <h3 className="font-playfair text-3xl font-bold text-white mb-2">
                Get Exclusive Auction Alerts
              </h3>
              <p className="text-white/70">
                Be the first to know about new bank auction properties. Our experts will guide you.
              </p>
            </div>
            <div className="flex flex-wrap gap-4 flex-shrink-0">
              <a
                href="tel:+919766454966"
                className="flex items-center gap-2 px-8 py-4 rounded-2xl font-semibold text-[#1e3a8a] bg-white transition-all duration-300 hover:shadow-xl hover:-translate-y-1 whitespace-nowrap"
              >
                <Phone size={16} />
                Call Now
              </a>
              <a
                href="https://wa.me/919766454966?text=I%20want%20exclusive%20auction%20property%20alerts%20from%20Heera%20Properties"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-8 py-4 rounded-2xl font-semibold text-white border-2 border-white/30 transition-all duration-300 hover:bg-white/10 hover:-translate-y-1 whitespace-nowrap"
              >
                Get Alerts on WhatsApp
                <ChevronRight size={16} />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
