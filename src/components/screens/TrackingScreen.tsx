import React from 'react';
import { usePlatform } from '../../context/PlatformContext';
import { Emblem } from '../common/Emblem';
import { FileText, Maximize2 } from 'lucide-react';

export const TrackingScreen: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { applicationData, setActiveView } = usePlatform();

  return (
    <div className={`screen-box relative overflow-hidden flex flex-col justify-between p-4 sm:p-5 ${isStandalone ? 'max-w-6xl mx-auto min-h-[85vh]' : 'h-full min-h-[440px]'}`}>
      
      {/* Header */}
      <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#142d1f]">
        <div className="flex items-center gap-2">
          <Emblem size="sm" />
          <div>
            <h2 className="font-serif text-sm sm:text-base font-bold text-white tracking-wide">
              APPLICATION TRACKING
            </h2>
            <p className="text-[8px] sm:text-[9px] text-[#6d8a7b] font-mono">
              Track your application progress
            </p>
          </div>
        </div>

        {!isStandalone && (
          <button onClick={() => setActiveView('tracking')} className="p-1 rounded text-[#6d8a7b] hover:text-[#00ff88]">
            <Maximize2 className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* Grid: Left Metadata & Top 5-Step Tracker */}
      <div className="grid grid-cols-12 gap-3 flex-1 items-stretch mb-3">
        
        {/* Left Column: Application ID & Details */}
        <div className="col-span-4 inner-box p-2.5 flex flex-col justify-between text-[8px] font-mono">
          <div className="space-y-2">
            <div>
              <span className="text-[#5b7a69] block">Application ID</span>
              <span className="text-white font-bold text-xs">{applicationData.id}</span>
            </div>
            <div>
              <span className="text-[#5b7a69] block">Program</span>
              <span className="text-white font-semibold">{applicationData.programName}</span>
            </div>
            <div>
              <span className="text-[#5b7a69] block">Submitted On</span>
              <span className="text-white">{applicationData.submittedOn}</span>
            </div>
            <div>
              <span className="text-[#5b7a69] block">Current Status</span>
              <span className="px-2 py-0.5 rounded bg-[#0b2618] text-[#00ff88] border border-[#00ff88] font-bold inline-block mt-0.5">
                {applicationData.status}
              </span>
            </div>
            <div>
              <span className="text-[#5b7a69] block">Next Action</span>
              <span className="text-[#91a89c]">{applicationData.nextAction}</span>
            </div>
          </div>
        </div>

        {/* Right Column: 5-Step Process Nodes */}
        <div className="col-span-8 inner-box p-3 flex flex-col justify-center">
          <div className="grid grid-cols-5 gap-1 text-center font-mono">
            {applicationData.timeline.map((step, idx) => {
              const isCompleted = step.status === 'completed';
              const isCurrent = step.status === 'current';

              return (
                <div key={idx} className="flex flex-col items-center space-y-1">
                  <div className={`w-7 h-7 rounded-full flex items-center justify-center text-[9px] font-bold transition-all ${
                    isCompleted
                      ? 'bg-[#00ff88] text-[#030a06]'
                      : isCurrent
                      ? 'bg-[#092215] border-2 border-[#00ff88] text-[#00ff88] shadow-[0_0_12px_rgba(0,240,118,0.5)] animate-pulse'
                      : 'bg-[#06120b] border border-[#142e20] text-[#557364]'
                  }`}>
                    {isCompleted ? '✓' : `0${step.stepNumber}`}
                  </div>
                  <p className={`text-[7px] sm:text-[8px] font-bold leading-tight ${isCurrent ? 'text-[#00ff88]' : isCompleted ? 'text-white' : 'text-[#506e5e]'}`}>
                    {step.title}
                  </p>
                  <span className="text-[6px] text-[#557364]">{step.date}</span>
                </div>
              );
            })}
          </div>
        </div>

      </div>

      {/* Bottom Row: Required Documents Checklist & Notes */}
      <div className="grid grid-cols-12 gap-3">
        
        {/* Required Documents */}
        <div className="col-span-6 inner-box p-2">
          <span className="text-[8px] font-mono font-bold text-[#719080] uppercase block mb-1.5">REQUIRED DOCUMENTS</span>
          <div className="grid grid-cols-4 gap-1 text-center text-[7px] font-mono">
            {applicationData.documents.map((doc) => (
              <div key={doc.id} className="p-1 rounded bg-[#06120b] border border-[#142e20]">
                <FileText className="w-3 h-3 text-[#00ff88] mx-auto mb-0.5" />
                <span className="truncate block text-white font-medium">{doc.title}</span>
                <span className={doc.status === 'Verified' ? 'text-[#00ff88] font-bold' : 'text-amber-400 font-bold'}>{doc.status}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Notes Card */}
        <div className="col-span-6 inner-box p-2 flex items-center justify-between">
          <div className="text-[8px] font-mono text-[#8ca497] pr-2">
            <span className="text-[#719080] font-bold block mb-0.5">NOTES</span>
            <p>"{applicationData.notes}"</p>
          </div>
          <Emblem size="sm" />
        </div>

      </div>

    </div>
  );
};
