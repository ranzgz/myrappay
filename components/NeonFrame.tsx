import React from 'react';

interface NeonFrameProps {
  children: React.ReactNode;
}

const NeonFrame: React.FC<NeonFrameProps> = ({ children }) => {
  return (
    <div className="relative group p-1">
      {/* Glow Effect Layer */}
      <div className="absolute -inset-1 bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 rounded-xl blur opacity-40 group-hover:opacity-100 transition duration-1000 group-hover:duration-200"></div>
      
      {/* Main Container */}
      <div className="relative bg-black rounded-xl border border-cyan-500/50 p-2 shadow-[0_0_20px_rgba(6,182,212,0.3)]">
        
        {/* Corner Accents */}
        <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-cyan-400 rounded-tl-lg -translate-x-1 -translate-y-1"></div>
        <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-purple-500 rounded-tr-lg translate-x-1 -translate-y-1"></div>
        <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-purple-500 rounded-bl-lg -translate-x-1 translate-y-1"></div>
        <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-cyan-400 rounded-br-lg translate-x-1 translate-y-1"></div>

        {/* Inner Content (QR) */}
        <div className="bg-slate-900/80 backdrop-blur-sm rounded-lg overflow-hidden relative">
            {/* Scanline overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-400/10 to-transparent w-full h-1/4 animate-scanline pointer-events-none z-10"></div>
            {children}
        </div>
      </div>
    </div>
  );
};

export default NeonFrame;