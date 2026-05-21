import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone, Building2 } from 'lucide-react';

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Featured Properties', href: '/featured-properties' },
  { label: 'Auction Properties', href: '/auction-properties' },
  { label: 'About', href: '/#about' },
  { label: 'Services', href: '/#services' },
  { label: 'Contact', href: '/#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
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

  const navBg = scrolled || !isHome
    ? 'bg-white/95 backdrop-blur-xl shadow-[0_4px_30px_rgba(0,30,100,0.08)] border-b border-blue-50'
    : 'bg-transparent';

  const logoColor = scrolled || !isHome ? 'text-[#1e3a8a]' : 'text-white';
  const linkColor = scrolled || !isHome ? 'text-slate-700' : 'text-white/90';
  const linkHoverColor = scrolled || !isHome ? 'hover:text-[#1e3a8a]' : 'hover:text-white';
  const activeLinkColor = scrolled || !isHome ? 'text-[#1e3a8a]' : 'text-white';

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-[1000] transition-all duration-500 ${navBg}`}>
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex items-center justify-between h-20 lg:h-24">
            {/* Logo */}
            <Link to="/" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="flex items-center gap-3 group flex-shrink-0">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300 ${scrolled || !isHome ? 'bg-gradient-to-br from-[#1e3a8a] to-[#3b82f6]' : 'bg-white/20 backdrop-blur-sm border border-white/30'}`}>
                <Building2 size={20} className="text-white" strokeWidth={1.5} />
              </div>
              <div className="leading-none">
                <div className={`font-playfair text-xl font-bold tracking-wide transition-colors duration-300 ${logoColor}`}>
                  Heera
                </div>
                <div className={`font-inter text-[10px] tracking-[0.25em] uppercase transition-colors duration-300 ${scrolled || !isHome ? 'text-[#3b82f6]' : 'text-blue-200'}`}>
                  Properties
                </div>
              </div>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => {
                const isActive = location.pathname === link.href || (link.href !== '/' && location.pathname.startsWith(link.href));
                return (
                  <button
                    key={link.label}
                    onClick={() => handleNavClick(link.href)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 cursor-pointer relative group ${linkColor} ${linkHoverColor} ${isActive ? activeLinkColor : ''}`}
                  >
                    {link.label}
                    {isActive && (
                      <motion.div
                        layoutId="activeNav"
                        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-0.5 bg-blue-500 rounded-full"
                      />
                    )}
                    <span className={`absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 rounded-full transition-all duration-300 group-hover:w-4 ${scrolled || !isHome ? 'bg-blue-500' : 'bg-white'}`} />
                  </button>
                );
              })}
            </div>

            {/* CTA */}
            <div className="hidden lg:flex items-center gap-3">
              <a
                href="tel:+919766454966"
                className={`flex items-center gap-2 text-sm font-medium transition-colors duration-200 ${scrolled || !isHome ? 'text-slate-600 hover:text-[#1e3a8a]' : 'text-white/90 hover:text-white'}`}
              >
                <Phone size={15} strokeWidth={2} />
                +91 97664 54966
              </a>
              <a
                href="tel:+919766454966"
                className="btn-primary text-sm px-6 py-3"
                style={{ borderRadius: '50px', display: 'inline-block', textDecoration: 'none', fontFamily: 'Inter, sans-serif', fontWeight: 600 }}
              >
                Book Consultation
              </a>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className={`lg:hidden p-2 rounded-xl transition-all duration-200 ${scrolled || !isHome ? 'text-slate-700 hover:bg-slate-100' : 'text-white hover:bg-white/10'}`}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[998] lg:hidden"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              initial={{ x: '100%', opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: '100%', opacity: 0 }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="fixed top-0 right-0 bottom-0 w-[80vw] max-w-sm bg-white z-[999] lg:hidden shadow-2xl"
            >
              <div className="flex flex-col h-full">
                {/* Header */}
                <div className="flex items-center justify-between p-6 border-b border-slate-100">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#1e3a8a] to-[#3b82f6] flex items-center justify-center">
                      <Building2 size={18} className="text-white" strokeWidth={1.5} />
                    </div>
                    <div>
                      <div className="font-playfair text-lg font-bold text-[#1e3a8a]">Heera</div>
                      <div className="font-inter text-[9px] tracking-[0.25em] uppercase text-blue-400">Properties</div>
                    </div>
                  </div>
                  <button
                    onClick={() => setMobileOpen(false)}
                    className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 transition-colors"
                  >
                    <X size={20} />
                  </button>
                </div>

                {/* Links */}
                <div className="flex-1 overflow-y-auto py-4">
                  {navLinks.map((link, i) => (
                    <motion.button
                      key={link.label}
                      initial={{ opacity: 0, x: 30 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 }}
                      onClick={() => handleNavClick(link.href)}
                      className="w-full text-left px-6 py-4 text-base font-medium text-slate-700 hover:text-[#1e3a8a] hover:bg-blue-50 transition-all duration-200 border-b border-slate-50"
                    >
                      {link.label}
                    </motion.button>
                  ))}
                </div>

                {/* Footer */}
                <div className="p-6 border-t border-slate-100 space-y-3">
                  <a
                    href="tel:+919766454966"
                    className="flex items-center justify-center gap-2 w-full py-3 px-4 rounded-2xl bg-gradient-to-r from-[#1e3a8a] to-[#2563eb] text-white font-semibold text-sm"
                  >
                    <Phone size={16} />
                    +91 97664 54966
                  </a>
                  <a
                    href="https://wa.me/919766454966"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 w-full py-3 px-4 rounded-2xl border-2 border-[#1e3a8a] text-[#1e3a8a] font-semibold text-sm hover:bg-blue-50 transition-colors"
                  >
                    WhatsApp Us
                  </a>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
