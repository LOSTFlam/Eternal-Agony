
import React from 'react';

export const MenuButton = ({ 
  onClick, 
  children, 
  theme = 'cyan' 
}: { 
  onClick: () => void, 
  children: React.ReactNode, 
  theme?: 'cyan' | 'purple' | 'red'
}) => {
  const colorClasses = theme === 'cyan' 
    ? 'border-cyan-500/30 text-cyan-100 hover:border-cyan-400 hover:text-cyan-50 hover:shadow-[0_0_25px_rgba(6,182,212,0.4)] bg-cyan-950/30'
    : theme === 'purple' 
    ? 'border-purple-500/30 text-purple-100 hover:border-purple-400 hover:text-purple-50 hover:shadow-[0_0_25px_rgba(168,85,247,0.4)] bg-purple-950/30'
    : 'border-red-500/30 text-red-100 hover:border-red-400 hover:text-red-50 hover:shadow-[0_0_25px_rgba(239,68,68,0.4)] bg-red-950/30';

  return (
    <button
      onClick={onClick}
      className={`
        group relative w-72 py-4 px-8 overflow-hidden transition-all duration-500 ease-out
        border backdrop-blur-sm ${colorClasses}
        transform hover:scale-105 active:scale-95
      `}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
      <span className="relative z-10 font-cinzel text-lg tracking-[0.2em] font-light uppercase shadow-black drop-shadow-md">
        {children}
      </span>
      {/* Decorative corners */}
      <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-white/50 transition-all duration-300 group-hover:w-full group-hover:h-full opacity-0 group-hover:opacity-100 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-white/50 transition-all duration-300 group-hover:w-full group-hover:h-full opacity-0 group-hover:opacity-100 pointer-events-none" />
    </button>
  );
};
