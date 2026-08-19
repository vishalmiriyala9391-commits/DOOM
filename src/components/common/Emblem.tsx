import React from 'react';

interface EmblemProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

export const Emblem: React.FC<EmblemProps> = ({ size = 'md', className = '' }) => {
  const sizeMap = {
    sm: 'w-5 h-5',
    md: 'w-7 h-7',
    lg: 'w-10 h-10',
    xl: 'w-16 h-16',
  };

  return (
    <div className={`relative inline-flex items-center justify-center ${sizeMap[size]} ${className}`}>
      {/* Glow */}
      <div className="absolute inset-0 rounded-full bg-[#00f076]/30 blur-sm animate-pulse-slow"></div>
      
      {/* Pure Vector Royal Crest */}
      <svg 
        viewBox="0 0 64 64" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full relative z-10 drop-shadow-[0_0_8px_rgba(0,240,118,0.7)]"
      >
        <defs>
          <linearGradient id="crestShield" x1="32" y1="4" x2="32" y2="60" gradientUnits="userSpaceOnUse">
            <stop stopColor="#1a3d28" />
            <stop offset="0.5" stopColor="#0a1a11" />
            <stop offset="1" stopColor="#030805" />
          </linearGradient>
          <linearGradient id="crestGold" x1="10" y1="4" x2="54" y2="60" gradientUnits="userSpaceOnUse">
            <stop stopColor="#fced95" />
            <stop offset="0.5" stopColor="#d4af37" />
            <stop offset="1" stopColor="#876611" />
          </linearGradient>
        </defs>

        {/* Shield Outer Path */}
        <path 
          d="M32 4L54 12V32C54 45.5 44.5 55.8 32 60C19.5 55.8 10 45.5 10 32V12L32 4Z" 
          fill="url(#crestShield)" 
          stroke="url(#crestGold)" 
          strokeWidth="2.5" 
        />

        {/* Inner Shield Accent */}
        <path 
          d="M32 10L48 16.5V31C48 41.5 41 49.5 32 53C23 49.5 16 41.5 16 31V16.5L32 10Z" 
          stroke="#00ff88" 
          strokeWidth="1.2" 
          strokeOpacity="0.8"
        />

        {/* Cross / Medical Caduceus Techno Sword */}
        <path d="M32 16V46" stroke="#00ff88" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M22 26H42" stroke="#00ff88" strokeWidth="2.5" strokeLinecap="round" />
        
        {/* Diamond Core */}
        <polygon points="32,22 36,26 32,30 28,26" fill="#ffffff" />
        
        {/* Crown Wing Accents */}
        <circle cx="32" cy="16" r="2.5" fill="#fced95" />
        <circle cx="22" cy="26" r="1.8" fill="#fced95" />
        <circle cx="42" cy="26" r="1.8" fill="#fced95" />
      </svg>
    </div>
  );
};
