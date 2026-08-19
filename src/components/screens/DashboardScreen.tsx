import React from 'react';
import { usePlatform } from '../../context/PlatformContext';
import { Emblem } from '../common/Emblem';
import { 
  Activity, 
  MessageSquare, 
  Coins, 
  FileCheck, 
  Bell, 
  Maximize2, 
  FileText, 
  CheckCircle2, 
  Clock, 
  Building2, 
  Upload, 
  Bot
} from 'lucide-react';
import { ActiveView } from '../../types';

export const DashboardScreen: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { userProfile, setActiveView } = usePlatform();

  return (
    <div className={`screen-box relative overflow-hidden flex flex-col justify-between p-4 sm:p-5 ${isStandalone ? 'max-w-6xl mx-auto min-h-[85vh]' : 'h-full min-h-[500px]'}`}>
      
      {/* Header */}
      <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#142d1f]">
        <div className="flex items-center gap-2">
          <Emblem size="sm" />
          <div>
            <h2 className="font-serif text-sm sm:text-base font-bold text-white tracking-wide">
              DASHBOARD
            </h2>
            <p className="text-[8px] sm:text-[9px] text-[#6d8a7b] font-mono">
              Welcome back, {userProfile.name}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button className="p-1 rounded bg-[#0b1d13] text-[#7ea08f] border border-[#142e20] hover:text-[#00ff88]">
            <Bell className="w-3 h-3 text-[#00ff88]" />
          </button>
          <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-[#00f076] to-[#04331e] border border-[#00ff88] flex items-center justify-center text-[10px] font-bold text-[#020905]">
            A
          </div>
          {!isStandalone && (
            <button onClick={() => setActiveView('dashboard')} className="p-1 rounded text-[#6d8a7b] hover:text-[#00ff88]">
              <Maximize2 className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* 4 Stat Badges Row */}
      <div className="grid grid-cols-4 gap-2 mb-3">
        {[
          { label: 'HEALTH ASSESSMENTS', val: '04', view: 'assessment' as ActiveView },
          { label: 'AI CONVERSATIONS', val: '12', view: 'assistant' as ActiveView },
          { label: 'ASSISTANCE MATCHES', val: '07', view: 'financial' as ActiveView },
          { label: 'ACTIVE APPLICATIONS', val: '02', view: 'tracking' as ActiveView },
        ].map((item, i) => (
          <div 
            key={i} 
            onClick={() => setActiveView(item.view)}
            className="inner-box p-2 text-center cursor-pointer hover:border-[#00ff88] transition-all group"
          >
            <span className="text-[7px] font-mono text-[#618070] font-bold block truncate uppercase">{item.label}</span>
            <span className="text-base sm:text-lg font-mono font-black text-white group-hover:text-[#00ff88] transition-colors">{item.val}</span>
          </div>
        ))}
      </div>

      {/* Middle 3 Boxes: Health Overview, Recommended Assistance, Application Status */}
      <div className="grid grid-cols-3 gap-2 mb-3">
        
        {/* Health Overview with EKG */}
        <div className="inner-box p-2.5 flex flex-col justify-between">
          <div>
            <span className="text-[8px] font-mono font-bold text-[#719080] uppercase block">HEALTH OVERVIEW</span>
            <p className="text-[9px] text-[#f5c542] font-mono font-bold mt-0.5">Moderate Risk</p>
            <span className="text-[7px] text-[#557364] font-mono">2 Days Ago</span>

            <div className="my-1.5 py-1 bg-[#040a06] rounded border border-[#11261b]">
              <svg className="w-full h-5" viewBox="0 0 100 20">
                <path d="M 0 10 L 20 10 L 25 2 L 30 18 L 35 10 L 50 10 L 55 2 L 60 18 L 65 10 L 100 10" stroke="#00ff88" strokeWidth="1.5" fill="none" className="drop-shadow-[0_0_4px_#00ff88]" />
              </svg>
            </div>
          </div>
          <span onClick={() => setActiveView('assessment')} className="text-[8px] font-mono text-[#00ff88] cursor-pointer hover:underline">View Report</span>
        </div>

        {/* Recommended Assistance */}
        <div className="inner-box p-2.5 flex flex-col justify-between">
          <div>
            <span className="text-[8px] font-mono font-bold text-[#719080] uppercase block">RECOMMENDED ASSISTANCE</span>
            <p className="text-[7px] text-[#557364] font-mono mt-0.5">Top Match</p>
            <span className="text-sm sm:text-base font-mono font-black text-[#00ff88]">92%</span>
            <p className="text-[8px] font-semibold text-white truncate leading-tight mt-0.5">Healthcare Support Program</p>
          </div>
          <span onClick={() => setActiveView('financial')} className="text-[8px] font-mono text-[#00ff88] cursor-pointer hover:underline mt-1">View Details</span>
        </div>

        {/* Application Status */}
        <div className="inner-box p-2.5 flex flex-col justify-between">
          <div>
            <span className="text-[8px] font-mono font-bold text-[#719080] uppercase block">APPLICATION STATUS</span>
            <span className="text-[8px] font-mono text-[#00ff88] font-bold block mt-0.5">Under Review</span>
            <span className="text-[7px] text-[#557364] font-mono">Application: #APP-2411</span>

            <div className="w-full h-1 bg-[#040a06] rounded-full mt-2 overflow-hidden border border-[#11261b]">
              <div className="h-full bg-[#00ff88] w-[60%]" />
            </div>
          </div>
          <span onClick={() => setActiveView('tracking')} className="text-[8px] font-mono text-[#00ff88] cursor-pointer hover:underline mt-1">View Timeline</span>
        </div>

      </div>

      {/* QUICK ACTIONS Row */}
      <div className="inner-box p-2 mb-3">
        <span className="text-[8px] font-mono font-bold text-[#719080] uppercase block mb-1.5">QUICK ACTIONS</span>
        <div className="grid grid-cols-5 gap-1 text-center text-[7px] font-mono text-[#91a89c]">
          {[
            { label: 'Start Health Assessment', icon: <Activity className="w-3 h-3 text-[#00ff88]" />, view: 'assessment' as ActiveView },
            { label: 'Chat with AI Assistant', icon: <Bot className="w-3 h-3 text-[#00ff88]" />, view: 'assistant' as ActiveView },
            { label: 'Check Financial Eligibility', icon: <Coins className="w-3 h-3 text-[#00ff88]" />, view: 'financial' as ActiveView },
            { label: 'Find Healthcare', icon: <Building2 className="w-3 h-3 text-[#00ff88]" />, view: 'facility' as ActiveView },
            { label: 'Upload Document', icon: <Upload className="w-3 h-3 text-[#00ff88]" />, view: 'analyzer' as ActiveView },
          ].map((act, idx) => (
            <button 
              key={idx} 
              onClick={() => setActiveView(act.view)} 
              className="p-1 rounded bg-[#06120b] border border-[#12281b] hover:border-[#00ff88] hover:bg-[#092214] flex flex-col items-center gap-1 transition-all"
            >
              {act.icon}
              <span className="truncate w-full">{act.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Bottom 3 Columns: Documents / Tracker / Notifications */}
      <div className="grid grid-cols-3 gap-2">
        
        {/* Recent Documents */}
        <div className="inner-box p-2">
          <span className="text-[8px] font-mono font-bold text-[#719080] uppercase block mb-1">RECENT DOCUMENTS</span>
          <div className="space-y-1 text-[7px] font-mono text-[#93aba0]">
            <p className="truncate text-white">Income Certificate.pdf</p>
            <p className="truncate text-white">Medical Report.pdf</p>
            <p className="truncate text-white">Insurance Document.pdf</p>
          </div>
          <span onClick={() => setActiveView('analyzer')} className="text-[7px] font-mono text-[#00ff88] cursor-pointer hover:underline block mt-1">View All</span>
        </div>

        {/* Application Tracker */}
        <div className="inner-box p-2">
          <span className="text-[8px] font-mono font-bold text-[#719080] uppercase block mb-1">APPLICATION TRACKER</span>
          <div className="space-y-0.5 text-[7px] font-mono">
            <p className="text-[#a4bcaf]">✓ Application Created</p>
            <p className="text-[#a4bcaf]">✓ Documents Verified</p>
            <p className="text-[#00ff88] font-bold">● Under Review</p>
          </div>
          <span onClick={() => setActiveView('tracking')} className="text-[7px] font-mono text-[#00ff88] cursor-pointer hover:underline block mt-1">View Full Timeline</span>
        </div>

        {/* Notifications */}
        <div className="inner-box p-2">
          <span className="text-[8px] font-mono font-bold text-[#719080] uppercase block mb-1">NOTIFICATIONS</span>
          <div className="space-y-0.5 text-[7px] font-mono text-[#8ea89b]">
            <p className="text-white truncate">Application update</p>
            <p className="text-white truncate">Document verification pending</p>
            <p className="text-white truncate">Missing document</p>
          </div>
          <span className="text-[7px] font-mono text-[#00ff88] cursor-pointer hover:underline block mt-1">View All Notifications</span>
        </div>

      </div>

    </div>
  );
};
