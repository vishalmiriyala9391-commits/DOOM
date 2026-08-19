import React, { useState } from 'react';
import { usePlatform } from '../../context/PlatformContext';
import { Emblem } from '../common/Emblem';
import { 
  Radar, 
  Sparkles, 
  ShieldCheck, 
  CheckCircle2, 
  AlertCircle, 
  Edit3, 
  Coins, 
  ArrowRight,
  RefreshCw,
  FileCheck,
  TrendingUp
} from 'lucide-react';
import { FinancialProgram } from '../../types';

export const FinancialMatcherView: React.FC = () => {
  const { 
    userProfile, 
    setUserProfile, 
    financialPrograms, 
    isScanning, 
    scanProgress, 
    runMatchingScan,
    setApplyingProgram,
    setIsApplyModalOpen
  } = usePlatform();

  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [tempProfile, setTempProfile] = useState(userProfile);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    setUserProfile(tempProfile);
    setIsEditingProfile(false);
    runMatchingScan();
  };

  const handleApplyClick = (prog: FinancialProgram) => {
    setApplyingProgram(prog);
    setIsApplyModalOpen(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      
      {/* Screen Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-[#00f076]/15">
        <div>
          <h1 className="font-serif text-2xl sm:text-3xl font-extrabold tracking-wide text-white">
            FINANCIAL ASSISTANCE MATCHER
          </h1>
          <p className="text-xs sm:text-sm text-[#7e998b] font-mono mt-1">
            Find programs that may match your profile
          </p>
        </div>

        <button
          onClick={runMatchingScan}
          disabled={isScanning}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#0d2217] border border-[#00f076]/40 text-xs font-mono text-[#00ff88] hover:border-[#00f076] hover:shadow-[0_0_15px_rgba(0,240,118,0.25)] transition-all cursor-pointer"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${isScanning ? 'animate-spin' : ''}`} />
          <span>{isScanning ? 'SCANNING 128 SCHEMES...' : 'RE-RUN AI MATCHER'}</span>
        </button>
      </div>

      {/* Main 3-Column Grid: Profile / Holographic Scanner Radar / Top Matches */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* Left Column: YOUR PROFILE */}
        <div className="lg:col-span-3 cyber-card p-5 rounded-xl border border-[#00f076]/20 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#173323]">
              <h3 className="text-xs font-mono font-bold tracking-widest text-[#719080] uppercase">
                YOUR PROFILE
              </h3>
              <button
                onClick={() => setIsEditingProfile(!isEditingProfile)}
                className="text-[11px] font-mono text-[#00ff88] hover:underline flex items-center gap-1"
              >
                <Edit3 className="w-3 h-3" />
                {isEditingProfile ? 'Cancel' : 'Edit Profile'}
              </button>
            </div>

            {isEditingProfile ? (
              <form onSubmit={handleSaveProfile} className="space-y-3 text-xs font-mono">
                <div>
                  <label className="text-[10px] text-[#6e8a7b]">Location</label>
                  <input
                    type="text"
                    value={tempProfile.location}
                    onChange={(e) => setTempProfile({ ...tempProfile, location: e.target.value })}
                    className="w-full bg-[#08150f] border border-[#1b3d2b] rounded p-2 text-white mt-1"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-[#6e8a7b]">Age</label>
                  <input
                    type="number"
                    value={tempProfile.age}
                    onChange={(e) => setTempProfile({ ...tempProfile, age: Number(e.target.value) })}
                    className="w-full bg-[#08150f] border border-[#1b3d2b] rounded p-2 text-white mt-1"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-[#6e8a7b]">Household Size</label>
                  <input
                    type="number"
                    value={tempProfile.householdSize}
                    onChange={(e) => setTempProfile({ ...tempProfile, householdSize: Number(e.target.value) })}
                    className="w-full bg-[#08150f] border border-[#1b3d2b] rounded p-2 text-white mt-1"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-[#6e8a7b]">Income Range</label>
                  <select
                    value={tempProfile.incomeRange}
                    onChange={(e) => setTempProfile({ ...tempProfile, incomeRange: e.target.value })}
                    className="w-full bg-[#08150f] border border-[#1b3d2b] rounded p-2 text-white mt-1"
                  >
                    <option>Below ₹1,50,000</option>
                    <option>₹1,50,000 - ₹2,50,000</option>
                    <option>₹2,50,000 - ₹5,00,000</option>
                    <option>Above ₹5,00,000</option>
                  </select>
                </div>
                <button
                  type="submit"
                  className="w-full btn-emerald-glow py-2 mt-2 text-xs font-mono font-bold"
                >
                  Save & Rescan
                </button>
              </form>
            ) : (
              <div className="space-y-3.5 text-xs font-mono">
                <div className="p-2.5 rounded-lg bg-[#08150f] border border-[#142e20]">
                  <span className="text-[10px] text-[#668374] block">Location</span>
                  <span className="text-white font-semibold">{userProfile.location}</span>
                </div>

                <div className="p-2.5 rounded-lg bg-[#08150f] border border-[#142e20]">
                  <span className="text-[10px] text-[#668374] block">Age</span>
                  <span className="text-white font-semibold">{userProfile.age} Years</span>
                </div>

                <div className="p-2.5 rounded-lg bg-[#08150f] border border-[#142e20]">
                  <span className="text-[10px] text-[#668374] block">Household Size</span>
                  <span className="text-white font-semibold">{userProfile.householdSize} Members</span>
                </div>

                <div className="p-2.5 rounded-lg bg-[#08150f] border border-[#142e20]">
                  <span className="text-[10px] text-[#668374] block">Income Range</span>
                  <span className="text-white font-semibold">{userProfile.incomeRange}</span>
                </div>

                <div className="p-2.5 rounded-lg bg-[#08150f] border border-[#142e20]">
                  <span className="text-[10px] text-[#668374] block">Employment Status</span>
                  <span className="text-white font-semibold">{userProfile.employmentStatus}</span>
                </div>

                <div className="p-2.5 rounded-lg bg-[#08150f] border border-[#142e20]">
                  <span className="text-[10px] text-[#668374] block">Insurance Status</span>
                  <span className="text-[#f5c542] font-semibold">{userProfile.insuranceStatus}</span>
                </div>
              </div>
            )}
          </div>

          <button
            onClick={() => setIsEditingProfile(true)}
            className="w-full mt-4 py-2 rounded-lg bg-[#0b1c13] border border-[#1b3d2b] hover:border-[#00f076]/40 text-xs font-mono text-[#8ca497] hover:text-white transition-all text-center"
          >
            Edit Profile
          </button>
        </div>

        {/* Center Column: Giant Holographic Scanner Radar */}
        <div className="lg:col-span-5 cyber-card p-6 rounded-xl border border-[#00f076]/30 flex flex-col items-center justify-between text-center min-h-[480px]">
          
          <div className="w-full">
            <span className="text-[11px] font-mono uppercase tracking-widest text-[#00ff88] font-bold">
              AI REAL-TIME ELIGIBILITY ENGINE
            </span>
          </div>

          {/* Central Holographic Radar Rings */}
          <div className="relative w-64 h-64 sm:w-72 sm:h-72 my-6 flex items-center justify-center">
            
            {/* Ambient Background Glow */}
            <div className="absolute inset-0 bg-[#00f076]/10 rounded-full blur-xl" />
            
            {/* Outer Static & Dashed Rings */}
            <div className="radar-ring w-full h-full border-[#00f076]/25" />
            <div className="radar-ring w-4/5 h-4/5 border-dashed border-[#00ff88]/30 animate-spin-slow" />
            <div className="radar-ring w-3/5 h-3/5 border-[#d4af37]/35" />
            <div className="radar-ring w-2/5 h-2/5 border-[#00f076]/40" />

            {/* Rotating Radar Sweep Gradient Cone */}
            <div className="absolute inset-0 rounded-full overflow-hidden pointer-events-none animate-radar-sweep opacity-75">
              <div className="w-1/2 h-1/2 bg-gradient-to-br from-[#00ff88]/40 to-transparent origin-bottom-right" />
            </div>

            {/* Center Core HUD */}
            <div className="relative z-10 flex flex-col items-center justify-center p-4 rounded-full bg-[#05110a]/90 border-2 border-[#00ff88] shadow-[0_0_30px_rgba(0,240,118,0.4)] w-36 h-36">
              <span className="text-[9px] font-mono tracking-widest text-[#668774] uppercase font-bold">
                MATCHING
              </span>
              <span className="text-3xl font-mono font-black text-white my-0.5">
                {scanProgress}%
              </span>
              <span className="text-[8px] font-mono text-[#00ff88] tracking-widest uppercase">
                ANALYZING ELIGIBILITY
              </span>
            </div>

          </div>

          {/* Bottom Telemetry Status */}
          <div className="flex items-center gap-2 text-xs font-mono text-[#8ca397]">
            <span className="w-2 h-2 rounded-full bg-[#00ff88] animate-ping" />
            <span>Scanning 128 regional & national healthcare programs...</span>
          </div>

        </div>

        {/* Right Column: TOP MATCHES List */}
        <div className="lg:col-span-4 cyber-card p-5 rounded-xl border border-[#00f076]/25 flex flex-col justify-between">
          
          <div>
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#173323]">
              <h3 className="text-xs font-mono font-bold tracking-widest text-[#719080] uppercase">
                TOP MATCHES
              </h3>
              <span className="text-[11px] font-mono text-[#00ff88] cursor-pointer hover:underline">
                View All (4)
              </span>
            </div>

            {/* Matches List */}
            <div className="space-y-2.5">
              {financialPrograms.map((prog) => (
                <div
                  key={prog.id}
                  onClick={() => handleApplyClick(prog)}
                  className="p-3.5 rounded-xl bg-[#08150f] border border-[#163322] hover:border-[#00f076] hover:shadow-[0_0_15px_rgba(0,240,118,0.2)] transition-all cursor-pointer group"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-start gap-2.5">
                      <div className="mt-0.5">
                        <Emblem size="sm" />
                      </div>
                      <div>
                        <h4 className="text-xs font-bold text-white group-hover:text-[#00ff88] transition-colors leading-tight">
                          {prog.name}
                        </h4>
                        <p className="text-[10px] font-mono text-[#769384] mt-0.5">
                          {prog.matchStatus}
                        </p>
                      </div>
                    </div>

                    <div className="text-right shrink-0">
                      <span className="text-sm font-mono font-extrabold text-[#00ff88] block">
                        {prog.matchScore}%
                      </span>
                      <span className="text-[8px] font-mono text-[#5a7868] uppercase">
                        MATCH
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between mt-2 pt-2 border-t border-[#12281b] text-[10px] font-mono">
                    <span className="text-[#8ca397]">{prog.coverageAmount}</span>
                    <span className="text-[#00ff88] group-hover:underline flex items-center gap-0.5">
                      Apply <ArrowRight className="w-2.5 h-2.5" />
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Disclaimer Footer */}
          <p className="text-[10px] text-[#5b7868] font-mono leading-relaxed mt-4 pt-3 border-t border-[#132a1d]">
            * Results are AI-generated and do not guarantee eligibility. Please verify with official scheme authorities.
          </p>

        </div>

      </div>

    </div>
  );
};
