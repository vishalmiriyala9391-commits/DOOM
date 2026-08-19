import React, { useState } from 'react';
import { usePlatform } from '../../context/PlatformContext';
import { Emblem } from '../common/Emblem';
import { 
  Bell, 
  Smartphone, 
  LayoutGrid, 
  ChevronDown, 
  Sparkles,
  Layers,
  Eye
} from 'lucide-react';
import { ActiveView } from '../../types';

export const Header: React.FC = () => {
  const { 
    activeView, 
    setActiveView, 
    userProfile, 
    isMobileSimulatorOpen, 
    setIsMobileSimulatorOpen 
  } = usePlatform();

  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [isNavDropdownOpen, setIsNavDropdownOpen] = useState(false);

  const navLinks: { label: string; view: ActiveView }[] = [
    { label: 'ALL 10 SCREENS (BOARD)', view: 'board' },
    { label: 'HERO', view: 'hero' },
    { label: 'AI HEALTH', view: 'assistant' },
    { label: 'ASSESSMENT', view: 'assessment' },
    { label: 'FINANCIAL AID', view: 'financial' },
    { label: 'FACILITIES', view: 'facility' },
    { label: 'TRACKING', view: 'tracking' },
    { label: 'DOC ANALYZER', view: 'analyzer' },
    { label: 'DASHBOARD', view: 'dashboard' },
    { label: 'ADMIN', view: 'admin' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-[#050906]/95 backdrop-blur-xl border-b border-[#00f076]/20">
      <div className="max-w-[1780px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Left: Brand Crest & Title */}
        <div 
          onClick={() => setActiveView('board')}
          className="flex items-center gap-3 cursor-pointer group select-none"
        >
          <Emblem size="sm" className="group-hover:scale-105 transition-transform" />
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-serif text-lg tracking-[0.16em] font-extrabold bg-gradient-to-r from-white via-[#00f076] to-[#d4af37] bg-clip-text text-transparent">
                DOOMEDIC
              </span>
            </div>
            <p className="text-[8px] tracking-[0.24em] text-[#5b7868] font-mono uppercase font-bold">
              Intelligence For Life
            </p>
          </div>
        </div>

        {/* Center: Main Navigation */}
        <nav className="hidden lg:flex items-center gap-1.5 overflow-x-auto py-1">
          {navLinks.map((link) => {
            const isActive = activeView === link.view;
            return (
              <button
                key={link.view}
                onClick={() => setActiveView(link.view)}
                className={`px-2.5 py-1 text-[10px] font-mono font-bold tracking-wider uppercase transition-all duration-200 rounded-lg ${
                  isActive 
                    ? 'bg-[#00f076]/20 text-[#00ff88] border border-[#00f076] shadow-[0_0_12px_rgba(0,240,118,0.3)]' 
                    : 'text-[#7e9c8d] hover:text-white hover:bg-[#0c1f15]'
                }`}
              >
                {link.label}
              </button>
            );
          })}
        </nav>

        {/* Right Actions & Utilities */}
        <div className="flex items-center gap-2.5">
          
          {/* Master Board Toggle Button */}
          <button
            onClick={() => setActiveView('board')}
            className={`flex items-center gap-1.5 px-3 py-1.5 text-[10px] font-mono font-bold uppercase rounded-lg border transition-all ${
              activeView === 'board'
                ? 'bg-[#00f076] text-[#030a06] border-[#00ff88] shadow-[0_0_15px_rgba(0,240,118,0.5)]'
                : 'border-[#173a26] bg-[#091b12] text-[#00ff88] hover:border-[#00ff88]'
            }`}
          >
            <LayoutGrid className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">10-Screen Board</span>
          </button>

          {/* Mobile Simulator Toggle Button */}
          <button
            onClick={() => setIsMobileSimulatorOpen(!isMobileSimulatorOpen)}
            title="Open Mobile Simulator"
            className="p-1.5 rounded-lg border border-[#173a26] bg-[#091b12] text-[#d4af37] hover:border-[#d4af37]"
          >
            <Smartphone className="w-3.5 h-3.5" />
          </button>

          {/* User Profile Badge */}
          <div 
            onClick={() => setActiveView('dashboard')}
            className="flex items-center gap-2 px-2 py-1 rounded-full bg-[#091910] border border-[#00f076]/30 hover:border-[#00f076] cursor-pointer"
          >
            <div className="w-5 h-5 rounded-full bg-[#00ff88]/20 border border-[#00ff88] flex items-center justify-center text-[9px] font-bold text-[#00ff88]">
              A
            </div>
            <span className="text-[10px] font-mono font-semibold text-white hidden md:inline">
              {userProfile.name}
            </span>
          </div>

          {/* Mobile Menu Trigger */}
          <div className="lg:hidden">
            <button 
              onClick={() => setIsNavDropdownOpen(!isNavDropdownOpen)}
              className="p-1.5 rounded-lg border border-[#173a26] bg-[#091b12] text-[#93ab9e]"
            >
              <ChevronDown className={`w-4 h-4 transition-transform ${isNavDropdownOpen ? 'rotate-180' : ''}`} />
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Navigation Dropdown */}
      {isNavDropdownOpen && (
        <div className="lg:hidden bg-[#060c08] border-b border-[#00f076]/20 px-4 py-2 space-y-1">
          {navLinks.map((link) => (
            <button
              key={link.view}
              onClick={() => {
                setActiveView(link.view);
                setIsNavDropdownOpen(false);
              }}
              className={`w-full text-left px-3 py-1.5 rounded text-[10px] font-mono font-semibold uppercase ${
                activeView === link.view
                  ? 'bg-[#00f076]/20 text-[#00ff88] font-bold border border-[#00f076]'
                  : 'text-[#8ba396] hover:bg-[#0e2117] hover:text-white'
              }`}
            >
              {link.label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
};
