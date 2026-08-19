import React from 'react';
import { usePlatform } from '../../context/PlatformContext';
import { Emblem } from '../common/Emblem';
import { 
  CheckCircle2, 
  Clock, 
  FileText, 
  AlertCircle, 
  FileCheck, 
  ArrowRight,
  ShieldCheck,
  Download,
  Share2
} from 'lucide-react';

export const ApplicationTrackingView: React.FC = () => {
  const { applicationData } = usePlatform();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      
      {/* Screen Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-[#00f076]/15">
        <div>
          <h1 className="font-serif text-2xl sm:text-3xl font-extrabold tracking-wide text-white">
            APPLICATION TRACKING
          </h1>
          <p className="text-xs sm:text-sm text-[#7e998b] font-mono mt-1">
            Track your application progress & document verification
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button 
            onClick={() => alert('Downloading official Application Status PDF...')}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0c1e14] border border-[#1b3d2b] text-xs font-mono text-[#8ea89b] hover:border-[#00f076] hover:text-white"
          >
            <Download className="w-3.5 h-3.5 text-[#00ff88]" />
            <span>Download Summary</span>
          </button>
        </div>
      </div>

      {/* Main Grid: Application Overview & Step Tracker */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Column: Application Metadata Details */}
        <div className="lg:col-span-4 cyber-card p-6 rounded-xl border border-[#00f076]/30 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-[#173323]">
            <span className="text-[10px] font-mono tracking-widest text-[#719080] uppercase font-bold">
              APPLICATION METADATA
            </span>
            <span className="px-2.5 py-0.5 rounded bg-[#00f076]/20 text-[#00ff88] border border-[#00f076]/40 text-xs font-mono font-bold">
              {applicationData.id}
            </span>
          </div>

          <div className="space-y-3.5 text-xs font-mono">
            <div>
              <span className="text-[10px] text-[#6b8678] uppercase block">Program Name</span>
              <p className="font-bold text-white text-sm mt-0.5">{applicationData.programName}</p>
            </div>

            <div>
              <span className="text-[10px] text-[#6b8678] uppercase block">Submitted On</span>
              <p className="text-white mt-0.5">{applicationData.submittedOn}</p>
            </div>

            <div>
              <span className="text-[10px] text-[#6b8678] uppercase block">Current Status</span>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#0b281b] border border-[#00ff88] text-[#00ff88] font-bold mt-1 shadow-[0_0_10px_rgba(0,240,118,0.2)]">
                <span className="w-2 h-2 rounded-full bg-[#00ff88] animate-pulse" />
                <span>{applicationData.status}</span>
              </div>
            </div>

            <div>
              <span className="text-[10px] text-[#6b8678] uppercase block">Next Action</span>
              <p className="text-[#a4bcaf] mt-0.5">{applicationData.nextAction}</p>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="pt-3 border-t border-[#173323]">
            <div className="flex justify-between text-xs font-mono mb-1.5">
              <span className="text-[#6b8678]">Review Progress</span>
              <span className="text-[#00ff88] font-bold">{applicationData.progress}%</span>
            </div>
            <div className="w-full h-2 rounded-full bg-[#08150f] overflow-hidden border border-[#163322]">
              <div 
                className="h-full bg-gradient-to-r from-[#00f076] to-[#00ff88] shadow-[0_0_8px_#00ff88]" 
                style={{ width: `${applicationData.progress}%` }} 
              />
            </div>
          </div>
        </div>

        {/* Right Column: Full Horizontal Step Timeline & Documents */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* Step Timeline Card */}
          <div className="cyber-card p-6 rounded-xl border border-[#00f076]/25">
            <h3 className="text-xs font-mono font-bold tracking-widest text-[#719080] uppercase mb-6">
              APPLICATION TIMELINE
            </h3>

            {/* Steps Nodes */}
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 relative">
              {applicationData.timeline.map((step, idx) => {
                const isCompleted = step.status === 'completed';
                const isCurrent = step.status === 'current';

                return (
                  <div key={idx} className="flex flex-col items-center text-center space-y-2 relative group">
                    
                    {/* Node Circle */}
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center font-mono font-bold text-xs transition-all z-10 ${
                      isCompleted
                        ? 'bg-[#00ff88] text-[#040e08] shadow-[0_0_15px_rgba(0,240,118,0.5)]'
                        : isCurrent
                        ? 'bg-[#0c2619] border-2 border-[#00ff88] text-[#00ff88] shadow-[0_0_15px_rgba(0,240,118,0.4)] animate-pulse'
                        : 'bg-[#08150f] border border-[#1b3d2b] text-[#527060]'
                    }`}>
                      {isCompleted ? <CheckCircle2 className="w-5 h-5" /> : `0${step.stepNumber}`}
                    </div>

                    {/* Step Title & Date */}
                    <div>
                      <p className={`text-xs font-bold font-mono leading-tight ${
                        isCurrent ? 'text-[#00ff88]' : isCompleted ? 'text-white' : 'text-[#627d70]'
                      }`}>
                        {step.title}
                      </p>
                      <p className="text-[10px] font-mono text-[#5b7868] mt-0.5">
                        {step.date}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Bottom Split: Required Documents & Notes Card */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Required Documents Checklist */}
            <div className="cyber-card p-5 rounded-xl border border-[#00f076]/20">
              <h3 className="text-xs font-mono font-bold tracking-widest text-[#719080] uppercase mb-4">
                REQUIRED DOCUMENTS
              </h3>

              <div className="grid grid-cols-2 gap-2.5">
                {applicationData.documents.map((doc) => (
                  <div 
                    key={doc.id}
                    className="p-3 rounded-lg bg-[#08150f] border border-[#142e20] flex flex-col justify-between space-y-2"
                  >
                    <div className="flex items-center gap-2">
                      <FileText className="w-4 h-4 text-[#00ff88]" />
                      <span className="text-xs font-semibold text-white leading-tight">{doc.title}</span>
                    </div>

                    <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded text-center ${
                      doc.status === 'Verified'
                        ? 'bg-[#00f076]/20 text-[#00ff88] border border-[#00f076]/40'
                        : 'bg-amber-500/20 text-[#f5c542] border border-amber-500/40'
                    }`}>
                      {doc.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Notes & Regal Filigree Card */}
            <div className="cyber-card p-5 rounded-xl border border-[#d4af37]/30 flex flex-col justify-between">
              <div>
                <h3 className="text-xs font-mono font-bold tracking-widest text-[#d4af37] uppercase mb-2">
                  CASE OFFICER NOTES
                </h3>
                <p className="text-xs text-[#cadcd2] leading-relaxed font-mono mt-2">
                  "{applicationData.notes}"
                </p>
              </div>

              <div className="flex items-center justify-between pt-4 mt-4 border-t border-[#1a2f22]">
                <span className="text-[10px] font-mono text-[#6c8678]">
                  Verified by Telangana State Health Mission
                </span>
                <Emblem size="sm" />
              </div>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
};
