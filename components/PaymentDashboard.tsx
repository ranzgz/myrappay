import React, { useState } from 'react';
import NeonFrame from './NeonFrame';
import PaymentItem from './PaymentItem';
import { PAYMENT_METHODS, APP_NAME } from '../constants';
import { ShieldCheck, Wifi, X, Maximize2 } from 'lucide-react';

const PaymentDashboard: React.FC = () => {
  const [isQrModalOpen, setIsQrModalOpen] = useState(false);

  return (
    <div className="min-h-screen w-full flex items-center justify-center p-4 relative overflow-hidden">
      
      {/* Dynamic Background Elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-900/20 rounded-full blur-[100px] animate-bg-pulse"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-cyan-900/20 rounded-full blur-[100px] animate-bg-pulse" style={{ animationDelay: '2s' }}></div>

      {/* QR Code Modal Overlay */}
      {isQrModalOpen && (
        <div 
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md p-4 animate-[fadeIn_0.2s_ease-out]"
            onClick={() => setIsQrModalOpen(false)}
        >
            <div 
                className="relative max-w-lg w-full transform transition-all animate-[scaleUp_0.3s_ease-out]" 
                onClick={(e) => e.stopPropagation()}
            >
                <button 
                    onClick={() => setIsQrModalOpen(false)}
                    className="absolute -top-12 right-0 p-2 text-slate-400 hover:text-white hover:bg-white/10 rounded-full transition-all"
                >
                    <X size={24} />
                </button>
                
                <NeonFrame>
                    <div className="bg-white p-4 rounded-lg relative overflow-hidden">
                         <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-400/5 to-transparent animate-scanline pointer-events-none"></div>
                         <img 
                            src="https://files.catbox.moe/3unbql.jpg" 
                            alt="Large QRIS Code" 
                            className="w-full h-auto object-contain"
                        />
                    </div>
                    <div className="text-center mt-3 mb-1">
                         <span className="text-xl font-bold text-cyan-400 font-['Orbitron'] tracking-[0.2em] neon-text-cyan">SCAN QRIS</span>
                    </div>
                </NeonFrame>
            </div>
        </div>
      )}

      {/* Main Card */}
      <div className={`relative w-full max-w-md z-10 animate-float transition-all duration-300 ${isQrModalOpen ? 'blur-sm scale-95 opacity-50 pointer-events-none' : ''}`}>
        
        {/* Header Section */}
        <div className="text-center mb-8 relative">
           <div className="inline-flex items-center justify-center gap-2 px-4 py-1 border border-cyan-500/30 rounded-full bg-cyan-950/30 backdrop-blur-sm mb-4">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
              <span className="text-xs text-cyan-300 font-mono tracking-widest">SYSTEM ONLINE</span>
           </div>
           
           <h1 className="text-4xl md:text-5xl font-black font-['Orbitron'] text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-white to-purple-400 drop-shadow-[0_0_10px_rgba(6,182,212,0.5)]">
             {APP_NAME}
           </h1>
           <p className="text-slate-400 font-['Rajdhani'] tracking-widest text-sm mt-1 uppercase">
             Secure Digital Transaction Hub
           </p>
        </div>

        {/* QR Section */}
        <div className="flex justify-center mb-10">
            <div 
                className="cursor-pointer transition-transform duration-300 hover:scale-105 active:scale-95 group relative"
                onClick={() => setIsQrModalOpen(true)}
            >
                <NeonFrame>
                    <div className="relative w-48 h-48 bg-white p-2 flex items-center justify-center">
                        <img 
                            src="https://files.catbox.moe/3unbql.jpg" 
                            alt="QRIS Code" 
                            className="w-full h-full object-contain"
                        />
                        <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-20">
                            <ShieldCheck size={40} className="text-cyan-600" />
                        </div>
                        
                        {/* Hover Overlay */}
                        <div className="absolute inset-0 bg-black/40 backdrop-blur-[1px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center gap-2">
                             <Maximize2 className="text-cyan-400 drop-shadow-[0_0_5px_rgba(6,182,212,0.8)]" size={32} />
                        </div>
                    </div>
                    {/* QR Footer inside frame */}
                    <div className="absolute bottom-0 left-0 right-0 bg-black/60 backdrop-blur-sm p-1 text-center">
                        <span className="text-[10px] font-mono text-cyan-300 tracking-wider group-hover:text-white transition-colors">TAP TO EXPAND</span>
                    </div>
                </NeonFrame>
            </div>
        </div>

        {/* Payment Methods List */}
        <div className="space-y-4 px-2">
            <div className="flex items-center justify-between mb-2 px-2">
                <h3 className="text-sm font-bold text-slate-500 font-['Orbitron'] uppercase tracking-widest">Payment Methods</h3>
                <Wifi size={14} className="text-slate-600 animate-pulse" />
            </div>

            {PAYMENT_METHODS.map((method, idx) => (
                <PaymentItem key={method.id} method={method} index={idx} />
            ))}
        </div>

        {/* Footer */}
        <div className="mt-12 text-center">
            <p className="text-[10px] text-slate-600 font-mono">
                SECURE ENCRYPTED CONNECTION • ID: RAFXZ-8892
            </p>
        </div>
      </div>
      
      <style>{`
        @keyframes scaleUp {
            from { transform: scale(0.9); opacity: 0; }
            to { transform: scale(1); opacity: 1; }
        }
      `}</style>
    </div>
  );
};

export default PaymentDashboard;