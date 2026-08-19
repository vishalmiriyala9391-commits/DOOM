import React, { useState } from 'react';
import { usePlatform } from '../../context/PlatformContext';
import { 
  Search, 
  Filter, 
  MapPin, 
  Star, 
  Phone, 
  Navigation, 
  Globe, 
  Clock, 
  Building2, 
  CheckCircle2,
  ExternalLink,
  Sparkles
} from 'lucide-react';
import { HealthcareFacility } from '../../types';

export const FacilityFinderView: React.FC = () => {
  const { 
    facilities, 
    selectedFacility, 
    setSelectedFacility, 
    searchQuery, 
    setSearchQuery 
  } = usePlatform();

  const [activeFilter, setActiveFilter] = useState<'All' | 'Hospital' | 'Clinic' | '24/7'>('All');
  const [showCallModal, setShowCallModal] = useState(false);
  const [directionsActive, setDirectionsActive] = useState(true);

  const filteredFacilities = facilities.filter(f => {
    const matchesSearch = f.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          f.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          f.address.toLowerCase().includes(searchQuery.toLowerCase());
    if (!matchesSearch) return false;
    if (activeFilter === '24/7') return f.isOpen247;
    if (activeFilter === 'Hospital') return f.type.includes('Hospital');
    if (activeFilter === 'Clinic') return f.type.includes('Clinic');
    return true;
  });

  const activeFac = selectedFacility || facilities[0];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      
      {/* Screen Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-[#00f076]/15">
        <div>
          <h1 className="font-serif text-2xl sm:text-3xl font-extrabold tracking-wide text-white">
            HEALTHCARE FACILITY FINDER
          </h1>
          <p className="text-xs sm:text-sm text-[#7e998b] font-mono mt-1">
            Find nearby hospitals, emergency centers, and clinics
          </p>
        </div>

        {/* Search & Filter Bar */}
        <div className="flex items-center gap-2">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#567565]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search hospitals, clinics..."
              className="bg-[#08150f] border border-[#163322] focus:border-[#00ff88] rounded-lg pl-9 pr-4 py-2 text-xs font-mono text-white placeholder-[#567565] focus:outline-none w-56 sm:w-64"
            />
          </div>

          <div className="flex rounded-lg border border-[#163322] bg-[#08150f] p-0.5 text-xs font-mono">
            {(['All', 'Hospital', 'Clinic', '24/7'] as const).map(flt => (
              <button
                key={flt}
                onClick={() => setActiveFilter(flt)}
                className={`px-2.5 py-1.5 rounded transition-all ${
                  activeFilter === flt
                    ? 'bg-[#00f076]/20 text-[#00ff88] font-bold border border-[#00f076]/40'
                    : 'text-[#728f80] hover:text-white'
                }`}
              >
                {flt}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main 3-Column Layout: Facility List / Interactive Cyber Map / Selected Detail Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* Left Column: Facilities Directory */}
        <div className="lg:col-span-3 space-y-3 max-h-[580px] overflow-y-auto pr-1">
          {filteredFacilities.map((fac) => {
            const isSelected = selectedFacility?.id === fac.id;
            return (
              <div
                key={fac.id}
                onClick={() => setSelectedFacility(fac)}
                className={`p-3.5 rounded-xl border transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-[#0c2217] border-[#00ff88] shadow-[0_0_15px_rgba(0,240,118,0.25)]'
                    : 'bg-[#08150f] border-[#142e20] hover:border-[#00f076]/40'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className="text-xs font-bold text-white leading-snug">{fac.name}</h4>
                    <p className="text-[10px] font-mono text-[#769384] mt-0.5">{fac.type}</p>
                  </div>
                  <div className="flex items-center gap-1 text-[#d4af37] font-mono text-xs font-bold">
                    <Star className="w-3 h-3 fill-[#d4af37]" />
                    <span>{fac.rating}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between mt-3 text-[10px] font-mono">
                  <span className="text-[#8ca397] flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-[#00f076]" />
                    {fac.distance}
                  </span>
                  <span className={`px-2 py-0.5 rounded ${
                    fac.isOpen247 
                      ? 'bg-emerald-950/80 text-[#00ff88] border border-emerald-500/30' 
                      : 'bg-[#15241b] text-[#86a293]'
                  }`}>
                    {fac.isOpen247 ? 'Open 24/7' : 'Open'}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Center Column: Cyber Dark Mode Interactive Map */}
        <div className="lg:col-span-6 cyber-card rounded-xl border border-[#00f076]/30 overflow-hidden relative min-h-[420px] flex items-center justify-center">
          
          {/* Cybernetic Map Canvas (SVG Vector Grid) */}
          <svg className="w-full h-full absolute inset-0 bg-[#040806]" viewBox="0 0 600 450">
            <defs>
              <pattern id="mapGrid" width="30" height="30" patternUnits="userSpaceOnUse">
                <path d="M 30 0 L 0 0 0 30" fill="none" stroke="rgba(0, 240, 118, 0.08)" strokeWidth="0.8" />
              </pattern>
              <radialGradient id="userGlow" cx="50%" cy="50%" r="50%">
                <stop stopColor="#00ff88" stopOpacity="0.8" />
                <stop stopColor="#00ff88" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Grid Pattern */}
            <rect width="100%" height="100%" fill="url(#mapGrid)" />

            {/* Cyber Streets & Roads */}
            <path d="M 50 120 Q 200 160 350 140 T 550 200" stroke="rgba(0, 240, 118, 0.25)" strokeWidth="2.5" fill="none" />
            <path d="M 120 40 L 160 380 L 480 320" stroke="rgba(0, 240, 118, 0.2)" strokeWidth="2" fill="none" />
            <path d="M 280 60 L 300 400" stroke="rgba(0, 240, 118, 0.2)" strokeWidth="2" fill="none" />
            <path d="M 400 80 Q 420 220 520 360" stroke="rgba(0, 240, 118, 0.15)" strokeWidth="1.5" fill="none" />

            {/* Animated Route Line from User to Selected Hospital */}
            {directionsActive && (
              <path 
                d="M 180 260 Q 260 220 380 180" 
                stroke="#00ff88" 
                strokeWidth="3" 
                strokeDasharray="6 4" 
                fill="none" 
                className="animate-pulse"
              />
            )}

            {/* User Location Pulse Node */}
            <g transform="translate(180, 260)">
              <circle r="20" fill="url(#userGlow)" className="animate-ping opacity-75" />
              <circle r="7" fill="#00ff88" stroke="#ffffff" strokeWidth="2" />
              <text x="12" y="4" fill="#00ff88" fontSize="10" fontFamily="JetBrains Mono" fontWeight="bold">YOU</text>
            </g>

            {/* Hospital Pin 1: City Care (Selected) */}
            <g transform="translate(380, 180)" className="cursor-pointer" onClick={() => setSelectedFacility(facilities[0])}>
              <circle r="22" fill="rgba(0, 240, 118, 0.2)" className="animate-pulse" />
              <circle r="12" fill="#05c46b" stroke="#ffffff" strokeWidth="2" />
              <path d="M -4 0 H 4 M 0 -4 V 4" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
              <rect x="18" y="-12" width="110" height="24" rx="4" fill="rgba(5, 15, 10, 0.85)" stroke="#00ff88" strokeWidth="1" />
              <text x="24" y="4" fill="#ffffff" fontSize="9" fontFamily="JetBrains Mono" fontWeight="bold">City Care Hospital</text>
            </g>

            {/* Hospital Pin 2: Green Valley Clinic */}
            <g transform="translate(480, 310)" className="cursor-pointer" onClick={() => setSelectedFacility(facilities[1])}>
              <circle r="8" fill="#00f076" stroke="#ffffff" strokeWidth="1.5" />
              <path d="M -3 0 H 3 M 0 -3 V 3" stroke="#000" strokeWidth="1.5" />
              <text x="12" y="4" fill="#8ca397" fontSize="8" fontFamily="JetBrains Mono">Green Valley</text>
            </g>

            {/* Hospital Pin 3: Lifeline Hospital */}
            <g transform="translate(140, 90)" className="cursor-pointer" onClick={() => setSelectedFacility(facilities[2])}>
              <circle r="8" fill="#00f076" stroke="#ffffff" strokeWidth="1.5" />
              <path d="M -3 0 H 3 M 0 -3 V 3" stroke="#000" strokeWidth="1.5" />
              <text x="12" y="4" fill="#8ca397" fontSize="8" fontFamily="JetBrains Mono">Lifeline Hospital</text>
            </g>

            {/* Hospital Pin 4: Sunshine Diagnostics */}
            <g transform="translate(320, 370)" className="cursor-pointer" onClick={() => setSelectedFacility(facilities[3])}>
              <circle r="8" fill="#00f076" stroke="#ffffff" strokeWidth="1.5" />
              <path d="M -3 0 H 3 M 0 -3 V 3" stroke="#000" strokeWidth="1.5" />
              <text x="12" y="4" fill="#8ca397" fontSize="8" fontFamily="JetBrains Mono">Sunshine Diag</text>
            </g>
          </svg>

          {/* Map Overlay Controls */}
          <div className="absolute bottom-3 left-3 px-3 py-1.5 rounded-lg bg-[#06110a]/90 border border-[#00f076]/30 text-[10px] font-mono text-[#00ff88] flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00ff88] animate-ping" />
            <span>GPS LOCKED: HYDERABAD MATRIX</span>
          </div>

        </div>

        {/* Right Column: Selected Facility Detail Card */}
        <div className="lg:col-span-3 cyber-card p-5 rounded-xl border border-[#00f076]/30 flex flex-col justify-between">
          
          <div className="space-y-4">
            {/* Facility Photo Preview */}
            <div className="relative h-36 rounded-xl overflow-hidden border border-[#1b3d2a]">
              <img 
                src={activeFac.image} 
                alt={activeFac.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#06120b] via-transparent to-transparent" />
              <span className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded bg-[#06140c]/80 border border-[#00ff88] text-[9px] font-mono text-[#00ff88] font-bold">
                {activeFac.isOpen247 ? '24/7 EMERGENCY' : 'OPEN'}
              </span>
            </div>

            {/* Info Body */}
            <div>
              <h3 className="font-serif text-base font-bold text-white leading-tight">
                {activeFac.name}
              </h3>
              <p className="text-xs text-[#7e9c8d] font-mono mt-0.5">
                {activeFac.type}
              </p>

              <div className="flex items-center gap-3 mt-2 text-xs font-mono">
                <span className="flex items-center gap-1 text-[#d4af37] font-bold">
                  <Star className="w-3.5 h-3.5 fill-[#d4af37]" />
                  {activeFac.rating} ({activeFac.reviewsCount} Reviews)
                </span>
                <span className="text-[#00ff88]">• {activeFac.distance}</span>
              </div>

              <p className="text-[11px] text-[#698877] font-mono mt-2 flex items-start gap-1">
                <MapPin className="w-3.5 h-3.5 text-[#00f076] shrink-0 mt-0.5" />
                <span>{activeFac.address}</span>
              </p>
            </div>

            {/* Action Buttons: Call / Directions / Website */}
            <div className="grid grid-cols-3 gap-2">
              <button
                onClick={() => setShowCallModal(true)}
                className="p-2 rounded-lg bg-[#0b1c12] border border-[#163322] hover:border-[#00f076] text-xs font-mono text-[#a1bbae] hover:text-white flex flex-col items-center gap-1"
              >
                <Phone className="w-3.5 h-3.5 text-[#00ff88]" />
                <span>Call</span>
              </button>

              <button
                onClick={() => setDirectionsActive(true)}
                className="p-2 rounded-lg bg-[#0b1c12] border border-[#163322] hover:border-[#00f076] text-xs font-mono text-[#a1bbae] hover:text-white flex flex-col items-center gap-1"
              >
                <Navigation className="w-3.5 h-3.5 text-[#00ff88]" />
                <span>Directions</span>
              </button>

              <a
                href="#details"
                className="p-2 rounded-lg bg-[#0b1c12] border border-[#163322] hover:border-[#00f076] text-xs font-mono text-[#a1bbae] hover:text-white flex flex-col items-center gap-1"
              >
                <Globe className="w-3.5 h-3.5 text-[#00ff88]" />
                <span>Website</span>
              </a>
            </div>
          </div>

          {/* View Details Primary Button */}
          <button
            onClick={() => alert(`Connecting to ${activeFac.name} patient registration portal.`)}
            className="w-full mt-4 btn-emerald-glow py-2.5 text-xs font-mono font-bold tracking-wider uppercase flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>View Details</span>
            <ExternalLink className="w-3.5 h-3.5 text-[#040e08]" />
          </button>

        </div>

      </div>

      {/* Call Modal Notification */}
      {showCallModal && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="cyber-card p-6 max-w-sm w-full rounded-2xl border border-[#00f076] text-center space-y-4">
            <Phone className="w-10 h-10 text-[#00ff88] mx-auto animate-bounce" />
            <h3 className="font-serif text-lg font-bold text-white">Direct Facility Hotline</h3>
            <p className="text-sm font-mono text-[#00ff88] font-bold">{activeFac.phone}</p>
            <p className="text-xs text-[#7e998b] font-mono">24/7 Emergency Dispatch is ready to take your call.</p>
            <div className="flex gap-2 pt-2">
              <button 
                onClick={() => setShowCallModal(false)}
                className="flex-1 py-2 rounded-lg border border-[#163322] text-xs font-mono text-[#8ca397]"
              >
                Close
              </button>
              <a 
                href={`tel:${activeFac.phone}`} 
                className="flex-1 btn-emerald-glow py-2 text-xs font-mono font-bold flex items-center justify-center"
              >
                Dial Now
              </a>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
