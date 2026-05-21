import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { TrendingUp, Users, Home, DollarSign } from 'lucide-react';
import AnimatedCounter from '../components/AnimatedCounter';

const stats = [
  {
    icon: TrendingUp,
    value: 25,
    suffix: '+',
    label: 'Years Experience',
    sub: 'Serving since 1999',
    color: 'from-blue-600 to-blue-400',
    bg: 'bg-blue-50',
    iconColor: 'text-blue-600',
  },
  {
    icon: Users,
    value: 10000,
    suffix: '+',
    label: 'Happy Clients',
    sub: 'Trusted by families',
    color: 'from-indigo-600 to-indigo-400',
    bg: 'bg-indigo-50',
    iconColor: 'text-indigo-600',
  },
  {
    icon: Home,
    value: 2500,
    suffix: '+',
    label: 'Properties Sold',
    sub: 'Across Maharashtra',
    color: 'from-sky-600 to-sky-400',
    bg: 'bg-sky-50',
    iconColor: 'text-sky-600',
  },
  {
    icon: DollarSign,
    value: 500,
    prefix: '₹',
    suffix: 'Cr+',
    label: 'Property Transactions',
    sub: 'In total value',
    color: 'from-blue-700 to-blue-500',
    bg: 'bg-blue-50',
    iconColor: 'text-blue-700',
  },
];

export default function StatsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="stats" className="relative py-20 overflow-hidden" ref={ref}>
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#f0f4ff] to-white" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-200 to-transparent" />

      <div className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="group relative rounded-3xl p-6 lg:p-8 bg-white border border-slate-100 hover-lift cursor-default"
                style={{
                  boxShadow: '0 4px 24px rgba(0, 30, 100, 0.06)',
                }}
              >
                {/* Hover gradient */}
                <div className={`absolute inset-0 rounded-3xl bg-gradient-to-br ${stat.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`} />

                <div className={`w-12 h-12 rounded-2xl ${stat.bg} flex items-center justify-center mb-5`}>
                  <Icon size={22} className={stat.iconColor} strokeWidth={1.8} />
                </div>

                <div className="font-playfair text-3xl lg:text-4xl font-bold text-[#0a1628] mb-1.5">
                  <AnimatedCounter
                    end={stat.value}
                    prefix={stat.prefix || ''}
                    suffix={stat.suffix}
                    duration={2200}
                  />
                </div>

                <div className="font-semibold text-slate-800 text-sm lg:text-base mb-1">
                  {stat.label}
                </div>
                <div className="text-slate-400 text-xs">{stat.sub}</div>

                {/* Bottom accent */}
                <div className={`absolute bottom-0 left-6 right-6 h-0.5 rounded-full bg-gradient-to-r ${stat.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
