import React from 'react';
import { usePlatform } from '../../context/PlatformContext';
import { HeroView } from './HeroView';
import { HealthAssistantView } from './HealthAssistantView';
import { UserDashboardView } from './UserDashboardView';
import { HealthAssessmentView } from './HealthAssessmentView';
import { FinancialMatcherView } from './FinancialMatcherView';
import { FacilityFinderView } from './FacilityFinderView';
import { ApplicationTrackingView } from './ApplicationTrackingView';
import { DocumentAnalyzerView } from './DocumentAnalyzerView';
import { AdminDashboardView } from './AdminDashboardView';
import { MobileAppView } from './MobileAppView';
import { Maximize2, Sparkles, Layers, Eye } from 'lucide-react';
import { ActiveView } from '../../types';

export const ShowcaseCollageView: React.FC = () => {
  const { setActiveView } = usePlatform();

  const screens: {
    id: ActiveView;
    title: string;
    category: string;
    component: React.ReactNode;
  }[] = [
    { id: 'hero', title: '1. HERO LANDING PAGE', category: 'Landing Experience', component: <HeroView /> },
    { id: 'assistant', title: '2. AI HEALTH ASSISTANT', category: 'Conversational Triage', component: <HealthAssistantView /> },
    { id: 'dashboard', title: '3. USER COMMAND DASHBOARD', category: 'Patient Portal', component: <UserDashboardView /> },
    { id: 'assessment', title: '4. HEALTH ASSESSMENT WIZARD', category: 'Diagnostics Engine', component: <HealthAssessmentView /> },
    { id: 'financial', title: '5. FINANCIAL ASSISTANCE MATCHER', category: 'Welfare AI Scanner', component: <FinancialMatcherView /> },
    { id: 'facility', title: '6. HEALTHCARE FACILITY FINDER', category: 'Interactive Cyber Map', component: <FacilityFinderView /> },
    { id: 'tracking', title: '7. APPLICATION TRACKING', category: 'Status Telemetry', component: <ApplicationTrackingView /> },
    { id: 'analyzer', title: '8. AI DOCUMENT ANALYZER', category: 'OCR Neural Extraction', component: <DocumentAnalyzerView /> },
    { id: 'admin', title: '9. ADMIN ANALYTICS DASHBOARD', category: 'Enterprise Metrics', component: <AdminDashboardView /> },
  ];

  return (
    <div className="max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Showcase Mode Banner */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-[#0c2417] via-[#08150f] to-[#121c15] border border-[#00f076]/40 flex flex-col md:flex-row items-center justify-between gap-4 shadow-[0_0_35px_rgba(0,240,118,0.2)]">
        <div>
          <div className="flex items-center gap-2.5">
            <Sparkles className="w-5 h-5 text-[#00ff88]" />
            <h1 className="font-serif text-2xl sm:text-3xl font-black text-white tracking-wide">
              DOOMEDIC MASTER DESIGN SHOWCASE
            </h1>
          </div>
          <p className="text-xs sm:text-sm text-[#8ba396] font-mono mt-1">
            Complete high-fidelity design system collage containing all 10 cybernetic screens. Click <span className="text-[#00ff88] font-bold">"Expand Screen"</span> on any card to jump into full interactive mode.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <span className="px-3 py-1.5 rounded-lg bg-[#05110a] border border-[#00ff88]/50 text-xs font-mono text-[#00ff88] font-bold">
            10 FULL SCREENS LIVE
          </span>
        </div>
      </div>

      {/* 3x3 Grid Layout of all 9 desktop screens */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
        {screens.map((sc) => (
          <div 
            key={sc.id}
            className="cyber-card rounded-2xl border-2 border-[#00f076]/25 hover:border-[#00ff88] overflow-hidden flex flex-col transition-all duration-300 hover:shadow-[0_0_35px_rgba(0,240,118,0.25)] group"
          >
            {/* Card Header Bar */}
            <div className="p-3.5 bg-[#08130d] border-b border-[#152e20] flex items-center justify-between">
              <div>
                <span className="text-[9px] font-mono text-[#618271] uppercase tracking-wider block">
                  {sc.category}
                </span>
                <h3 className="font-serif text-sm font-bold text-white group-hover:text-[#00ff88] transition-colors">
                  {sc.title}
                </h3>
              </div>

              <button
                onClick={() => setActiveView(sc.id)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0e2619] border border-[#1d4d32] text-xs font-mono text-[#00ff88] hover:bg-[#00ff88] hover:text-[#040e08] transition-all font-bold cursor-pointer"
              >
                <Eye className="w-3.5 h-3.5" />
                <span>Open Screen</span>
              </button>
            </div>

            {/* Embedded Live Screen Preview */}
            <div className="flex-1 bg-[#050907] overflow-hidden relative max-h-[580px] overflow-y-auto transform scale-[0.98] transition-transform">
              {sc.component}
            </div>
          </div>
        ))}
      </div>

      {/* Screen 10: Mobile App Preview Section */}
      <div className="cyber-card p-6 sm:p-8 rounded-2xl border border-[#d4af37]/40 bg-[#07110c] space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#1a3826]">
          <div>
            <span className="text-[10px] font-mono text-[#d4af37] uppercase tracking-widest font-bold block">
              10. MOBILE COMPANION APP
            </span>
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-white mt-0.5">
              DOOMEDIC iOS & Android App Interface
            </h2>
          </div>

          <span className="text-xs font-mono text-[#8ba396]">
            Responsive Touch UI with Bottom Navigation
          </span>
        </div>

        <div className="flex justify-center">
          <MobileAppView />
        </div>
      </div>

    </div>
  );
};
