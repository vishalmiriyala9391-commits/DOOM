import React from 'react';
import { usePlatform } from '../../context/PlatformContext';
import { Emblem } from '../common/Emblem';
import { DoctorDoomAvatar } from '../common/DoctorDoomAvatar';
import { 
  Bot, 
  Activity, 
  Coins, 
  FileSearch, 
  Building2, 
  FileCheck, 
  Maximize2,
  Cpu,
  ShieldCheck,
  Zap,
  Sparkles
} from 'lucide-react';
import { ActiveView } from '../../types';

export const HeroScreen: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { setActiveView } = usePlatform();

  const featureCards = [
    { title: 'AI Health Assistant', icon: <Bot className="w-4 h-4 text-[#00f076]" />, view: 'assistant' as ActiveView, tag: 'LIVE' },
    { title: 'Health Risk Assessment', icon: <Activity className="w-4 h-4 text-[#00f076]" />, view: 'assessment' as ActiveView, tag: 'STEP 2/6' },
    { title: 'Financial Assistance Matcher', icon: <Coins className="w-4 h-4 text-[#00f076]" />, view: 'financial' as ActiveView, tag: '87% MATCH' },
    { title: 'Document Analyzer', icon: <FileSearch className="w-4 h-4 text-[#00f076]" />, view: 'analyzer' as ActiveView, tag: '98% OCR' },
    { title: 'Healthcare Facility Finder', icon: <Building2 className="w-4 h-4 text-[#00f076]" />, view: 'facility' as ActiveView, tag: 'GPS ON' },
    { title: 'Application Tracking', icon: <FileCheck className="w-4 h-4 text-[#00f076]" />, view: 'tracking' as ActiveView, tag: 'APP-2411' },
  ];

  return (
    <div className={`screen-box relative overflow-hidden flex flex-col justify-between p-4 sm:p-5 ${isStandalone ? 'max-w-6xl mx-auto min-h-[85vh]' : 'h-full min-h-[500px]'}`}>
      
      {/* HUD Corner Accents */}
      <div className="hud-corner-tl" />
      <div className="hud-corner-tr" />
      <div className="hud-corner-bl" />
      <div className="hud-corner-br" />

      {/* Top Navbar */}
      <div className="flex items-center justify-between pb-3 border-b border-[#142d1f] relative z-10">
        
        {/* Left: Brand Crest & Title */}
        <div className="flex items-center gap-2">
          <Emblem size="sm" />
          <div>
            <div className="flex items-center gap-1">
              <span className="font-serif text-sm sm:text-base font-black tracking-[0.18em] bg-gradient-to-r from-white via-[#00f076] to-[#d4af37] bg-clip-text text-transparent">
                DOOMEDIC
              </span>
              <span className="px-1 py-0.2 rounded bg-[#0b2416] border border-[#00ff88]/50 text-[6px] font-mono text-[#00ff88] font-bold">
                PRO v2.5
              </span>
            </div>
            <p className="text-[7px] font-mono tracking-[0.24em] text-[#557364] uppercase font-bold">
              Intelligence For Life
            </p>
          </div>
        </div>

        {/* Center Navigation Links */}
        <div className="hidden sm:flex items-center gap-4 text-[9px] font-mono font-semibold uppercase tracking-wider">
          <span className="text-[#00ff88] border-b-2 border-[#00ff88] pb-0.5 font-bold cursor-pointer drop-shadow-[0_0_8px_#00ff88]">HOME</span>
          <span onClick={() => setActiveView('assistant')} className="text-[#719080] hover:text-white cursor-pointer transition-colors">AI HEALTH</span>
          <span onClick={() => setActiveView('financial')} className="text-[#719080] hover:text-white cursor-pointer transition-colors">FINANCIAL ASSISTANCE</span>
          <span onClick={() => setActiveView('facility')} className="text-[#719080] hover:text-white cursor-pointer transition-colors">HEALTHCARE</span>
          <span className="text-[#719080] hover:text-white cursor-pointer transition-colors">ABOUT US</span>
        </div>

        {/* Right Access Button & Fullscreen */}
        <div className="flex items-center gap-2">
          <button 
            onClick={() => setActiveView('dashboard')}
            className="px-3.5 py-1 rounded-full border border-[#00f076] bg-gradient-to-r from-[#07190f] to-[#0d2a1a] text-[8px] sm:text-[9px] font-mono font-bold tracking-wider text-[#00ff88] hover:shadow-[0_0_16px_rgba(0,240,118,0.6)] hover:border-[#00ff88] transition-all uppercase flex items-center gap-1"
          >
            <Sparkles className="w-2.5 h-2.5" />
            <span>Access Platform</span>
          </button>
          {!isStandalone && (
            <button 
              onClick={() => setActiveView('hero')}
              className="p-1 rounded bg-[#06140c] text-[#719080] hover:text-[#00ff88]"
              title="Fullscreen"
            >
              <Maximize2 className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Main Hero Area: Headline, Subtitle, CTAs & DOOM.JPG Visual */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center my-auto py-3 relative">
        
        {/* Left Column: Hero Typography */}
        <div className="md:col-span-6 space-y-3 z-10">
          <div className="flex items-center gap-2">
            <span className="text-[9px] sm:text-[10px] font-mono font-bold tracking-[0.28em] text-[#00f076] uppercase">
              AI-POWERED
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-[#00ff88] animate-ping" />
          </div>

          <h1 className="font-serif text-2xl sm:text-3xl lg:text-[2.2rem] font-black text-white leading-[1.08] tracking-tight">
            HEALTHCARE.<br />
            <span className="bg-gradient-to-r from-[#00ff88] to-[#99ffcc] bg-clip-text text-transparent">FINANCIAL</span><br />
            ASSISTANCE.
          </h1>

          <div className="text-[10px] sm:text-[11px] text-[#86a294] font-light leading-relaxed max-w-sm space-y-0.5">
            <p>Understand your health.</p>
            <p>Discover financial assistance.</p>
            <p>Navigate your future with intelligent technology.</p>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center gap-2.5 pt-2">
            <button
              onClick={() => setActiveView('assessment')}
              className="btn-green-solid px-4 py-2 text-[9px] sm:text-[10px] tracking-wider uppercase flex items-center gap-1.5 cursor-pointer"
            >
              <Zap className="w-3 h-3 text-[#030905]" />
              <span>Start Health Assessment</span>
            </button>

            <button
              onClick={() => setActiveView('financial')}
              className="btn-green-outline px-4 py-2 text-[9px] sm:text-[10px] font-semibold tracking-wider uppercase flex items-center gap-1 cursor-pointer"
            >
              <Coins className="w-3 h-3 text-[#00ff88]" />
              <span>Find Financial Assistance</span>
            </button>
          </div>

          {/* Advanced Telemetry Ribbon */}
          <div className="flex items-center gap-3 pt-2 text-[7px] font-mono text-[#5b7868]">
            <span className="flex items-center gap-1"><Cpu className="w-2.5 h-2.5 text-[#00ff88]" /> LATENCY: 12ms</span>
            <span className="flex items-center gap-1"><ShieldCheck className="w-2.5 h-2.5 text-[#d4af37]" /> BIO-SYNC: 99.4%</span>
            <span className="text-[#00ff88]">● PROTOCOL ONLINE</span>
          </div>
        </div>

        {/* Right Column: Exact DOOM.JPG Graphic with Holographic Border */}
        <div className="md:col-span-6 relative flex items-center justify-center">
          <DoctorDoomAvatar variant="hero" className="w-full max-w-[380px]" />
        </div>

      </div>

      {/* Bottom 6 Feature Cards Ribbon */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 pt-3 border-t border-[#132a1d] relative z-10">
        {featureCards.map((card, idx) => (
          <div
            key={idx}
            onClick={() => setActiveView(card.view)}
            className="inner-box p-2 rounded-lg hover:border-[#00ff88] hover:bg-[#0a1e13] transition-all cursor-pointer flex flex-col justify-between h-[78px] group relative overflow-hidden"
          >
            <div className="flex items-center justify-between">
              <div className="p-1 rounded bg-[#0b2216] w-fit border border-[#143824] group-hover:border-[#00ff88]">
                {card.icon}
              </div>
              <span className="text-[6px] font-mono font-bold text-[#00ff88] px-1 py-0.2 rounded bg-[#06170d] border border-[#00f076]/30">
                {card.tag}
              </span>
            </div>
            <h4 className="text-[8px] font-semibold font-mono text-[#cce0d6] group-hover:text-[#00ff88] leading-tight">
              {card.title}
            </h4>
          </div>
        ))}
      </div>

    </div>
  );
};
