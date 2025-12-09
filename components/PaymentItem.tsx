import React, { useState } from 'react';
import { PaymentMethod } from '../types';
import { Copy, Check, Wallet, Landmark } from 'lucide-react';

interface PaymentItemProps {
  method: PaymentMethod;
  index: number;
}

const PaymentItem: React.FC<PaymentItemProps> = ({ method, index }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(method.number);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Determine border color based on prop (using inline styles or mapped classes for dynamic tailwind colors often requires full safelisting, 
  // so we'll use specific mappings here for safety)
  const getColorClass = (color: string) => {
    switch (color) {
      case 'cyan': return 'border-cyan-500 text-cyan-400 shadow-cyan-500/20';
      case 'green': return 'border-green-500 text-green-400 shadow-green-500/20';
      case 'purple': return 'border-purple-500 text-purple-400 shadow-purple-500/20';
      case 'orange': return 'border-orange-500 text-orange-400 shadow-orange-500/20';
      default: return 'border-slate-500 text-slate-400';
    }
  };

  const colorClasses = getColorClass(method.color);

  return (
    <div 
      className={`
        relative group flex items-center justify-between p-4 mb-3 
        bg-slate-900/50 backdrop-blur-md 
        border-l-4 rounded-r-lg ${colorClasses} 
        transition-all duration-300 hover:bg-slate-800/80 hover:scale-[1.02]
        overflow-hidden
      `}
      style={{ animationDelay: `${index * 150}ms` }}
    >
        {/* Background hover effect */}
        <div className={`absolute inset-0 opacity-0 group-hover:opacity-10 bg-gradient-to-r from-transparent via-${method.color}-400 to-transparent transition-opacity duration-500 pointer-events-none`}></div>

      <div className="flex items-center gap-4 z-10">
        <div className={`p-2 rounded-full bg-slate-950 border border-slate-800 ${colorClasses.split(' ')[1]}`}>
          {method.iconType === 'bank' ? <Landmark size={20} /> : <Wallet size={20} />}
        </div>
        <div className="flex flex-col">
          <span className="text-xs font-bold tracking-widest text-slate-500 font-['Orbitron'] uppercase">
            {method.name}
          </span>
          <span className="text-md sm:text-lg font-mono tracking-wide text-slate-200">
            {method.number}
          </span>
        </div>
      </div>

      <button
        onClick={handleCopy}
        className={`
          flex items-center gap-2 px-3 py-1.5 rounded-md
          bg-slate-950 border border-slate-700
          hover:border-${method.color}-500 hover:text-white
          transition-all duration-300 active:scale-95
          z-10
        `}
        aria-label={`Copy ${method.name} number`}
      >
        {copied ? (
          <>
            <span className="text-xs font-bold text-green-400">COPIED</span>
            <Check size={14} className="text-green-400" />
          </>
        ) : (
          <>
            <span className="text-xs font-bold text-slate-400 group-hover:text-white hidden sm:inline">COPY</span>
            <Copy size={14} className="text-slate-400 group-hover:text-white" />
          </>
        )}
      </button>
    </div>
  );
};

export default PaymentItem;