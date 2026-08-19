import React, { useState } from 'react';
import { usePlatform } from '../../context/PlatformContext';
import { Emblem } from '../common/Emblem';
import { DoctorDoomAvatar } from '../common/DoctorDoomAvatar';
import { Bell, Activity, Coins, Building2, FileText, Home, Bot, User } from 'lucide-react';
import { ActiveView } from '../../types';

export const MobileScreen: React.FC = () => {
  const { userProfile, setActiveView } = usePlatform();
  const [mobileTab, setMobileTab] = useState('home');

  return (
    <div className="flex justify-center items-center h-full">
      <div className="w-[195px] sm:w-[215px] rounded-[26px] bg-[#020503] border-[3px] border-[#182f23] p-2.5 shadow-2xl overflow-hidden font-mono text-[7px]">
        
        {/* Dynamic Island Notch */}
        <div className="w-14 h-2 bg-[#09170f] rounded-full mx-auto mb-1.5 flex items-center justify-between px-1.5">
          <div className="w-1 h-1 rounded-full bg-[#143322]" />
          <div className="w-1 h-1 rounded-full bg-[#00ff88]/60" />
        </div>

        {/* Header */}
        <div className="flex items-center justify-between pb-1 mb-1 border-b border-[#12281c]">
          <div className="flex items-center gap-1">
            <Emblem size="sm" />
            <div>
              <span className="font-serif text-[8px] font-black text-white">DOOMEDIC</span>
              <p className="text-[5px] text-[#557364]">INTELLIGENCE FOR LIFE</p>
            </div>
          </div>
          <Bell className="w-2.5 h-2.5 text-[#00ff88]" />
        </div>

        {/* Greeting */}
        <div className="mb-1.5">
          <p className="text-white font-serif font-bold text-[8px]">Hello, {userProfile.name}</p>
          <p className="text-[6px] text-[#6b8678]">Your health command center</p>
        </div>

        {/* AI Health Assistant Banner */}
        <div 
          onClick={() => setActiveView('assistant')}
          className="p-1.5 rounded-lg bg-[#091f14] border border-[#00f076]/40 mb-1.5 flex items-center justify-between cursor-pointer group"
        >
          <div>
            <span className="text-[5px] text-[#00ff88] font-bold block">AI Health Assistant</span>
            <p className="text-[6px] text-white font-bold group-hover:text-[#00ff88]">Get intelligent health guidance</p>
          </div>
          <DoctorDoomAvatar variant="avatar" className="w-6 h-6" />
        </div>

        {/* 4 Quick Action Tiles */}
        <div className="grid grid-cols-4 gap-1 text-center mb-1.5">
          {[
            { label: 'Assessment', icon: <Activity className="w-2.5 h-2.5 text-[#00ff88]" />, view: 'assessment' as ActiveView },
            { label: 'Financial Help', icon: <Coins className="w-2.5 h-2.5 text-[#00ff88]" />, view: 'financial' as ActiveView },
            { label: 'Find Hospital', icon: <Building2 className="w-2.5 h-2.5 text-[#00ff88]" />, view: 'facility' as ActiveView },
            { label: 'Documents', icon: <FileText className="w-2.5 h-2.5 text-[#00ff88]" />, view: 'analyzer' as ActiveView },
          ].map((item, idx) => (
            <button key={idx} onClick={() => setActiveView(item.view)} className="p-1 rounded bg-[#06120b] border border-[#142e20] hover:border-[#00ff88] transition-all">
              <div className="mx-auto w-fit">{item.icon}</div>
              <span className="text-[5px] text-[#86a293] truncate block mt-0.5">{item.label}</span>
            </button>
          ))}
        </div>

        {/* Overview */}
        <div className="p-1.5 rounded bg-[#06120b] border border-[#142e20] space-y-1 mb-1.5">
          <div className="flex justify-between text-[6px]">
            <span className="text-white font-bold">Overview</span>
            <span className="text-[#00ff88] cursor-pointer">View All</span>
          </div>
          <div className="flex justify-between text-[#8fa89b]"><span>Health Assessments</span><span className="text-white font-bold">04</span></div>
          <div className="flex justify-between text-[#8fa89b]"><span>Assistance Matches</span><span className="text-white font-bold">07</span></div>
          <div className="flex justify-between text-[#8fa89b]"><span>Active Applications</span><span className="text-white font-bold">02</span></div>
        </div>

        {/* Bottom Tab Bar */}
        <div className="grid grid-cols-5 gap-0.5 text-center pt-1 border-t border-[#12281c] text-[#557364]">
          <button onClick={() => setMobileTab('home')} className={mobileTab === 'home' ? 'text-[#00ff88]' : ''}><Home className="w-2.5 h-2.5 mx-auto" /><span>Home</span></button>
          <button onClick={() => { setMobileTab('assistant'); setActiveView('assistant'); }} className={mobileTab === 'assistant' ? 'text-[#00ff88]' : ''}><Bot className="w-2.5 h-2.5 mx-auto" /><span>AI Health</span></button>
          <button onClick={() => { setMobileTab('financial'); setActiveView('financial'); }} className={mobileTab === 'financial' ? 'text-[#00ff88]' : ''}><Coins className="w-2.5 h-2.5 mx-auto" /><span>Assistance</span></button>
          <button onClick={() => { setMobileTab('facility'); setActiveView('facility'); }} className={mobileTab === 'facility' ? 'text-[#00ff88]' : ''}><Building2 className="w-2.5 h-2.5 mx-auto" /><span>Healthcare</span></button>
          <button onClick={() => { setMobileTab('profile'); setActiveView('dashboard'); }} className={mobileTab === 'profile' ? 'text-[#00ff88]' : ''}><User className="w-2.5 h-2.5 mx-auto" /><span>Profile</span></button>
        </div>

      </div>
    </div>
  );
};
