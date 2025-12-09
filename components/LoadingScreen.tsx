import React, { useEffect, useState } from 'react';

interface LoadingScreenProps {
  onComplete: () => void;
}

const LoadingScreen: React.FC<LoadingScreenProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        // Random increments for "hacking" feel
        return prev + Math.floor(Math.random() * 5) + 2; 
      });
    }, 50);

    const timeout = setTimeout(() => {
      onComplete();
    }, 2800); // Allow slightly longer than the math implies for visual settle

    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black overflow-hidden">
      {/* Background Grid Animation */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(18,18,18,0.9)_1px,transparent_1px),linear-gradient(90deg,rgba(18,18,18,0.9)_1px,transparent_1px)] bg-[size:40px_40px] opacity-20"></div>
      
      <div className="relative z-10 flex flex-col items-center">
        {/* Pulsing Core */}
        <div className="relative mb-8">
            <div className="absolute inset-0 bg-cyan-500 blur-xl opacity-50 animate-pulse rounded-full"></div>
            <div className="w-24 h-24 border-4 border-cyan-500 rounded-full flex items-center justify-center animate-spin-slow shadow-[0_0_30px_#06b6d4]">
                <div className="w-16 h-16 border-t-4 border-purple-500 rounded-full animate-spin"></div>
            </div>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-3xl font-bold font-['Orbitron'] text-white neon-text-cyan">
                R
            </div>
        </div>

        {/* Text Glitch Effect */}
        <h1 className="text-4xl font-black text-white font-['Orbitron'] tracking-widest mb-2 neon-text-cyan animate-pulse">
            RAFXZ
        </h1>
        <h2 className="text-xl font-bold text-purple-400 font-['Orbitron'] tracking-[0.5em] mb-10">
            PAYMENT
        </h2>

        {/* Cyber Progress Bar */}
        <div className="w-64 sm:w-80 h-4 bg-slate-900 border border-slate-700 rounded-sm relative overflow-hidden">
            <div 
                className="h-full bg-gradient-to-r from-cyan-600 via-cyan-400 to-white transition-all duration-100 ease-out relative"
                style={{ width: `${Math.min(progress, 100)}%` }}
            >
                <div className="absolute right-0 top-0 bottom-0 w-1 bg-white shadow-[0_0_10px_white]"></div>
            </div>
        </div>

        {/* Status Text */}
        <div className="mt-4 font-mono text-xs text-cyan-500 flex items-center gap-2">
            <span className="animate-pulse">➤</span>
            <span>INITIALIZING SECURE GATEWAY...</span>
            <span>{Math.min(progress, 100)}%</span>
        </div>
      </div>
    </div>
  );
};

export default LoadingScreen;