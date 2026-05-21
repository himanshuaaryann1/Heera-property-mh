import { useNavigate, useLocation } from 'react-router-dom';
import { Phone, Mail, MapPin, Building2, ArrowRight } from 'lucide-react';

const quickLinks = [
  { label: 'Home', href: '/' },
  { label: 'Featured Properties', href: '/featured-properties' },
  { label: 'Auction Properties', href: '/auction-properties' },
  { label: 'About Us', href: '/#about' },
  { label: 'Services', href: '/#services' },
  { label: 'EMI Calculator', href: '/#emi-calculator' },
  { label: 'Contact', href: '/#contact' },
];

const services = [
  'Buy Property',
  'Sell Property',
  'Bank Auction Properties',
  'Investment Consulting',
  'Commercial Spaces',
  'Luxury Villas',
];

export default function Footer() {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLink = (href: string) => {
    if (href.startsWith('/#')) {
      const id = href.replace('/#', '');
      if (location.pathname !== '/') {
        navigate('/');
        setTimeout(() => {
          const el = document.getElementById(id);
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 300);
      } else {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      navigate(href);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer className="relative bg-[#0a1628] text-white overflow-hidden">
      {/* Top gradient bar */}
      <div className="h-1 w-full bg-gradient-to-r from-[#1e3a8a] via-[#3b82f6] to-[#1e3a8a]" />

      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }} />
      </div>

      <div className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10 pt-20 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#1e3a8a] to-[#3b82f6] flex items-center justify-center">
                <Building2 size={20} className="text-white" strokeWidth={1.5} />
              </div>
              <div>
                <div className="font-playfair text-2xl font-bold text-white">Heera</div>
                <div className="font-inter text-[10px] tracking-[0.25em] uppercase text-blue-400">Properties</div>
              </div>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              Nashik's most trusted luxury real estate brand with 25+ years of excellence. 
              We turn your dream property aspirations into reality with unmatched expertise and integrity.
            </p>
            <div className="flex items-center gap-3">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map(i => (
                  <div key={i} className={`w-8 h-8 rounded-full border-2 border-[#0a1628] bg-gradient-to-br ${
                    i === 1 ? 'from-blue-400 to-blue-600' :
                    i === 2 ? 'from-indigo-400 to-indigo-600' :
                    i === 3 ? 'from-sky-400 to-sky-600' :
                    'from-blue-300 to-blue-500'
                  }`} />
                ))}
              </div>
              <span className="text-slate-400 text-xs">10,000+ Happy Clients</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-playfair text-lg font-semibold text-white mb-6 relative">
              Quick Links
              <span className="absolute -bottom-2 left-0 w-8 h-0.5 bg-gradient-to-r from-blue-500 to-transparent rounded-full" />
            </h4>
            <ul className="space-y-3">
              {quickLinks.map(link => (
                <li key={link.label}>
                  <button
                    onClick={() => handleLink(link.href)}
                    className="flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors duration-200 group cursor-pointer"
                  >
                    <ArrowRight size={12} className="text-blue-500 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all duration-200" />
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-playfair text-lg font-semibold text-white mb-6 relative">
              Our Services
              <span className="absolute -bottom-2 left-0 w-8 h-0.5 bg-gradient-to-r from-blue-500 to-transparent rounded-full" />
            </h4>
            <ul className="space-y-3">
              {services.map(service => (
                <li key={service} className="flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors duration-200 cursor-default">
                  <span className="w-1 h-1 rounded-full bg-blue-500 flex-shrink-0" />
                  {service}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-playfair text-lg font-semibold text-white mb-6 relative">
              Get In Touch
              <span className="absolute -bottom-2 left-0 w-8 h-0.5 bg-gradient-to-r from-blue-500 to-transparent rounded-full" />
            </h4>
            <div className="space-y-4">
              <a
                href="tel:+919766454966"
                className="flex items-start gap-3 group"
              >
                <div className="w-9 h-9 rounded-lg bg-blue-900/40 flex items-center justify-center flex-shrink-0 group-hover:bg-blue-800/60 transition-colors">
                  <Phone size={15} className="text-blue-400" />
                </div>
                <div>
                  <div className="text-xs text-slate-500 mb-0.5">Call Us</div>
                  <div className="text-sm text-white font-medium">+91 97664 54966</div>
                </div>
              </a>
              <a
                href="mailto:info@heeraproperties.in"
                className="flex items-start gap-3 group"
              >
                <div className="w-9 h-9 rounded-lg bg-blue-900/40 flex items-center justify-center flex-shrink-0 group-hover:bg-blue-800/60 transition-colors">
                  <Mail size={15} className="text-blue-400" />
                </div>
                <div>
                  <div className="text-xs text-slate-500 mb-0.5">Email</div>
                  <div className="text-sm text-white font-medium">info@heeraproperties.in</div>
                </div>
              </a>
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-blue-900/40 flex items-center justify-center flex-shrink-0">
                  <MapPin size={15} className="text-blue-400" />
                </div>
                <div>
                  <div className="text-xs text-slate-500 mb-0.5">Location</div>
                  <div className="text-sm text-white font-medium">Nashik, Maharashtra</div>
                </div>
              </div>

              {/* WhatsApp */}
              <a
                href="https://wa.me/919766454966"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 mt-2 py-2.5 px-4 rounded-xl text-sm font-semibold text-white transition-all duration-200 hover:shadow-lg hover:shadow-green-900/30"
                style={{ background: 'linear-gradient(135deg, #25d366, #128c7e)' }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-slate-500 text-sm text-center md:text-left">
              © 2025 Heera Properties. All rights reserved. | Nashik, Maharashtra
            </p>
            <p className="text-slate-600 text-xs">
              RERA Registered | ISO Certified | 25+ Years of Excellence
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
