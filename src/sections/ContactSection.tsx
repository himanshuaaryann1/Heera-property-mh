import { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Send, MessageCircle, Clock, CheckCircle } from 'lucide-react';
import CustomDropdown from '../components/CustomDropdown';

const serviceOptions = [
  { value: 'buy', label: 'Buy Property', icon: '🏡' },
  { value: 'sell', label: 'Sell Property', icon: '💰' },
  { value: 'auction', label: 'Bank Auction Properties', icon: '🏦' },
  { value: 'invest', label: 'Investment Consulting', icon: '📈' },
  { value: 'commercial', label: 'Commercial Space', icon: '🏢' },
  { value: 'villa', label: 'Luxury Villa', icon: '🏰' },
];

const budgetOptions = [
  { value: '20-50L', label: '₹20L - ₹50L' },
  { value: '50L-1Cr', label: '₹50L - ₹1 Cr' },
  { value: '1-2Cr', label: '₹1 Cr - ₹2 Cr' },
  { value: '2-5Cr', label: '₹2 Cr - ₹5 Cr' },
  { value: '5Cr+', label: '₹5 Cr+' },
];

const contactInfo = [
  {
    icon: Phone,
    label: 'Call Us',
    value: '+91 97664 54966',
    sub: 'Mon-Sat, 9AM - 7PM',
    href: 'tel:+919766454966',
    color: 'from-blue-500 to-blue-700',
  },
  {
    icon: MessageCircle,
    label: 'WhatsApp',
    value: 'Chat Instantly',
    sub: 'Quick response guaranteed',
    href: 'https://wa.me/919766454966',
    color: 'from-green-500 to-green-700',
  },
  {
    icon: Mail,
    label: 'Email',
    value: 'info@heeraproperties.in',
    sub: 'We reply within 2 hours',
    href: 'mailto:info@heeraproperties.in',
    color: 'from-indigo-500 to-indigo-700',
  },
  {
    icon: MapPin,
    label: 'Visit Us',
    value: 'Nashik, Maharashtra',
    sub: 'By appointment',
    href: 'https://maps.google.com/?q=Nashik,Maharashtra',
    color: 'from-sky-500 to-sky-700',
  },
];

