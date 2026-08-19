import React from 'react';
import { usePlatform } from '../../context/PlatformContext';
import { Emblem } from '../common/Emblem';
import { Search, Filter, Star, Phone, Navigation, Globe, Maximize2 } from 'lucide-react';

export const FacilityScreen: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { facilities, selectedFacility, setSelectedFacility, setActiveView } = usePlatform();

  const activeFac = selectedFacility || facilities[0];

  return (
    <div className={`screen-box relative overflow-hidden flex flex-col justify-between p-4 sm:p-5 ${isStandalone ? 'max-w-6xl mx-auto min-h-[85vh]' : 'h-full min-h-[460px]'}`}>
      
      {/* Header */}
      <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#142d1f]">
        <div className="flex items-center gap-2">
          <Emblem size="sm" />
          <div>
            <h2 className="font-serif text-sm sm:text-base font-bold text-white tracking-wide">
              HEALTHCARE FACILITY FINDER
            </h2>
            <p className="text-[8px] sm:text-[9px] text-[#6d8a7b] font-mono">
              Find nearby healthcare facilities
            </p>
          </div>
        </div>

        {/* Search & Filter */}
        <div className="flex items-center gap-1.5">
          <div className="relative">
            <Search className="w-3 h-3 absolute left-2 top-1/2 -translate-y-1/2 text-[#567565]" />
            <input
              type="text"
              placeholder="Search hospitals, clinics..."
              className="bg-[#050c08] border border-[#142e20] rounded px-2 pl-6 py-1 text-[8px] font-mono text-white placeholder-[#506e5e] w-36 focus:outline-none"
            />
          </div>
          <button className="flex items-center gap-1 px-2 py-1 rounded bg-[#07150e] border border-[#142e20] text-[8px] font-mono text-[#8ca397]">
            <Filter className="w-2.5 h-2.5" />
            <span>Filters</span>
          </button>
          {!isStandalone && (
            <button onClick={() => setActiveView('facility')} className="p-1 rounded text-[#6d8a7b] hover:text-[#00ff88]">
              <Maximize2 className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* 3-Column Grid: Facility List / Vector Map / Detail Card */}
      <div className="grid grid-cols-12 gap-3 flex-1 items-stretch">
        
        {/* Left Column: Facility List */}
        <div className="col-span-3 space-y-1.5 overflow-y-auto max-h-[320px] pr-1">
          {facilities.map((fac) => (
            <div
              key={fac.id}
              onClick={() => setSelectedFacility(fac)}
              className={`p-2 rounded-lg border text-[8px] font-mono cursor-pointer transition-all ${
                activeFac.id === fac.id
                  ? 'bg-[#092014] border-[#00ff88] shadow-[0_0_10px_rgba(0,240,118,0.2)]'
                  : 'bg-[#06120b] border-[#12281b] hover:border-[#00f076]/40'
              }`}
            >
              <h4 className="font-bold text-white truncate">{fac.name}</h4>
              <p className="text-[7px] text-[#698877] truncate">{fac.type}</p>
              <div className="flex items-center justify-between mt-1 text-[7px]">
                <span className="text-[#8ca397]">{fac.distance}</span>
                <span className="text-[#00ff88] flex items-center gap-0.5 font-bold">
                  <Star className="w-2.5 h-2.5 fill-[#d4af37] text-[#d4af37]" /> {fac.rating}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Center Column: Cyber Dark Map (Pure Crisp Vector SVG) */}
        <div className="col-span-5 inner-box relative rounded-lg overflow-hidden flex items-center justify-center bg-[#040806]">
          <svg className="w-full h-full absolute inset-0" viewBox="0 0 200 150">
            {/* Grid */}
            <path d="M 0 30 L 200 30 M 0 60 L 200 60 M 0 90 L 200 90 M 0 120 L 200 120" stroke="rgba(0,240,118,0.06)" strokeWidth="0.8" />
            <path d="M 40 0 L 40 150 M 80 0 L 80 150 M 120 0 L 120 150 M 160 0 L 160 150" stroke="rgba(0,240,118,0.06)" strokeWidth="0.8" />

            {/* Glowing route */}
            <path d="M 60 90 Q 90 70 140 50" stroke="#00ff88" strokeWidth="2" strokeDasharray="4 3" fill="none" className="drop-shadow-[0_0_4px_#00ff88]" />

            {/* User Node */}
            <circle cx="60" cy="90" r="5" fill="#00ff88" stroke="#ffffff" strokeWidth="1" />
            <circle cx="60" cy="90" r="10" fill="rgba(0,240,118,0.3)" className="animate-ping" />
            
            {/* Pins */}
            <g transform="translate(140, 50)">
              <circle r="12" fill="rgba(0,240,118,0.3)" className="animate-pulse" />
              <circle r="6" fill="#05c46b" stroke="#ffffff" strokeWidth="1.5" />
              <path d="M -2 0 H 2 M 0 -2 V 2" stroke="#ffffff" strokeWidth="1.5" />
            </g>
            
            <circle cx="160" cy="110" r="4" fill="#00f076" />
            <circle cx="35" cy="40" r="4" fill="#00f076" />
            <circle cx="105" cy="120" r="4" fill="#00f076" />
          </svg>

          <div className="absolute bottom-2 left-2 px-2 py-0.5 rounded bg-[#06120b]/90 border border-[#00f076]/40 text-[7px] font-mono text-[#00ff88] font-bold">
            ● GPS ACTIVE: HYDERABAD
          </div>
        </div>

        {/* Right Column: Selected Hospital Details */}
        <div className="col-span-4 inner-box p-2.5 flex flex-col justify-between">
          <div className="space-y-2">
            
            {/* Hospital Building High-Res Photo Artwork */}
            <div className="h-20 rounded-lg overflow-hidden border border-[#142e20] relative bg-[#040806]">
              <img 
                src="/assets/hospital_facility.jpg" 
                alt={activeFac.name} 
                className="w-full h-full object-cover" 
              />
              <span className="absolute top-1 right-1 px-1.5 py-0.5 rounded bg-[#06120b]/90 border border-[#00ff88] text-[6px] font-mono text-[#00ff88] font-bold">
                {activeFac.isOpen247 ? '24/7 OPEN' : 'OPEN'}
              </span>
            </div>

            <div>
              <h4 className="font-serif text-[10px] font-bold text-white leading-tight">{activeFac.name}</h4>
              <p className="text-[7px] text-[#6d8a7b] font-mono">{activeFac.type}</p>
              
              <div className="flex items-center gap-2 mt-1 text-[7px] font-mono">
                <span className="text-[#d4af37] flex items-center gap-0.5 font-bold">
                  <Star className="w-2 h-2 fill-[#d4af37]" /> {activeFac.rating} ({activeFac.reviewsCount})
                </span>
                <span className="text-[#00ff88]">{activeFac.distance}</span>
              </div>
            </div>

            {/* Quick Contact Buttons */}
            <div className="grid grid-cols-3 gap-1 pt-1">
              <button className="p-1 rounded bg-[#06120b] border border-[#142e20] hover:border-[#00ff88] text-[7px] font-mono text-[#91a89c] flex flex-col items-center gap-0.5">
                <Phone className="w-2.5 h-2.5 text-[#00ff88]" /> Call
              </button>
              <button className="p-1 rounded bg-[#06120b] border border-[#142e20] hover:border-[#00ff88] text-[7px] font-mono text-[#91a89c] flex flex-col items-center gap-0.5">
                <Navigation className="w-2.5 h-2.5 text-[#00ff88]" /> Directions
              </button>
              <button className="p-1 rounded bg-[#06120b] border border-[#142e20] hover:border-[#00ff88] text-[7px] font-mono text-[#91a89c] flex flex-col items-center gap-0.5">
                <Globe className="w-2.5 h-2.5 text-[#00ff88]" /> Website
              </button>
            </div>
          </div>

          <button onClick={() => alert(`Opening registration for ${activeFac.name}`)} className="w-full mt-2 btn-green-solid py-1 text-[8px] font-mono font-bold uppercase text-center">
            View Details
          </button>
        </div>

      </div>

    </div>
  );
};
