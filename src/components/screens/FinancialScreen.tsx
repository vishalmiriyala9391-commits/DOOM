import React, { useState } from 'react';
import { usePlatform } from '../../context/PlatformContext';
import { Emblem } from '../common/Emblem';
import { Maximize2, RefreshCw, Sparkles, Filter, CheckCircle2, ChevronRight } from 'lucide-react';
import { FinancialProgram } from '../../types';

export const FinancialScreen: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { userProfile, financialPrograms, scanProgress, runMatchingScan, isScanning, setActiveView, setApplyingProgram, setIsApplyModalOpen } = usePlatform();
  const [filterCat, setFilterCat] = useState('all');

  const handleApply = (prog: FinancialProgram) => {
    setApplyingProgram(prog);
    setIsApplyModalOpen(true);
  };

  return (
    <div className={`screen-box relative overflow-hidden flex flex-col justify-between p-4 sm:p-5 ${isStandalone ? 'max-w-6xl mx-auto min-h-[85vh]' : 'h-full min-h-[460px]'}`}>
      
      {/* HUD Corner Accents */}
      <div className="hud-corner-tl" />
      <div className="hud-corner-tr" />
      <div className="hud-corner-bl" />
      <div className="hud-corner-br" />

      {/* Header */}
      <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#142d1f] relative z-10">
        <div className="flex items-center gap-2">
          <Emblem size="sm" />
          <div>
            <h2 className="font-serif text-sm sm:text-base font-bold text-white tracking-wide">
              FINANCIAL ASSISTANCE MATCHER
            </h2>
            <p className="text-[8px] sm:text-[9px] text-[#6d8a7b] font-mono">
              AI Holographic Welfare Eligibility Matcher
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button 
            onClick={runMatchingScan}
            disabled={isScanning}
            className="px-2.5 py-1 rounded bg-[#092214] border border-[#00ff88]/50 text-[#00ff88] text-[8px] font-mono font-bold hover:bg-[#00ff88] hover:text-[#030a06] transition-all flex items-center gap-1 shadow-[0_0_10px_rgba(0,240,118,0.2)]"
          >
            <RefreshCw className={`w-2.5 h-2.5 ${isScanning ? 'animate-spin' : ''}`} />
            <span>{isScanning ? 'SCANNING...' : 'AI RESCAN'}</span>
          </button>
          {!isStandalone && (
            <button onClick={() => setActiveView('financial')} className="p-1 rounded text-[#6d8a7b] hover:text-[#00ff88]">
              <Maximize2 className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* 3-Column Grid: Profile / Holographic Radar / Top Matches */}
      <div className="grid grid-cols-12 gap-3 flex-1 items-stretch relative z-10">
        
        {/* Left Column: Your Profile */}
        <div className="col-span-3 inner-box p-2.5 flex flex-col justify-between text-[8px] font-mono">
          <div>
            <span className="text-[8px] font-bold text-[#719080] uppercase block mb-2">YOUR PROFILE</span>
            <div className="space-y-1.5 text-[#91a89c]">
              <div><span className="text-[#557364] block">Location</span><span className="text-white font-semibold">{userProfile.location}</span></div>
              <div><span className="text-[#557364] block">Age</span><span className="text-white font-semibold">{userProfile.age} Years</span></div>
              <div><span className="text-[#557364] block">Household Size</span><span className="text-white font-semibold">{userProfile.householdSize} Members</span></div>
              <div><span className="text-[#557364] block">Income Range</span><span className="text-white font-semibold">{userProfile.incomeRange}</span></div>
              <div><span className="text-[#557364] block">Employment Status</span><span className="text-white font-semibold">{userProfile.employmentStatus}</span></div>
              <div><span className="text-[#557364] block">Insurance Status</span><span className="text-[#f5c542] font-semibold">{userProfile.insuranceStatus}</span></div>
            </div>
          </div>

          <button onClick={() => setActiveView('financial')} className="w-full mt-2 py-1 rounded bg-[#06120b] border border-[#142e20] text-[#719080] hover:text-white text-center transition-colors">
            Edit Profile
          </button>
        </div>

        {/* Center Column: Giant Holographic Radar */}
        <div className="col-span-5 inner-box p-3 flex flex-col items-center justify-center text-center relative overflow-hidden">
          
          <div className="relative w-44 h-44 flex items-center justify-center my-auto">
            {/* Outer rings */}
            <div className="absolute inset-0 rounded-full border border-[#00f076]/25" />
            <div className="absolute inset-2 rounded-full border border-dashed border-[#00ff88]/40 animate-spin-slow" />
            <div className="absolute inset-6 rounded-full border border-[#d4af37]/35" />
            <div className="absolute inset-10 rounded-full border border-[#00f076]/45" />

            {/* Radar scanner sweep line */}
            <div className="absolute inset-0 rounded-full overflow-hidden pointer-events-none radar-spinner">
              <div className="w-1/2 h-1/2 bg-gradient-to-br from-[#00ff88]/50 via-[#00ff88]/20 to-transparent origin-bottom-right" />
            </div>

            {/* Center Core HUD */}
            <div className="relative z-10 w-32 h-32 rounded-full bg-[#040c07] border-2 border-[#00ff88] flex flex-col items-center justify-center p-1 shadow-[0_0_30px_rgba(0,240,118,0.55)]">
              <span className="text-[7px] font-mono uppercase text-[#6d8a7b] font-bold">MATCHING</span>
              <span className="text-[7px] font-mono text-[#00ff88] uppercase font-bold">ANALYZING ELIGIBILITY</span>
              <span className="text-2xl font-mono font-black text-white">{scanProgress}%</span>
              <span className="text-[6px] font-mono text-[#d4af37] mt-0.5">● 128 SCHEMES</span>
            </div>
          </div>

          <p className="text-[8px] sm:text-[9px] font-mono text-[#719080] mt-1">
            Real-time neural matching algorithm active...
          </p>
        </div>

        {/* Right Column: Top Matches */}
        <div className="col-span-4 inner-box p-2.5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-1.5 mb-1.5 border-b border-[#12281c]">
              <span className="text-[8px] font-mono font-bold text-[#719080] uppercase">TOP MATCHES</span>
              <span className="text-[7px] font-mono text-[#00ff88] cursor-pointer hover:underline">View All (4)</span>
            </div>

            <div className="space-y-1.5">
              {financialPrograms.map((prog) => (
                <div 
                  key={prog.id}
                  onClick={() => handleApply(prog)}
                  className="p-2 rounded bg-[#06120b] border border-[#12281b] hover:border-[#00ff88] hover:bg-[#092214] cursor-pointer flex items-center justify-between group transition-all"
                >
                  <div className="flex items-center gap-1.5">
                    <Emblem size="sm" />
                    <div>
                      <h4 className="text-[8px] font-bold text-white group-hover:text-[#00ff88] truncate max-w-[110px]">{prog.name}</h4>
                      <span className="text-[7px] font-mono text-[#5b7868] block">{prog.matchStatus}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-[11px] font-mono font-black text-[#00ff88] block">{prog.matchScore}%</span>
                    <span className="text-[6px] font-mono text-[#d4af37] group-hover:underline">Apply →</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <p className="text-[6px] text-[#4d695b] font-mono mt-1 leading-tight border-t border-[#12281c] pt-1">
            * Results are AI-generated and do not guarantee eligibility. Official verification is required.
          </p>
        </div>

      </div>

    </div>
  );
};