export default function ContactSection() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    service: '',
    budget: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = `Hello Heera Properties!

Name: ${form.name}
Phone: ${form.phone}
Email: ${form.email || 'Not provided'}
Service: ${serviceOptions.find(s => s.value === form.service)?.label || form.service || 'Not specified'}
Budget: ${budgetOptions.find(b => b.value === form.budget)?.label || form.budget || 'Not specified'}
Message: ${form.message || 'No additional message'}

Please get in touch with me.`;
    window.open(`https://wa.me/919766454966?text=${encodeURIComponent(msg)}`, '_blank');
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section id="contact" className="relative py-28 overflow-hidden bg-white">
      {/* Soft background */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-white to-blue-50/30 pointer-events-none" />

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
              Let's Connect
            </div>
            <h2 className="font-playfair text-4xl lg:text-5xl xl:text-6xl font-bold text-[#0a1628] mb-5">
              Contact Us
            </h2>
            <p className="text-slate-500 text-lg max-w-2xl mx-auto">
              Ready to start your property journey? Our expert team is just a call or message away.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* Left: Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-2 space-y-5"
          >
            {/* Info box */}
            <div className="rounded-3xl p-8 text-white overflow-hidden relative"
              style={{ background: 'linear-gradient(135deg, #0a1628 0%, #1e3a8a 100%)' }}>
              <div className="absolute inset-0 opacity-5"
                style={{
                  backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
                  backgroundSize: '24px 24px'
                }}
              />
              <div className="relative">
                <h3 className="font-playfair text-2xl font-bold text-white mb-2">
                  Heera Properties
                </h3>
                <p className="text-blue-200 text-sm mb-6">
                  25+ Years of Excellence in Real Estate
                </p>

                <div className="space-y-4">
                  {contactInfo.map((info, i) => {
                    const Icon = info.icon;
                    return (
                      <a
                        key={i}
                        href={info.href}
                        target={info.href.startsWith('http') ? '_blank' : undefined}
                        rel="noopener noreferrer"
                        className="flex items-center gap-4 group"
                      >
                        <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${info.color} flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-200`}>
                          <Icon size={16} className="text-white" />
                        </div>
                        <div>
                          <div className="text-white/60 text-xs">{info.label}</div>
                          <div className="text-white text-sm font-semibold group-hover:text-blue-300 transition-colors">{info.value}</div>
                          <div className="text-white/40 text-[11px] flex items-center gap-1">
                            <Clock size={9} />
                            {info.sub}
                          </div>
                        </div>
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Google Maps embed */}
            <div className="rounded-3xl overflow-hidden border border-slate-200 shadow-lg" style={{ height: '220px' }}>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d60219.97498440661!2d73.73509385!3d19.9974533!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bddeb5943a8d769%3A0x74d2a34b5d0c1d8!2sNashik%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Nashik Location"
              />
            </div>

            {/* Quick actions */}
            <div className="grid grid-cols-2 gap-3">
              <a
                href="tel:+919766454966"
                className="flex items-center justify-center gap-2 py-3.5 px-4 rounded-2xl font-semibold text-sm text-white transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5"
                style={{ background: 'linear-gradient(135deg, #1e3a8a, #2563eb)' }}
              >
                <Phone size={15} />
                Call Now
              </a>
              <a
                href="https://wa.me/919766454966"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 py-3.5 px-4 rounded-2xl font-semibold text-sm text-white transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5"
                style={{ background: 'linear-gradient(135deg, #25d366, #128c7e)' }}
              >
                <MessageCircle size={15} />
                WhatsApp
              </a>
            </div>
          </motion.div>

          {/* Right: Contact form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-3"
          >
            <div className="rounded-3xl p-8 lg:p-10 bg-white border border-slate-100"
              style={{ boxShadow: '0 20px 60px rgba(0, 30, 100, 0.08)' }}>
              <h3 className="font-playfair text-2xl font-bold text-[#0a1628] mb-2">
                Send Us an Enquiry
              </h3>
              <p className="text-slate-500 text-sm mb-8">
                Fill in your details and we'll get back to you within 30 minutes.
              </p>

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-12 text-center"
                >
                  <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mb-4">
                    <CheckCircle size={32} className="text-green-500" />
                  </div>
                  <h4 className="font-playfair text-2xl font-bold text-[#0a1628] mb-2">
                    Enquiry Sent!
                  </h4>
                  <p className="text-slate-500">Our team will contact you within 30 minutes.</p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase tracking-wide">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        value={form.name}
                        onChange={e => setForm({ ...form, name: e.target.value })}
                        placeholder="Enter your full name"
                        className="luxury-input"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase tracking-wide">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        value={form.phone}
                        onChange={e => setForm({ ...form, phone: e.target.value })}
                        placeholder="+91 XXXXX XXXXX"
                        className="luxury-input"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase tracking-wide">
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={e => setForm({ ...form, email: e.target.value })}
                      placeholder="your@email.com"
                      className="luxury-input"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase tracking-wide">
                        Service Required
                      </label>
                      <CustomDropdown
                        options={serviceOptions}
                        value={form.service}
                        onChange={v => setForm({ ...form, service: v })}
                        placeholder="Select service..."
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase tracking-wide">
                        Budget Range
                      </label>
                      <CustomDropdown
                        options={budgetOptions}
                        value={form.budget}
                        onChange={v => setForm({ ...form, budget: v })}
                        placeholder="Select budget..."
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase tracking-wide">
                      Message
                    </label>
                    <textarea
                      value={form.message}
                      onChange={e => setForm({ ...form, message: e.target.value })}
                      placeholder="Tell us about your property requirements..."
                      rows={4}
                      className="luxury-input resize-none"
                      style={{ height: 'auto', minHeight: '100px' }}
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-2.5 py-4 px-8 rounded-2xl font-semibold text-white text-sm tracking-wide transition-all duration-300 hover:shadow-xl hover:shadow-blue-900/25 hover:-translate-y-0.5 active:scale-95"
                    style={{ background: 'linear-gradient(135deg, #1e3a8a 0%, #2563eb 100%)' }}
                  >
                    <Send size={16} />
                    Send Enquiry via WhatsApp
                  </button>

                  <p className="text-center text-xs text-slate-400">
                    Your information is confidential and secure. No spam guaranteed.
                  </p>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
