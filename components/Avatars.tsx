
import React from 'react';
import { CharacterId } from '../types';

export const CharacterAvatar = ({ id, color }: { id: CharacterId; color: string }) => {
  const commonClasses = "w-full h-full drop-shadow-[0_0_10px_rgba(255,255,255,0.2)]";

  switch (id) {
    case 'Luan': // Geometric Shield - Protection/Anxiety
      return (
        <svg viewBox="0 0 100 100" className={`${commonClasses}`}>
          <defs>
            <linearGradient id="gradLuan" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={color} stopOpacity="0.8" />
              <stop offset="100%" stopColor="transparent" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path 
            d="M50 10 L85 30 L85 70 L50 90 L15 70 L15 30 Z" 
            fill="none" 
            stroke={color} 
            strokeWidth="2"
            className="animate-[pulse_4s_ease-in-out_infinite]"
          />
          <path 
             d="M50 25 L70 35 L70 65 L50 75 L30 65 L30 35 Z"
             fill="url(#gradLuan)"
             fillOpacity="0.1"
             stroke={color}
             strokeWidth="1"
             className="opacity-70"
          />
          <circle cx="50" cy="50" r="3" fill={color} className="animate-pulse" />
          <circle cx="15" cy="30" r="2" fill={color} className="animate-[ping_3s_linear_infinite]" opacity="0.5" />
          <circle cx="85" cy="70" r="2" fill={color} className="animate-[ping_3s_linear_infinite_1s]" opacity="0.5" />
        </svg>
      );
    case 'Cailin': // Lens/Eye - Analysis/Search
      return (
        <svg viewBox="0 0 100 100" className={`${commonClasses}`}>
           <circle cx="50" cy="50" r="40" stroke={color} strokeWidth="1" fill="none" strokeDasharray="4,6" className="animate-[spin_20s_linear_infinite]" />
           <path d="M50 20 L50 80 M20 50 L80 50" stroke={color} strokeWidth="0.5" opacity="0.3" />
           <circle cx="50" cy="50" r="25" stroke={color} strokeWidth="2" fill="none" opacity="0.7" />
           <circle cx="50" cy="50" r="8" fill={color} fillOpacity="0.4" className="animate-pulse" />
           <path d="M85 50 L95 50 M5 50 L15 50 M50 5 L50 15 M50 85 L50 95" stroke={color} strokeWidth="2" />
           <rect x="60" y="20" width="10" height="5" stroke={color} fill="none" opacity="0.5" className="animate-bounce" />
        </svg>
      );
    case 'Kael': // Sharp/Aggressive - Combat
      return (
        <svg viewBox="0 0 100 100" className={`${commonClasses}`}>
           <path d="M10 10 L40 10 L50 25 L60 10 L90 10" stroke={color} strokeWidth="2" fill="none" />
           <path d="M50 25 L50 90" stroke={color} strokeWidth="2" />
           <path d="M20 40 L50 90 L80 40" stroke={color} strokeWidth="1" fill="none" className="animate-pulse" />
           <path d="M50 90 L30 100 M50 90 L70 100" stroke={color} strokeWidth="2" />
           <circle cx="50" cy="45" r="5" fill={color} className="animate-ping" opacity="0.5" />
           <rect x="45" y="40" width="10" height="10" fill={color} />
        </svg>
      );
    case 'Elara': // Glitch/Fragmented - Survivor
      return (
        <svg viewBox="0 0 100 100" className={`${commonClasses}`}>
           <circle cx="50" cy="50" r="30" stroke={color} strokeWidth="1" fill="none" strokeDasharray="10,5" className="animate-[spin_5s_linear_infinite_reverse]" opacity="0.6" />
           <path d="M20 20 L30 30 M70 70 L80 80" stroke={color} strokeWidth="2" className="animate-pulse" />
           <rect x="40" y="40" width="20" height="20" fill="none" stroke={color} className="animate-[spin_3s_steps(4)_infinite]" />
           <path d="M10 50 L90 50" stroke={color} strokeWidth="0.5" strokeDasharray="2,2" opacity="0.4" />
           <rect x="45" y="10" width="10" height="80" fill={color} opacity="0.1" className="animate-[pulse_0.2s_infinite]" />
        </svg>
      );
    case 'Mewi': // Waves/Echo - Resonance/Mystery
      return (
        <svg viewBox="0 0 100 100" className={`${commonClasses}`}>
           <defs>
             <filter id="glowMewi">
               <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
               <feMerge>
                 <feMergeNode in="coloredBlur"/>
                 <feMergeNode in="SourceGraphic"/>
               </feMerge>
             </filter>
           </defs>
           <path d="M10 50 Q 30 20, 50 50 T 90 50" fill="none" stroke={color} strokeWidth="1.5" className="animate-[pulse_3s_ease-in-out_infinite]" />
           <path d="M10 50 Q 30 80, 50 50 T 90 50" fill="none" stroke={color} strokeWidth="1.5" opacity="0.6" className="animate-[pulse_3s_ease-in-out_infinite] delay-150" />
           <circle cx="50" cy="50" r="35" stroke={color} fill="none" strokeWidth="0.5" opacity="0.2" className="animate-[ping_4s_linear_infinite]" />
           <circle cx="50" cy="50" r="4" fill={color} filter="url(#glowMewi)" />
        </svg>
      );
    case 'Oria': // Crown/Spikes - Power/Danger
      return (
        <svg viewBox="0 0 100 100" className={`${commonClasses}`}>
           <path d="M20 70 C 40 10, 60 10, 80 70" fill="none" stroke={color} strokeWidth="2" opacity="0.8" />
           <path d="M50 20 L 50 60" stroke={color} strokeWidth="1.5" />
           <path d="M20 70 L 50 85 L 80 70" stroke={color} strokeWidth="1" fill="none" />
           <circle cx="50" cy="20" r="3" fill={color} className="animate-[pulse_2s_infinite] shadow-[0_0_15px_currentColor]" />
           <circle cx="30" cy="40" r="2" fill={color} className="animate-pulse delay-75" />
           <circle cx="70" cy="40" r="2" fill={color} className="animate-pulse delay-75" />
           <polygon points="50,40 55,50 50,60 45,50" fill={color} opacity="0.5" className="animate-[spin_4s_linear_infinite]" />
        </svg>
      );
    case 'System':
      return (
         <svg viewBox="0 0 100 100" className={`${commonClasses}`}>
           <rect x="25" y="25" width="50" height="50" stroke={color} fill="none" strokeWidth="2" strokeDasharray="5,2" className="animate-[spin_3s_linear_infinite]" />
           <rect x="35" y="35" width="30" height="30" stroke={color} fill={color} fillOpacity="0.1" className="animate-[spin_3s_linear_infinite_reverse]" />
           <text x="50" y="55" fill={color} fontSize="10" textAnchor="middle" fontFamily="monospace" fontWeight="bold">SYS</text>
         </svg>
      );
    default:
      return null;
  }
}
