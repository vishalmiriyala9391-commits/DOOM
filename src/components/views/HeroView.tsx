import React from 'react';
import { usePlatform } from '../../context/PlatformContext';
import { DoctorDoomAvatar } from '../common/DoctorDoomAvatar';
import { 
  Bot, 
  Activity, 
  Coins, 
  FileSearch, 
  Building2, 
  FileCheck, 
  ShieldCheck, 
  CheckCircle2, 
  ArrowRight,
  Sparkles,
  Zap,
  TrendingUp
} from 'lucide-react';
import { ActiveView } from '../../types';

export const HeroView: React.FC = () => {
  const { setActiveView } = usePlatform();

  const featureCards: { 
    title: string; 
    icon: React.ReactNode; 
    view: ActiveView; 
    desc: string;
    badge?: string;
  }[] = [
    {
      title: 'AI Health Assistant',
      icon: <Bot className="w-6 h-6 text-[#00f076]" />,
      view: 'assistant',
      desc: 'Real-time intelligent conversational health guidance.',
      badge: 'Active AI'
    },
    {
      title: 'Health Risk Assessment',
      icon: <Activity className="w-6 h-6 text-[#00f076]" />,
      view: 'assessment',
      desc: 'Interactive 6-step multi-symptom diagnostics evaluator.',
      badge: 'Step 2/6'
    },
    {
      title: 'Financial Assistance Matcher',
      icon: <Coins className="w-6 h-6 text-[#00f076]" />,
      view: 'financial',
      desc: 'AI scan through 128+ healthcare welfare aid schemes.',
      badge: '87% Match'
    },
    {
      title: 'Document Analyzer',
      icon: <FileSearch className="w-6 h-6 text-[#00f076]" />,
      view: 'analyzer',
      desc: 'Automated OCR extraction with 98% field confidence.',
      badge: 'AI OCR'
    },
    {
      title: 'Healthcare Facility Finder',
      icon: <Building2 className="w-6 h-6 text-[#00f076]" />,
      view: 'facility',
      desc: 'Cybernetic radar map of nearby clinics & hospitals.',
      badge: '24/7 Live'
    },
    {
      title: 'Application Tracking',
      icon: <FileCheck className="w-6 h-6 text-[#00f076]" />,
      view: 'tracking',
      desc: 'Real-time telemetry on government & aid approval status.',
      badge: 'APP-2411'
    },
  ];

  return (
    <div className="relative min-h-[calc(100vh-5rem)] flex flex-col justify-between overflow-hidden px-4 sm:px-6 lg:px-8 py-8">
      
      {/* Background Matrix Ambient Glows */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#00f076]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/4 w-[30rem] h-[30rem] bg-[#d4af37]/5 rounded-full blur-3xl pointer-events-none" />

      {/* Main Hero Container */}
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-10 items-center my-auto">
        
        {/* Left Text & CTA Column */}
        <div className="lg:col-span-7 space-y-6 z-10">
          
          {/* Top Pill Status Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0d2217] border border-[#00f076]/30 text-xs font-mono text-[#00ff88]">
            <span className="w-2 h-2 rounded-full bg-[#00ff88] animate-ping" />
            <span className="font-semibold uppercase tracking-wider">DOOMEDIC AI 4.0 PROTOCOL READY</span>
          </div>

          {/* Main Regal Headline */}
          <div className="space-y-1">
            <h2 className="text-xs sm:text-sm uppercase tracking-[0.3em] text-[#00f076] font-mono font-bold">
              AI-POWERED
            </h2>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-[1.08]">
              HEALTHCARE.<br />
              <span className="bg-gradient-to-r from-[#00ff88] via-[#85ffb5] to-[#d4af37] bg-clip-text text-transparent">
                FINANCIAL ASSISTANCE.
              </span>
            </h1>
          </div>

          {/* Subtitle */}
          <p className="text-base sm:text-lg text-[#9cb1a6] max-w-xl font-light leading-relaxed">
            Understand your health. Discover financial assistance. Navigate your future with intelligent cybernetic technology.
          </p>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              onClick={() => setActiveView('assessment')}
              className="btn-emerald-glow px-6 py-3.5 text-xs sm:text-sm font-bold tracking-wider uppercase flex items-center gap-2.5 cursor-pointer"
            >
              <Zap className="w-4 h-4 text-[#040e08]" />
              Start Health Assessment
            </button>

            <button
              onClick={() => setActiveView('financial')}
              className="btn-cyber-outline px-6 py-3.5 text-xs sm:text-sm font-semibold tracking-wider uppercase flex items-center gap-2 cursor-pointer"
            >
              <span>Find Financial Assistance</span>
              <ArrowRight className="w-4 h-4 text-[#00ff88]" />
            </button>
          </div>

          {/* Security Guarantee */}
          <div className="flex items-center gap-6 pt-4 text-xs text-[#6a8476] font-mono">
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#00f076]" />
              <span>HIPAA & Ayushman Bharat Compliant</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#d4af37]" />
              <span>End-to-End Encrypted</span>
            </div>
          </div>
        </div>

        {/* Right Hero Visual & System Status Column */}
        <div className="lg:col-span-5 relative flex items-center justify-center">
          
          {/* Cybernetic Doctor Doom Hero Figure */}
          <DoctorDoomAvatar variant="hero" isAnimated={true} className="w-full max-w-[420px]" />

          {/* Floating SYSTEM STATUS Card (Top Right as in reference image) */}
          <div className="absolute -top-4 right-0 sm:right-4 z-20 cyber-card p-4 w-60 border border-[#00f076]/40 shadow-2xl backdrop-blur-xl animate-float">
            <div className="flex items-center justify-between pb-2 mb-3 border-b border-[#1c3829]">
              <span className="text-[11px] font-mono font-bold tracking-widest text-[#00ff88] uppercase">
                SYSTEM STATUS
              </span>
              <span className="w-2 h-2 rounded-full bg-[#00ff88] animate-pulse" />
            </div>

            <div className="space-y-2.5 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-[#8ca397]">AI INTELLIGENCE</span>
                <span className="font-mono font-bold text-[#00ff88] flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#00ff88]" /> ONLINE
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-[#8ca397]">HEALTH ANALYSIS</span>
                <span className="font-mono font-bold text-[#00ff88]">98%</span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-[#8ca397]">ASSISTANCE MATCHING</span>
                <span className="font-mono font-bold text-[#00ff88]">ACTIVE</span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-[#8ca397]">SYSTEM SECURITY</span>
                <span className="font-mono font-bold text-[#00ff88]">PROTECTED</span>
              </div>
            </div>
          </div>

        </div>

      </div>

      {/* Bottom 6-Feature Ribbon Grid */}
      <div className="max-w-7xl mx-auto w-full pt-10 pb-4">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3.5">
          {featureCards.map((card, idx) => (
            <div
              key={idx}
              onClick={() => setActiveView(card.view)}
              className="cyber-card p-4 rounded-xl cursor-pointer group hover:scale-[1.03] transition-all flex flex-col justify-between min-h-[110px]"
            >
              <div className="flex items-center justify-between">
                <div className="p-2 rounded-lg bg-[#0c2217] border border-[#00f076]/20 group-hover:border-[#00f076]/60 transition-colors">
                  {card.icon}
                </div>
                {card.badge && (
                  <span className="text-[9px] font-mono font-semibold px-1.5 py-0.5 rounded bg-[#081a11] text-[#00ff88] border border-[#00f076]/20">
                    {card.badge}
                  </span>
                )}
              </div>
              <div className="mt-3">
                <h3 className="text-xs font-semibold text-[#e1eee7] group-hover:text-[#00ff88] transition-colors leading-tight">
                  {card.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
