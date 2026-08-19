import React from 'react';
import { usePlatform } from '../../context/PlatformContext';
import { Emblem } from '../common/Emblem';
import { BarChart3, Users, Activity, FileText, Settings, Maximize2 } from 'lucide-react';

export const AdminScreen: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { setActiveView } = usePlatform();

  const stats = [
    { label: 'TOTAL USERS', val: '12,540', diff: '+12.5%' },
    { label: 'AI SESSIONS', val: '28,421', diff: '+18.3%' },
    { label: 'ASSESSMENTS', val: '8,432', diff: '+7.1%' },
    { label: 'APPLICATIONS', val: '2,891', diff: '+20.1%' },
  ];

  const topPrograms = [
    { name: 'Healthcare Support Program', count: 1245 },
    { name: 'Family Health Benefit Scheme', count: 987 },
    { name: 'Medical Aid Assistance', count: 756 },
    { name: 'Senior Care Financial Support', count: 512 },
  ];

  const recentApps = [
    { id: 'APP-2411', status: 'Under Review', date: 'May 14, 2024', color: 'text-[#00ff88]' },
    { id: 'APP-2410', status: 'Documents Required', date: 'May 14, 2024', color: 'text-amber-400' },
    { id: 'APP-2409', status: 'Approved', date: 'May 13, 2024', color: 'text-emerald-400' },
    { id: 'APP-2408', status: 'Rejected', date: 'May 13, 2024', color: 'text-red-400' },
  ];

  return (
    <div className={`screen-box relative overflow-hidden flex flex-col justify-between p-4 sm:p-5 ${isStandalone ? 'max-w-6xl mx-auto min-h-[85vh]' : 'h-full min-h-[440px]'}`}>
      
      {/* Header */}
      <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#142d1f]">
        <div className="flex items-center gap-2">
          <Emblem size="sm" />
          <div>
            <h2 className="font-serif text-sm sm:text-base font-bold text-white tracking-wide">
              ADMIN DASHBOARD
            </h2>
            <p className="text-[8px] sm:text-[9px] text-[#6d8a7b] font-mono">
              Platform overview and management
            </p>
          </div>
        </div>

        {!isStandalone && (
          <button onClick={() => setActiveView('admin')} className="p-1 rounded text-[#6d8a7b] hover:text-[#00ff88]">
            <Maximize2 className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* Grid: Left Mini Toolbar & Analytics */}
      <div className="grid grid-cols-12 gap-3 flex-1 items-stretch">
        
        {/* Left Mini Toolbar */}
        <div className="col-span-1 inner-box p-1.5 flex flex-col items-center justify-around gap-2 text-[#5e7c6d]">
          <button className="p-1 text-[#00ff88] bg-[#00f076]/20 rounded"><BarChart3 className="w-3.5 h-3.5" /></button>
          <button className="p-1 hover:text-white"><Users className="w-3.5 h-3.5" /></button>
          <button className="p-1 hover:text-white"><Activity className="w-3.5 h-3.5" /></button>
          <button className="p-1 hover:text-white"><FileText className="w-3.5 h-3.5" /></button>
          <button className="p-1 hover:text-white"><Settings className="w-3.5 h-3.5" /></button>
        </div>

        {/* Center Main Analytics */}
        <div className="col-span-11 space-y-2">
          
          {/* 4 Stat KPIs */}
          <div className="grid grid-cols-4 gap-1.5">
            {stats.map((st, i) => (
              <div key={i} className="inner-box p-1.5 text-[8px] font-mono">
                <span className="text-[#658273] font-bold block truncate">{st.label}</span>
                <div className="flex items-baseline justify-between mt-0.5">
                  <span className="text-xs font-black text-white">{st.val}</span>
                  <span className="text-[#00ff88] text-[7px]">{st.diff}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Two SVG Charts: User Growth & Applications Over Time */}
          <div className="grid grid-cols-2 gap-2">
            
            {/* User Growth Line Chart */}
            <div className="inner-box p-2 text-[7px] font-mono">
              <div className="flex justify-between text-[#6a8878] mb-1">
                <span className="font-bold text-white">User Growth</span>
                <span>Last 7 Days</span>
              </div>
              <div className="h-16 w-full">
                <svg className="w-full h-full" viewBox="0 0 100 40">
                  <defs>
                    <linearGradient id="adminLineFill" x1="0" y1="0" x2="0" y2="40" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#00ff88" stopOpacity="0.3" />
                      <stop offset="1" stopColor="#00ff88" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <path d="M 0 35 L 15 28 L 30 22 L 45 25 L 60 15 L 75 10 L 100 4 L 100 40 L 0 40 Z" fill="url(#adminLineFill)" />
                  <path d="M 0 35 L 15 28 L 30 22 L 45 25 L 60 15 L 75 10 L 100 4" stroke="#00ff88" strokeWidth="1.5" fill="none" className="drop-shadow-[0_0_4px_#00ff88]" />
                </svg>
              </div>
              <div className="flex justify-between text-[#4e6b5c] text-[6px]">
                <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
              </div>
            </div>

            {/* Applications Over Time Bar Chart */}
            <div className="inner-box p-2 text-[7px] font-mono">
              <div className="flex justify-between text-[#6a8878] mb-1">
                <span className="font-bold text-white">Applications Over Time</span>
                <span>Last 7 Days</span>
              </div>
              <div className="h-16 w-full flex items-end justify-between px-1">
                {[15, 22, 28, 18, 35, 24, 38].map((h, i) => (
                  <div key={i} className="w-2 bg-[#00f076] rounded-t shadow-[0_0_4px_rgba(0,240,118,0.5)]" style={{ height: `${h}px` }} />
                ))}
              </div>
              <div className="flex justify-between text-[#4e6b5c] text-[6px] mt-1">
                <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
              </div>
            </div>

          </div>

          {/* Bottom Tables */}
          <div className="grid grid-cols-2 gap-2 text-[7px] font-mono">
            
            {/* Top Assistance Programs */}
            <div className="inner-box p-2">
              <span className="font-bold text-white block mb-1">Top Assistance Programs</span>
              <div className="space-y-1 text-[#8fa89b]">
                {topPrograms.map((tp, idx) => (
                  <div key={idx} className="flex justify-between">
                    <span className="truncate">{tp.name}</span>
                    <span className="text-[#00ff88] font-bold">{tp.count}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Applications */}
            <div className="inner-box p-2">
              <span className="font-bold text-white block mb-1">Recent Applications</span>
              <div className="space-y-1">
                {recentApps.map((app, idx) => (
                  <div key={idx} className="flex justify-between">
                    <span className="text-white font-medium">{app.id}</span>
                    <span className={`${app.color} font-bold`}>{app.status}</span>
                    <span className="text-[#557364]">{app.date}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
};
