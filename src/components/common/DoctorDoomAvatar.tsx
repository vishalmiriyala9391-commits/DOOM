import React from 'react';

interface DoctorDoomAvatarProps {
  variant?: 'hero' | 'avatar' | 'card';
  className?: string;
  isAnimated?: boolean;
}

export const DoctorDoomAvatar: React.FC<DoctorDoomAvatarProps> = ({ 
  variant = 'avatar', 
  className = '',
}) => {
  if (variant === 'avatar') {
    return (
      <div className={`relative flex items-center justify-center ${className}`}>
        {/* Outer Rotating HUD Ring */}
        <div className="absolute -inset-1 rounded-full border border-[#00f076]/50 border-dashed animate-spin-slow pointer-events-none" />
        <div className="absolute inset-0 rounded-full bg-[#00f076]/20 blur-sm pointer-events-none" />
        
        {/* Doom Avatar from exact uploaded DOOM.JPG */}
        <div className="relative w-full h-full rounded-full overflow-hidden border-2 border-[#00f076] shadow-[0_0_15px_rgba(0,240,118,0.5)] bg-[#040906]">
          <img 
            src="/assets/doom_avatar.jpg" 
            alt="AI Doctor Doom Avatar" 
            className="w-full h-full object-cover"
            onError={(e) => {
              (e.target as HTMLImageElement).src = '/doom.jpg';
            }}
          />
        </div>
      </div>
    );
  }

  // Hero Variant (Exact DOOM.JPG Uploaded by User)
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      {/* Background Holographic Glow */}
      <div className="absolute inset-0 bg-[#00f076]/20 rounded-2xl blur-3xl pointer-events-none" />

      {/* Exact DOOM.JPG Container */}
      <div className="relative z-10 w-full rounded-2xl overflow-hidden shadow-[0_25px_60px_rgba(0,0,0,0.95),0_0_35px_rgba(0,240,118,0.35)] border border-[#00f076]/40 bg-[#040806] group">
        <img 
          src="/doom.jpg" 
          alt="DOOMEDIC AI Doctor Doom Medical Guardian" 
          className="w-full h-auto object-cover group-hover:scale-102 transition-transform duration-500 rounded-2xl select-none"
        />
      </div>
    </div>
  );
};
