import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Check } from 'lucide-react';

interface Option {
  value: string;
  label: string;
  icon?: string;
}

interface Props {
  options: Option[];
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
}

export default function CustomDropdown({ options, value, onChange, placeholder = 'Select...', className = '' }: Props) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const selected = options.find(o => o.value === value);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div ref={containerRef} className={`relative select-none ${className}`}>
      {/* Trigger */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={`w-full flex items-center justify-between px-4 py-3.5 rounded-2xl text-left transition-all duration-200 cursor-pointer ${
          isOpen
            ? 'bg-white border-2 border-blue-500 shadow-[0_0_0_4px_rgba(59,130,246,0.1)]'
            : 'bg-white border-2 border-slate-200 hover:border-blue-300 shadow-sm hover:shadow-md'
        }`}
      >
        <span className={`text-sm font-medium ${selected ? 'text-slate-800' : 'text-slate-400'}`}>
          {selected ? (
            <span className="flex items-center gap-2">
              {selected.icon && <span>{selected.icon}</span>}
              {selected.label}
            </span>
          ) : placeholder}
        </span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.2, ease: 'easeInOut' }}
        >
          <ChevronDown size={18} className={`flex-shrink-0 transition-colors ${isOpen ? 'text-blue-500' : 'text-slate-400'}`} />
        </motion.div>
      </button>

      {/* Dropdown Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.97 }}
            transition={{ duration: 0.18, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="absolute top-full left-0 right-0 mt-2 z-[1100] rounded-2xl overflow-hidden"
            style={{
              background: 'rgba(255, 255, 255, 0.97)',
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)',
              border: '1.5px solid rgba(226, 232, 240, 0.8)',
              boxShadow: '0 20px 50px -10px rgba(0, 30, 100, 0.2), 0 4px 15px rgba(0, 0, 0, 0.08)',
            }}
          >
            <div className="py-2 max-h-64 overflow-y-auto">
              {options.map((option, i) => {
                const isSelected = option.value === value;
                return (
                  <motion.button
                    key={option.value}
                    type="button"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.03 }}
                    onClick={() => {
                      onChange(option.value);
                      setIsOpen(false);
                    }}
                    className={`w-full flex items-center justify-between px-4 py-3 text-left text-sm font-medium transition-all duration-150 cursor-pointer ${
                      isSelected
                        ? 'bg-blue-50 text-[#1e3a8a]'
                        : 'text-slate-700 hover:bg-slate-50 hover:text-[#1e3a8a]'
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      {option.icon && <span className="text-base">{option.icon}</span>}
                      {option.label}
                    </span>
                    {isSelected && (
                      <Check size={15} className="text-blue-500 flex-shrink-0" />
                    )}
                  </motion.button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
