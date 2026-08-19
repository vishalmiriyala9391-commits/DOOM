import React from 'react';
import { usePlatform } from '../../context/PlatformContext';
import { 
  Activity, 
  MessageSquare, 
  Coins, 
  FileCheck, 
  ArrowRight, 
  FileText, 
  CheckCircle2, 
  Clock, 
  AlertTriangle,
  Bot,
  Building2,
  Upload,
  ChevronRight,
  TrendingUp,
  Sparkles
} from 'lucide-react';
import { ActiveView } from '../../types';

export const UserDashboardView: React.FC = () => {
  const { 
    userProfile, 
    setActiveView, 
    applicationData, 
    financialPrograms 
  } = usePlatform();

  const kpis = [
    { label: 'HEALTH ASSESSMENTS', value: '04', icon: <Activity className="w-4 h-4 text-[#00ff88]" />, view: 'assessment' as ActiveView },
    { label: 'AI CONVERSATIONS', value: '12', icon: <MessageSquare className="w-4 h-4 text-[#00ff88]" />, view: 'assistant' as ActiveView },
    { label: 'ASSISTANCE MATCHES', value: '07', icon: <Coins className="w-4 h-4 text-[#00ff88]" />, view: 'financial' as ActiveView },
    { label: 'ACTIVE APPLICATIONS', value: '02', icon: <FileCheck className="w-4 h-4 text-[#00ff88]" />, view: 'tracking' as ActiveView },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      
      {/* Screen Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#00f076]/15">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="font-serif text-2xl sm:text-3xl font-extrabold tracking-wide text-white">
              DASHBOARD
            </h1>
            <span className="px-2.5 py-0.5 rounded-full bg-[#00f076]/15 border border-[#00f076]/30 text-[10px] font-mono text-[#00ff88] font-bold">
              PATIENT HUB
            </span>
          </div>
          <p className="text-xs sm:text-sm text-[#7e998b] font-mono mt-1">
            Welcome back, <span className="text-white font-semibold">{userProfile.name}</span> — Telemetry synchronized
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="text-right font-mono hidden sm:block">
            <span className="text-[10px] text-[#5c7a6b] block">LAST SYNCHRONIZED</span>
            <span className="text-xs text-[#00ff88] font-bold">TODAY, 10:32 AM</span>
          </div>
        </div>
      </div>

      {/* Top 4 KPI Metrics Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((kpi, idx) => (
          <div
            key={idx}
            onClick={() => setActiveView(kpi.view)}
            className="cyber-card p-4 rounded-xl border border-[#00f076]/25 hover:border-[#00ff88] cursor-pointer group transition-all"
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono tracking-wider font-bold text-[#719080] uppercase">
                {kpi.label}
              </span>
              <div className="p-1.5 rounded bg-[#0c2217] border border-[#00f076]/30 group-hover:border-[#00ff88]">
                {kpi.icon}
              </div>
            </div>
            <div className="mt-3 flex items-baseline gap-2">
              <span className="text-3xl font-mono font-black text-white group-hover:text-[#00ff88] transition-colors">
                {kpi.value}
              </span>
              <span className="text-[10px] font-mono text-[#5f7e6f]">Total Verified</span>
            </div>
          </div>
        ))}
      </div>

      {/* Middle Row: 3 Status Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Card 1: HEALTH OVERVIEW with EKG Wave */}
        <div className="cyber-card p-5 rounded-xl border border-[#00f076]/25 flex flex-col justify-between space-y-4">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono tracking-widest text-[#719080] uppercase font-bold">
                HEALTH OVERVIEW
              </span>
              <span className="text-[10px] font-mono text-[#5b7868]">2 Days Ago</span>
            </div>

            <div className="mt-3 flex items-center justify-between">
              <div>
                <span className="text-[10px] text-[#698677] block font-mono">Latest Assessment</span>
                <span className="text-sm font-mono font-bold text-[#f5c542] block mt-0.5">
                  Moderate Risk
                </span>
              </div>
              <span className="px-2 py-0.5 rounded bg-amber-500/20 text-[#f5c542] border border-amber-500/40 text-[10px] font-mono font-bold">
                Follow Up
              </span>
            </div>

            {/* Glowing Heartbeat / EKG Sparkline */}
            <div className="my-3 py-2 bg-[#06120b] rounded-lg border border-[#142d1f] flex items-center justify-center overflow-hidden">
              <svg className="w-full h-10" viewBox="0 0 200 40">
                <path
                  d="M 0 20 L 40 20 L 50 20 L 60 5 L 70 35 L 80 10 L 90 25 L 100 20 L 140 20 L 150 5 L 160 35 L 170 20 L 200 20"
                  stroke="#00ff88"
                  strokeWidth="2"
                  fill="none"
                  className="drop-shadow-[0_0_6px_#00ff88]"
                />
              </svg>
            </div>
          </div>

          <button
            onClick={() => setActiveView('assessment')}
            className="text-xs font-mono text-[#00ff88] hover:underline flex items-center gap-1"
          >
            <span>View Report</span>
            <ArrowRight className="w-3 h-3" />
          </button>
        </div>

        {/* Card 2: RECOMMENDED ASSISTANCE */}
        <div className="cyber-card p-5 rounded-xl border border-[#00f076]/25 flex flex-col justify-between space-y-4">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono tracking-widest text-[#719080] uppercase font-bold">
                RECOMMENDED ASSISTANCE
              </span>
              <span className="text-[10px] font-mono text-[#00ff88] font-bold">Top Match</span>
            </div>

            <div className="mt-3">
              <span className="text-2xl font-mono font-black text-[#00ff88]">92%</span>
              <h4 className="text-sm font-bold text-white mt-1 leading-snug">
                Healthcare Support Program
              </h4>
              <p className="text-xs text-[#8ba396] font-mono mt-1">
                Subsidized treatment coverage up to ₹5,00,000.
              </p>
            </div>
          </div>

          <button
            onClick={() => setActiveView('financial')}
            className="text-xs font-mono text-[#00ff88] hover:underline flex items-center gap-1"
          >
            <span>View Details</span>
            <ArrowRight className="w-3 h-3" />
          </button>
        </div>

        {/* Card 3: APPLICATION STATUS */}
        <div className="cyber-card p-5 rounded-xl border border-[#00f076]/25 flex flex-col justify-between space-y-4">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono tracking-widest text-[#719080] uppercase font-bold">
                APPLICATION STATUS
              </span>
              <span className="text-[10px] font-mono text-[#5b7868]">#APP-2411</span>
            </div>

            <div className="mt-3">
              <span className="px-2.5 py-1 rounded bg-[#0b291c] text-[#00ff88] border border-[#00ff88] text-xs font-mono font-bold inline-block">
                Under Review
              </span>
              <p className="text-xs text-[#8ba396] font-mono mt-2">
                Tele-verification in progress by state officer.
              </p>
            </div>

            <div className="mt-3">
              <div className="flex justify-between text-[10px] font-mono mb-1 text-[#6a8778]">
                <span>Progress</span>
                <span className="text-[#00ff88] font-bold">60%</span>
              </div>
              <div className="w-full h-1.5 rounded-full bg-[#08150f] overflow-hidden border border-[#142e20]">
                <div className="h-full bg-[#00ff88] w-[60%]" />
              </div>
            </div>
          </div>

          <button
            onClick={() => setActiveView('tracking')}
            className="text-xs font-mono text-[#00ff88] hover:underline flex items-center gap-1"
          >
            <span>View Timeline</span>
            <ArrowRight className="w-3 h-3" />
          </button>
        </div>

      </div>

      {/* QUICK ACTIONS Bar */}
      <div className="cyber-card p-4 rounded-xl border border-[#00f076]/20">
        <h3 className="text-xs font-mono font-bold tracking-widest text-[#719080] uppercase mb-3">
          QUICK ACTIONS
        </h3>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          {[
            { label: 'Start Health Assessment', icon: <Activity className="w-4 h-4 text-[#00ff88]" />, view: 'assessment' as ActiveView },
            { label: 'Chat with AI Assistant', icon: <Bot className="w-4 h-4 text-[#00ff88]" />, view: 'assistant' as ActiveView },
            { label: 'Check Financial Eligibility', icon: <Coins className="w-4 h-4 text-[#00ff88]" />, view: 'financial' as ActiveView },
            { label: 'Find Healthcare', icon: <Building2 className="w-4 h-4 text-[#00ff88]" />, view: 'facility' as ActiveView },
            { label: 'Upload Document', icon: <Upload className="w-4 h-4 text-[#00ff88]" />, view: 'analyzer' as ActiveView },
          ].map((act, i) => (
            <button
              key={i}
              onClick={() => setActiveView(act.view)}
              className="p-3 rounded-lg bg-[#08150f] border border-[#142e20] hover:border-[#00f076] hover:bg-[#0c2217] transition-all flex flex-col items-center text-center gap-2 group cursor-pointer"
            >
              <div className="p-2 rounded-lg bg-[#05110a] border border-[#1a3827] group-hover:border-[#00ff88]">
                {act.icon}
              </div>
              <span className="text-xs font-mono text-[#91a89c] group-hover:text-white font-medium">
                {act.label}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Bottom 3 Columns: Recent Documents / Application Tracker / Notifications */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Column 1: RECENT DOCUMENTS */}
        <div className="cyber-card p-5 rounded-xl border border-[#00f076]/25 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#173323]">
              <h3 className="text-xs font-mono font-bold tracking-widest text-[#719080] uppercase">
                RECENT DOCUMENTS
              </h3>
              <span onClick={() => setActiveView('analyzer')} className="text-[10px] font-mono text-[#00ff88] cursor-pointer hover:underline">
                View All
              </span>
            </div>

            <div className="space-y-2.5">
              {[
                { name: 'Income Certificate.pdf', date: 'Uploaded 2 days ago' },
                { name: 'Medical Report.pdf', date: 'Uploaded 5 days ago' },
                { name: 'Insurance Document.pdf', date: 'Uploaded 7 days ago' },
              ].map((doc, idx) => (
                <div key={idx} className="p-2.5 rounded-lg bg-[#08150f] border border-[#142e20] flex items-center justify-between text-xs font-mono">
                  <div className="flex items-center gap-2">
                    <FileText className="w-3.5 h-3.5 text-[#00ff88]" />
                    <div>
                      <p className="text-white font-medium">{doc.name}</p>
                      <p className="text-[10px] text-[#5e7c6d]">{doc.date}</p>
                    </div>
                  </div>
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#00ff88]" />
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={() => setActiveView('analyzer')}
            className="w-full mt-3 py-2 rounded bg-[#0b1c13] border border-[#163824] text-xs font-mono text-[#00ff88] hover:bg-[#0f291c] transition-colors"
          >
            Upload New Document
          </button>
        </div>

        {/* Column 2: APPLICATION TRACKER */}
        <div className="cyber-card p-5 rounded-xl border border-[#00f076]/25 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#173323]">
              <h3 className="text-xs font-mono font-bold tracking-widest text-[#719080] uppercase">
                APPLICATION TRACKER
              </h3>
              <span onClick={() => setActiveView('tracking')} className="text-[10px] font-mono text-[#00ff88] cursor-pointer hover:underline">
                Full Timeline
              </span>
            </div>

            <div className="space-y-2.5 text-xs font-mono">
              <div className="flex items-center justify-between p-2 rounded bg-[#08150f] border border-[#142e20]">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#00ff88]" />
                  <span className="text-white">Application Created</span>
                </div>
                <span className="text-[10px] text-[#5e7c6d]">May 10, 2024</span>
              </div>

              <div className="flex items-center justify-between p-2 rounded bg-[#08150f] border border-[#142e20]">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#00ff88]" />
                  <span className="text-white">Documents Verified</span>
                </div>
                <span className="text-[10px] text-[#5e7c6d]">May 12, 2024</span>
              </div>

              <div className="flex items-center justify-between p-2 rounded bg-[#0b2418] border border-[#00ff88]/50">
                <div className="flex items-center gap-2">
                  <Clock className="w-3.5 h-3.5 text-[#00ff88] animate-spin" />
                  <span className="text-[#00ff88] font-bold">Under Review</span>
                </div>
                <span className="text-[10px] text-[#00ff88]">May 14, 2024</span>
              </div>
            </div>
          </div>

          <button
            onClick={() => setActiveView('tracking')}
            className="w-full mt-3 py-2 rounded bg-[#0b1c13] border border-[#163824] text-xs font-mono text-[#8ca397] hover:text-white"
          >
            Track Status
          </button>
        </div>

        {/* Column 3: NOTIFICATIONS */}
        <div className="cyber-card p-5 rounded-xl border border-[#00f076]/25 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#173323]">
              <h3 className="text-xs font-mono font-bold tracking-widest text-[#719080] uppercase">
                NOTIFICATIONS
              </h3>
              <span className="text-[10px] font-mono text-[#00ff88] cursor-pointer hover:underline">
                View All
              </span>
            </div>

            <div className="space-y-2.5 text-xs font-mono">
              <div className="p-2.5 rounded-lg bg-[#08150f] border border-[#142e20]">
                <p className="text-white font-medium">Application update</p>
                <span className="text-[10px] text-[#5e7c6d]">2 hours ago</span>
              </div>

              <div className="p-2.5 rounded-lg bg-[#08150f] border border-[#142e20]">
                <p className="text-white font-medium">Document verification pending</p>
                <span className="text-[10px] text-[#5e7c6d]">1 day ago</span>
              </div>

              <div className="p-2.5 rounded-lg bg-[#08150f] border border-[#142e20]">
                <p className="text-white font-medium">Missing document</p>
                <span className="text-[10px] text-[#5e7c6d]">3 days ago</span>
              </div>
            </div>
          </div>

          <p className="text-center text-[10px] font-mono text-[#4e6b5c] mt-3">
            All notifications encrypted.
          </p>
        </div>

      </div>

    </div>
  );
};
