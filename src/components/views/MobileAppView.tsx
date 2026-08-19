import React, { useState } from 'react';
import { usePlatform } from '../../context/PlatformContext';
import { Emblem } from '../common/Emblem';
import { DoctorDoomAvatar } from '../common/DoctorDoomAvatar';
import { 
  Bell, 
  Activity, 
  Coins, 
  Building2, 
  FileText, 
  Home, 
  Bot, 
  User, 
  Sparkles,
  ArrowRight,
  ShieldCheck,
  ChevronRight,
  Wifi,
  Battery
} from 'lucide-react';
import { ActiveView } from '../../types';

export const MobileAppView: React.FC = () => {
  const { userProfile, setActiveView } = usePlatform();
  const [mobileTab, setMobileTab] = useState<'home' | 'assistant' | 'financial' | 'facility' | 'profile'>('home');

  return (
    <div className="max-w-md mx-auto py-4 px-2 flex justify-center">
      
      {/* Smartphone Device Frame Container */}
      <div className="relative w-full max-w-[360px] rounded-[44px] bg-[#020503] border-[6px] border-[#182f23] p-3.5 shadow-[0_25px_60px_rgba(0,0,0,0.95),0_0_30px_rgba(0,240,118,0.2)] overflow-hidden">
        
        {/* Dynamic Island / Notch */}
        <div className="w-28 h-4 bg-[#0a1610] rounded-full mx-auto mb-2 flex items-center justify-between px-3">
          <div className="w-2 h-2 rounded-full bg-[#112a1d]" />
          <div className="w-2 h-2 rounded-full bg-[#00ff88]/50" />
        </div>

        {/* Mobile Status Bar */}
        <div className="flex items-center justify-between px-3 text-[10px] font-mono text-[#769384] mb-3">
          <span className="font-bold text-white">9:41</span>
          <div className="flex items-center gap-1.5">
            <Wifi className="w-3 h-3" />
            <Battery className="w-3.5 h-3.5" />
          </div>
        </div>

        {/* Mobile App Header */}
        <div className="flex items-center justify-between px-1 mb-4 pb-2 border-b border-[#12281c]">
          <div className="flex items-center gap-2">
            <Emblem size="sm" />
            <div>
              <span className="font-serif text-sm font-extrabold tracking-wider bg-gradient-to-r from-white via-[#00f076] to-[#d4af37] bg-clip-text text-transparent">
                DOOMEDIC
              </span>
              <p className="text-[7px] font-mono text-[#547363] tracking-widest uppercase">
                Intelligence For Life
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button className="p-1.5 rounded-full bg-[#0b1b12] text-[#86a293] border border-[#142e20]">
              <Bell className="w-3.5 h-3.5" />
            </button>
            <div className="w-6 h-6 rounded-full bg-[#00ff88]/20 border border-[#00ff88] flex items-center justify-center text-[10px] font-bold text-[#00ff88]">
              A
            </div>
          </div>
        </div>

        {/* Mobile Content Scroll Area */}
        <div className="space-y-4 max-h-[520px] overflow-y-auto pr-1">
          
          {/* Greeting Banner */}
          <div className="px-1">
            <h2 className="font-serif text-lg font-bold text-white leading-tight">
              Hello, {userProfile.name}
            </h2>
            <p className="text-[11px] text-[#719080] font-mono">
              Your health command center
            </p>
          </div>

          {/* AI Health Assistant Banner with Doctor Doom Avatar */}
          <div 
            onClick={() => setActiveView('assistant')}
            className="p-3.5 rounded-2xl bg-gradient-to-r from-[#0c2618] via-[#091a11] to-[#040a06] border border-[#00f076]/40 shadow-lg cursor-pointer flex items-center justify-between group"
          >
            <div className="space-y-1 max-w-[170px]">
              <span className="text-[9px] font-mono text-[#00ff88] uppercase tracking-wider font-bold block">
                AI HEALTH ASSISTANT
              </span>
              <p className="text-xs font-bold text-white leading-snug">
                Get intelligent health guidance
              </p>
              <span className="text-[10px] font-mono text-[#8ca497] flex items-center gap-1 group-hover:text-[#00ff88]">
                Start Chat <ArrowRight className="w-2.5 h-2.5" />
              </span>
            </div>

            <DoctorDoomAvatar variant="avatar" className="w-14 h-14" />
          </div>

          {/* 4 Quick Action Mobile Tiles */}
          <div className="grid grid-cols-4 gap-2">
            {[
              { label: 'Assessment', icon: <Activity className="w-4 h-4 text-[#00ff88]" />, view: 'assessment' as ActiveView },
              { label: 'Financial Help', icon: <Coins className="w-4 h-4 text-[#00ff88]" />, view: 'financial' as ActiveView },
              { label: 'Find Hospital', icon: <Building2 className="w-4 h-4 text-[#00ff88]" />, view: 'facility' as ActiveView },
              { label: 'Documents', icon: <FileText className="w-4 h-4 text-[#00ff88]" />, view: 'analyzer' as ActiveView },
            ].map((item, idx) => (
              <button
                key={idx}
                onClick={() => setActiveView(item.view)}
                className="p-2.5 rounded-xl bg-[#08150f] border border-[#142e20] hover:border-[#00f076] flex flex-col items-center text-center gap-1.5 transition-all"
              >
                <div className="p-2 rounded-lg bg-[#05110a] border border-[#173824]">
                  {item.icon}
                </div>
                <span className="text-[9px] font-mono text-[#8fa79a] font-medium leading-tight">
                  {item.label}
                </span>
              </button>
            ))}
          </div>

          {/* Overview Metrics Card */}
          <div className="cyber-card p-3.5 rounded-2xl border border-[#00f076]/25 space-y-2.5">
            <div className="flex items-center justify-between pb-1.5 border-b border-[#142e20]">
              <span className="text-[10px] font-mono font-bold text-[#719080] uppercase">
                OVERVIEW
              </span>
              <span onClick={() => setActiveView('dashboard')} className="text-[10px] font-mono text-[#00ff88] cursor-pointer">
                View All
              </span>
            </div>

            <div className="space-y-2 text-xs font-mono">
              <div 
                onClick={() => setActiveView('assessment')}
                className="flex items-center justify-between p-2 rounded-lg bg-[#08150f] border border-[#132d1e] cursor-pointer"
              >
                <span className="text-[#a4bcaf]">Health Assessments</span>
                <span className="text-[#00ff88] font-bold">04</span>
              </div>

              <div 
                onClick={() => setActiveView('financial')}
                className="flex items-center justify-between p-2 rounded-lg bg-[#08150f] border border-[#132d1e] cursor-pointer"
              >
                <span className="text-[#a4bcaf]">Assistance Matches</span>
                <span className="text-[#00ff88] font-bold">07</span>
              </div>

              <div 
                onClick={() => setActiveView('tracking')}
                className="flex items-center justify-between p-2 rounded-lg bg-[#08150f] border border-[#132d1e] cursor-pointer"
              >
                <span className="text-[#a4bcaf]">Active Applications</span>
                <span className="text-[#00ff88] font-bold">02</span>
              </div>
            </div>
          </div>

        </div>

        {/* Mobile Bottom Navigation Tab Bar */}
        <div className="mt-4 pt-3 pb-1 border-t border-[#12281c] grid grid-cols-5 gap-1 text-center">
          {[
            { id: 'home', icon: <Home className="w-4 h-4 mx-auto" />, label: 'Home', view: 'hero' as ActiveView },
            { id: 'assistant', icon: <Bot className="w-4 h-4 mx-auto" />, label: 'AI Health', view: 'assistant' as ActiveView },
            { id: 'financial', icon: <Coins className="w-4 h-4 mx-auto" />, label: 'Assistance', view: 'financial' as ActiveView },
            { id: 'facility', icon: <Building2 className="w-4 h-4 mx-auto" />, label: 'Healthcare', view: 'facility' as ActiveView },
            { id: 'profile', icon: <User className="w-4 h-4 mx-auto" />, label: 'Profile', view: 'dashboard' as ActiveView },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => {
                setMobileTab(tab.id as any);
                setActiveView(tab.view);
              }}
              className={`p-1 flex flex-col items-center gap-0.5 text-[9px] font-mono transition-colors ${
                mobileTab === tab.id
                  ? 'text-[#00ff88] font-bold drop-shadow-[0_0_6px_#00ff88]'
                  : 'text-[#5d7c6d] hover:text-white'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

      </div>

    </div>
  );
};
