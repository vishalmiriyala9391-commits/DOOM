import React from 'react';
import { usePlatform } from '../../context/PlatformContext';
import { Emblem } from '../common/Emblem';
import { ShieldCheck, HeartPulse, Sparkles, Lock, ArrowUp } from 'lucide-react';
import { ActiveView } from '../../types';

export const Footer: React.FC = () => {
  const { setActiveView } = usePlatform();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="w-full bg-[#030604] border-t border-[#00f076]/15 mt-20 pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-[#0f2418]">
          
          {/* Col 1: Brand Info */}
          <div className="md:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <Emblem size="md" />
              <div>
                <span className="font-serif text-xl font-extrabold tracking-wider bg-gradient-to-r from-white via-[#00f076] to-[#d4af37] bg-clip-text text-transparent">
                  DOOMEDIC
                </span>
                <p className="text-[9px] font-mono text-[#547363] tracking-widest uppercase">
                  Intelligence For Life
                </p>
              </div>
            </div>

            <p className="text-xs text-[#7e998b] font-mono leading-relaxed max-w-sm">
              Next-generation cybernetic AI healthcare triage, welfare scheme discovery, and automated document intelligence.
            </p>

            <div className="flex items-center gap-2 text-xs font-mono text-[#00ff88]">
              <ShieldCheck className="w-4 h-4 text-[#00ff88]" />
              <span>NHA & ABDM Compliant Protocol</span>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-mono font-bold tracking-widest text-[#d4af37] uppercase">
              PLATFORM MODULES
            </h4>
            <ul className="space-y-2 text-xs font-mono">
              {[
                { label: 'AI Health Assistant', view: 'assistant' as ActiveView },
                { label: 'Health Risk Assessment', view: 'assessment' as ActiveView },
                { label: 'Financial Matcher', view: 'financial' as ActiveView },
                { label: 'Healthcare Facility Finder', view: 'facility' as ActiveView },
                { label: 'Document OCR Analyzer', view: 'analyzer' as ActiveView },
                { label: 'Application Tracker', view: 'tracking' as ActiveView },
              ].map((item, i) => (
                <li key={i}>
                  <button
                    onClick={() => {
                      setActiveView(item.view);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="text-[#86a293] hover:text-[#00ff88] transition-colors"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Legal & Verification */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-mono font-bold tracking-widest text-[#d4af37] uppercase">
              SECURITY & PROTOCOLS
            </h4>
            <ul className="space-y-2 text-xs font-mono text-[#7e998b]">
              <li className="flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5 text-[#00f076]" />
                <span>AES-256 GCM Patient Encryption</span>
              </li>
              <li className="flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#00f076]" />
                <span>Doctor Doom Neural Diagnostic Model</span>
              </li>
              <li className="flex items-center gap-1.5">
                <HeartPulse className="w-3.5 h-3.5 text-[#00f076]" />
                <span>24/7 Clinical Emergency Gateway</span>
              </li>
            </ul>
          </div>

          {/* Col 4: Top Action */}
          <div className="md:col-span-2 flex flex-col justify-between items-start md:items-end">
            <button
              onClick={() => setActiveView('showcase')}
              className="btn-cyber-outline px-4 py-2 text-xs font-mono font-bold uppercase tracking-wider"
            >
              Showcase Collage
            </button>

            <button
              onClick={scrollToTop}
              className="p-3 rounded-full bg-[#08150f] border border-[#173824] hover:border-[#00ff88] text-[#8ea89b] hover:text-[#00ff88] transition-all mt-4"
              title="Scroll to Top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>

        </div>

        {/* Bottom Copyright & Disclaimer */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] font-mono text-[#547363]">
          <p>© 2026 DOOMEDIC Healthcare Systems Inc. All rights reserved.</p>
          <p>Techno-Royal AI Medical Architecture. Not a replacement for professional clinical advice.</p>
        </div>

      </div>
    </footer>
  );
};
