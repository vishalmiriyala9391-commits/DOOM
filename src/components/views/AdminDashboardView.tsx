import React, { useState } from 'react';
import { 
  Users, 
  Activity, 
  FileText, 
  ShieldAlert, 
  TrendingUp, 
  BarChart3, 
  Layers, 
  Settings, 
  CheckCircle2, 
  AlertCircle, 
  Clock, 
  XCircle,
  Sparkles,
  Search,
  Filter
} from 'lucide-react';

export const AdminDashboardView: React.FC = () => {
  const [adminTab, setAdminTab] = useState<'overview' | 'users' | 'analytics' | 'docs' | 'settings'>('overview');

  const stats = [
    { label: 'TOTAL USERS', value: '12,540', change: '+12.5%', isPositive: true },
    { label: 'AI SESSIONS', value: '28,421', change: '+18.3%', isPositive: true },
    { label: 'ASSESSMENTS', value: '8,432', change: '+7.1%', isPositive: true },
    { label: 'APPLICATIONS', value: '2,891', change: '+20.1%', isPositive: true },
  ];

  const topPrograms = [
    { name: 'Healthcare Support Program', count: 1245 },
    { name: 'Family Health Benefit Scheme', count: 987 },
    { name: 'Medical Aid Assistance', count: 756 },
    { name: 'Senior Care Financial Support', count: 512 },
  ];

  const recentApps = [
    { id: 'APP-2411', status: 'Under Review', date: 'May 14, 2024', color: 'text-[#00ff88] bg-[#00f076]/15 border-[#00f076]/40' },
    { id: 'APP-2410', status: 'Documents Required', date: 'May 14, 2024', color: 'text-amber-400 bg-amber-500/15 border-amber-500/40' },
    { id: 'APP-2409', status: 'Approved', date: 'May 13, 2024', color: 'text-emerald-400 bg-emerald-500/20 border-emerald-500/40' },
    { id: 'APP-2408', status: 'Rejected', date: 'May 13, 2024', color: 'text-red-400 bg-red-500/15 border-red-500/40' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      
      {/* Screen Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#00f076]/15">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="font-serif text-2xl sm:text-3xl font-extrabold tracking-wide text-white">
              ADMIN DASHBOARD
            </h1>
            <span className="px-2.5 py-0.5 rounded bg-red-500/20 text-red-400 border border-red-500/40 text-[10px] font-mono font-bold">
              ROOT ACCESS
            </span>
          </div>
          <p className="text-xs sm:text-sm text-[#7e998b] font-mono mt-1">
            Platform overview and telemetry management
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-mono text-[#00ff88] flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0c2217] border border-[#00f076]/30">
            <span className="w-2 h-2 rounded-full bg-[#00ff88] animate-pulse" />
            Cluster Node: AP-SOUTH-1
          </span>
        </div>
      </div>

      {/* Main Admin Grid with Left Mini Nav Bar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Mini Admin Toolbar */}
        <div className="lg:col-span-1 cyber-card p-3 rounded-xl border border-[#00f076]/20 flex lg:flex-col justify-around items-center gap-4">
          {[
            { id: 'overview', icon: <BarChart3 className="w-5 h-5" />, label: 'Overview' },
            { id: 'users', icon: <Users className="w-5 h-5" />, label: 'Users' },
            { id: 'analytics', icon: <Activity className="w-5 h-5" />, label: 'Analytics' },
            { id: 'docs', icon: <FileText className="w-5 h-5" />, label: 'Documents' },
            { id: 'settings', icon: <Settings className="w-5 h-5" />, label: 'Settings' },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setAdminTab(tab.id as any)}
              title={tab.label}
              className={`p-2.5 rounded-lg transition-all ${
                adminTab === tab.id
                  ? 'bg-[#00f076]/20 text-[#00ff88] border border-[#00ff88] shadow-[0_0_10px_rgba(0,240,118,0.3)]'
                  : 'text-[#638071] hover:text-white hover:bg-[#0c1f15]'
              }`}
            >
              {tab.icon}
            </button>
          ))}
        </div>

        {/* Center/Right Main Admin Analytics Area */}
        <div className="lg:col-span-11 space-y-6">
          
          {/* Top 4 Stat KPI Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map((st, i) => (
              <div key={i} className="cyber-card p-4 rounded-xl border border-[#00f076]/25">
                <span className="text-[10px] font-mono tracking-wider text-[#719080] font-bold uppercase block">
                  {st.label}
                </span>
                <div className="flex items-baseline justify-between mt-2">
                  <span className="text-2xl font-mono font-black text-white">
                    {st.value}
                  </span>
                  <span className="text-xs font-mono font-bold text-[#00ff88]">
                    {st.change}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Charts Row: User Growth (Line) & Applications Over Time (Bar) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Chart 1: User Growth Line Chart */}
            <div className="cyber-card p-5 rounded-xl border border-[#00f076]/25 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-mono font-bold tracking-widest text-[#719080] uppercase">
                  USER GROWTH
                </h3>
                <span className="text-[10px] font-mono text-[#5b7868]">Last 7 Days</span>
              </div>

              {/* Area SVG Chart */}
              <div className="h-44 w-full flex items-end pt-4">
                <svg className="w-full h-full" viewBox="0 0 300 120">
                  <defs>
                    <linearGradient id="adminChartGrad" x1="0" y1="0" x2="0" y2="120" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#00ff88" stopOpacity="0.35" />
                      <stop offset="1" stopColor="#00ff88" stopOpacity="0.0" />
                    </linearGradient>
                  </defs>

                  {/* Grid Lines */}
                  <line x1="0" y1="30" x2="300" y2="30" stroke="#10291d" strokeDasharray="3 3" />
                  <line x1="0" y1="70" x2="300" y2="70" stroke="#10291d" strokeDasharray="3 3" />
                  <line x1="0" y1="110" x2="300" y2="110" stroke="#10291d" />

                  {/* Area fill */}
                  <path
                    d="M 0 110 L 0 95 L 45 80 L 95 65 L 145 75 L 195 40 L 245 30 L 295 15 L 295 110 Z"
                    fill="url(#adminChartGrad)"
                  />

                  {/* Line Stroke */}
                  <path
                    d="M 0 95 L 45 80 L 95 65 L 145 75 L 195 40 L 245 30 L 295 15"
                    stroke="#00ff88"
                    strokeWidth="2.5"
                    fill="none"
                    className="drop-shadow-[0_0_8px_#00ff88]"
                  />

                  {/* Node Dots */}
                  {[
                    { cx: 0, cy: 95 },
                    { cx: 45, cy: 80 },
                    { cx: 95, cy: 65 },
                    { cx: 145, cy: 75 },
                    { cx: 195, cy: 40 },
                    { cx: 245, cy: 30 },
                    { cx: 295, cy: 15 },
                  ].map((pt, idx) => (
                    <circle key={idx} cx={pt.cx} cy={pt.cy} r="3" fill="#ffffff" stroke="#00ff88" strokeWidth="2" />
                  ))}
                </svg>
              </div>

              <div className="flex justify-between text-[10px] font-mono text-[#5b7868] pt-1">
                <span>Mon</span>
                <span>Tue</span>
                <span>Wed</span>
                <span>Thu</span>
                <span>Fri</span>
                <span>Sat</span>
                <span>Sun</span>
              </div>
            </div>

            {/* Chart 2: Applications Over Time Bar Chart */}
            <div className="cyber-card p-5 rounded-xl border border-[#00f076]/25 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-mono font-bold tracking-widest text-[#719080] uppercase">
                  APPLICATIONS OVER TIME
                </h3>
                <span className="text-[10px] font-mono text-[#5b7868]">Last 7 Days</span>
              </div>

              {/* Bar Chart SVG */}
              <div className="h-44 w-full flex items-end pt-4">
                <svg className="w-full h-full" viewBox="0 0 300 120">
                  <line x1="0" y1="30" x2="300" y2="30" stroke="#10291d" strokeDasharray="3 3" />
                  <line x1="0" y1="70" x2="300" y2="70" stroke="#10291d" strokeDasharray="3 3" />
                  <line x1="0" y1="110" x2="300" y2="110" stroke="#10291d" />

                  {/* 7 Bars */}
                  <rect x="20" y="55" width="22" height="55" rx="3" fill="#00f076" className="opacity-70 hover:opacity-100" />
                  <rect x="60" y="40" width="22" height="70" rx="3" fill="#00f076" className="opacity-80 hover:opacity-100" />
                  <rect x="100" y="30" width="22" height="80" rx="3" fill="#00f076" className="opacity-75 hover:opacity-100" />
                  <rect x="140" y="50" width="22" height="60" rx="3" fill="#00f076" className="opacity-65 hover:opacity-100" />
                  <rect x="180" y="20" width="22" height="90" rx="3" fill="#00ff88" className="drop-shadow-[0_0_8px_#00ff88]" />
                  <rect x="220" y="35" width="22" height="75" rx="3" fill="#00f076" className="opacity-80 hover:opacity-100" />
                  <rect x="260" y="15" width="22" height="95" rx="3" fill="#00ff88" className="drop-shadow-[0_0_8px_#00ff88]" />
                </svg>
              </div>

              <div className="flex justify-between text-[10px] font-mono text-[#5b7868] pt-1">
                <span>Mon</span>
                <span>Tue</span>
                <span>Wed</span>
                <span>Thu</span>
                <span>Fri</span>
                <span>Sat</span>
                <span>Sun</span>
              </div>
            </div>

          </div>

          {/* Bottom Tables Row: Top Assistance Programs & Recent Applications */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Table 1: Top Assistance Programs */}
            <div className="cyber-card p-5 rounded-xl border border-[#00f076]/25 space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-[#153123]">
                <h3 className="text-xs font-mono font-bold tracking-widest text-[#719080] uppercase">
                  TOP ASSISTANCE PROGRAMS
                </h3>
                <span className="text-[10px] font-mono text-[#5b7868]">Applications</span>
              </div>

              <div className="space-y-2 text-xs font-mono">
                {topPrograms.map((tp, idx) => (
                  <div key={idx} className="flex items-center justify-between p-2 rounded bg-[#08150f] border border-[#142e20]">
                    <span className="text-white font-medium">{tp.name}</span>
                    <span className="text-[#00ff88] font-bold">{tp.count}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Table 2: Recent Applications */}
            <div className="cyber-card p-5 rounded-xl border border-[#00f076]/25 space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-[#153123]">
                <h3 className="text-xs font-mono font-bold tracking-widest text-[#719080] uppercase">
                  RECENT APPLICATIONS
                </h3>
                <span className="text-[10px] font-mono text-[#00ff88] cursor-pointer hover:underline">
                  Manage (2,891)
                </span>
              </div>

              <div className="space-y-2 text-xs font-mono">
                {recentApps.map((app, idx) => (
                  <div key={idx} className="flex items-center justify-between p-2 rounded bg-[#08150f] border border-[#142e20]">
                    <span className="text-white font-bold">{app.id}</span>
                    <span className={`px-2 py-0.5 rounded border text-[10px] font-bold ${app.color}`}>
                      {app.status}
                    </span>
                    <span className="text-[10px] text-[#5e7c6e]">{app.date}</span>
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
