import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Calculator, IndianRupee, Percent, Calendar, PhoneCall } from 'lucide-react';

function formatCurrency(val: number): string {
  if (val >= 10000000) return `₹${(val / 10000000).toFixed(2)} Cr`;
  if (val >= 100000) return `₹${(val / 100000).toFixed(2)} L`;
  return `₹${val.toLocaleString('en-IN')}`;
}

function formatLakh(val: number): string {
  if (val >= 10000000) return `₹${(val / 10000000).toFixed(1)} Cr`;
  return `₹${(val / 100000).toFixed(0)} L`;
}

export default function EMICalculator() {
  const [loanAmount, setLoanAmount] = useState(5000000); // 50L
  const [interestRate, setInterestRate] = useState(8.5);
  const [tenure, setTenure] = useState(20);

  const { emi, totalInterest, totalAmount } = useMemo(() => {
    const p = loanAmount;
    const r = interestRate / 12 / 100;
    const n = tenure * 12;
    if (r === 0) {
      const emiVal = p / n;
      return { emi: emiVal, totalInterest: 0, totalAmount: p };
    }
    const emiVal = (p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    const total = emiVal * n;
    const interest = total - p;
    return { emi: emiVal, totalInterest: interest, totalAmount: total };
  }, [loanAmount, interestRate, tenure]);

  const principalPercent = (loanAmount / (emi * tenure * 12)) * 100;
  const interestPercent = 100 - principalPercent;

  return (
    <section id="emi-calculator" className="relative py-28 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0a1628] via-[#0d2040] to-[#0a1628]" />
      <div className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }}
      />
      <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full blur-3xl opacity-10 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #3b82f6, transparent)' }} />
      <div className="absolute bottom-0 right-1/4 w-64 h-64 rounded-full blur-3xl opacity-8 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #1d4ed8, transparent)' }} />

      <div className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="font-inter text-xs tracking-[0.25em] uppercase text-blue-400 font-semibold mb-4">
              Plan Your Investment
            </div>
            <h2 className="font-playfair text-4xl lg:text-5xl xl:text-6xl font-bold text-white mb-5">
              EMI Calculator
            </h2>
            <p className="text-white/60 text-lg max-w-2xl mx-auto">
              Plan your dream property investment with our intelligent EMI calculator. 
              Get instant estimates and expert loan guidance.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Calculator Inputs */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="rounded-3xl p-8"
            style={{
              background: 'rgba(255,255,255,0.06)',
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)',
              border: '1px solid rgba(255,255,255,0.1)',
            }}
          >
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#1e3a8a] to-[#3b82f6] flex items-center justify-center">
                <Calculator size={18} className="text-white" />
              </div>
              <h3 className="font-playfair text-xl font-bold text-white">Loan Parameters</h3>
            </div>

            <div className="space-y-8">
              {/* Loan Amount */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <label className="flex items-center gap-2 text-sm font-semibold text-white/80">
                    <IndianRupee size={14} className="text-blue-400" />
                    Loan Amount
                  </label>
                  <span className="text-blue-300 font-bold text-sm bg-white/10 px-3 py-1 rounded-lg">
                    {formatLakh(loanAmount)}
                  </span>
                </div>
                <input
                  type="range"
                  min={500000}
                  max={50000000}
                  step={100000}
                  value={loanAmount}
                  onChange={e => setLoanAmount(Number(e.target.value))}
                  className="w-full"
                  style={{
                    background: `linear-gradient(to right, #3b82f6 ${((loanAmount - 500000) / (50000000 - 500000)) * 100}%, rgba(255,255,255,0.15) ${((loanAmount - 500000) / (50000000 - 500000)) * 100}%)`
                  }}
                />
                <div className="flex justify-between text-xs text-white/40 mt-1.5">
                  <span>₹5 L</span>
                  <span>₹5 Cr</span>
                </div>
              </div>

              {/* Interest Rate */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <label className="flex items-center gap-2 text-sm font-semibold text-white/80">
                    <Percent size={14} className="text-blue-400" />
                    Interest Rate
                  </label>
                  <span className="text-blue-300 font-bold text-sm bg-white/10 px-3 py-1 rounded-lg">
                    {interestRate.toFixed(1)}% p.a.
                  </span>
                </div>
                <input
                  type="range"
                  min={6}
                  max={18}
                  step={0.1}
                  value={interestRate}
                  onChange={e => setInterestRate(Number(e.target.value))}
                  className="w-full"
                  style={{
                    background: `linear-gradient(to right, #3b82f6 ${((interestRate - 6) / (18 - 6)) * 100}%, rgba(255,255,255,0.15) ${((interestRate - 6) / (18 - 6)) * 100}%)`
                  }}
                />
                <div className="flex justify-between text-xs text-white/40 mt-1.5">
                  <span>6%</span>
                  <span>18%</span>
                </div>
              </div>

              {/* Tenure */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <label className="flex items-center gap-2 text-sm font-semibold text-white/80">
                    <Calendar size={14} className="text-blue-400" />
                    Loan Tenure
                  </label>
                  <span className="text-blue-300 font-bold text-sm bg-white/10 px-3 py-1 rounded-lg">
                    {tenure} Years
                  </span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={30}
                  step={1}
                  value={tenure}
                  onChange={e => setTenure(Number(e.target.value))}
                  className="w-full"
                  style={{
                    background: `linear-gradient(to right, #3b82f6 ${((tenure - 1) / (30 - 1)) * 100}%, rgba(255,255,255,0.15) ${((tenure - 1) / (30 - 1)) * 100}%)`
                  }}
                />
                <div className="flex justify-between text-xs text-white/40 mt-1.5">
                  <span>1 Year</span>
                  <span>30 Years</span>
                </div>
              </div>
            </div>

            <a
              href="tel:+919766454966"
              className="mt-8 flex items-center justify-center gap-2 w-full py-3.5 rounded-2xl text-sm font-semibold text-white transition-all duration-300 hover:shadow-lg hover:shadow-blue-900/30 hover:-translate-y-0.5"
              style={{ background: 'linear-gradient(135deg, #1e3a8a, #2563eb)' }}
            >
              <PhoneCall size={16} />
              Get Loan Approval Support
            </a>
          </motion.div>

          {/* Results */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="flex flex-col gap-6"
          >
            {/* EMI Display */}
            <div
              className="rounded-3xl p-8 flex-1"
              style={{
                background: 'linear-gradient(135deg, rgba(30,58,138,0.8) 0%, rgba(37,99,235,0.8) 100%)',
                backdropFilter: 'blur(20px)',
                border: '1px solid rgba(59,130,246,0.3)',
              }}
            >
              <div className="text-center mb-8">
                <div className="text-white/70 text-sm font-medium mb-2 tracking-wide uppercase text-xs">
                  Monthly EMI
                </div>
                <div className="font-playfair text-5xl font-bold text-white mb-2">
                  {formatCurrency(emi)}
                </div>
                <div className="text-blue-200 text-sm">Per Month</div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between py-3 border-b border-white/10">
                  <span className="text-white/70 text-sm">Principal Amount</span>
                  <span className="text-white font-semibold">{formatCurrency(loanAmount)}</span>
                </div>
                <div className="flex items-center justify-between py-3 border-b border-white/10">
                  <span className="text-white/70 text-sm">Total Interest</span>
                  <span className="text-orange-300 font-semibold">{formatCurrency(totalInterest)}</span>
                </div>
                <div className="flex items-center justify-between py-3">
                  <span className="text-white/70 text-sm">Total Amount Payable</span>
                  <span className="text-white font-bold text-lg">{formatCurrency(totalAmount)}</span>
                </div>
              </div>
            </div>

            {/* Breakdown */}
            <div
              className="rounded-3xl p-6"
              style={{
                background: 'rgba(255,255,255,0.06)',
                backdropFilter: 'blur(20px)',
                border: '1px solid rgba(255,255,255,0.1)',
              }}
            >
              <h4 className="text-white font-semibold mb-4 text-sm">Payment Breakdown</h4>
              <div className="flex gap-2 h-4 rounded-full overflow-hidden mb-4">
                <div
                  className="bg-gradient-to-r from-blue-400 to-blue-600 rounded-l-full transition-all duration-500"
                  style={{ width: `${Math.min(principalPercent, 100)}%` }}
                />
                <div
                  className="bg-gradient-to-r from-orange-400 to-orange-600 rounded-r-full flex-1 transition-all duration-500"
                />
              </div>
              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-blue-400" />
                  <span className="text-white/70">Principal ({Math.round(principalPercent)}%)</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-orange-400" />
                  <span className="text-white/70">Interest ({Math.round(interestPercent)}%)</span>
                </div>
              </div>

              <div className="mt-4 p-3 rounded-xl bg-green-500/10 border border-green-500/20">
                <p className="text-green-300 text-xs leading-relaxed">
                  💡 <strong>Heera Properties</strong> offers exclusive bank tie-ups for home loans 
                  starting from <strong>7.5% p.a.</strong> Contact us for best rates.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
