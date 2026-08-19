import React from 'react';
import { usePlatform } from '../../context/PlatformContext';
import { Emblem } from '../common/Emblem';
import { Check, ArrowRight, Lock, Maximize2, AlertCircle, Sparkles, Activity } from 'lucide-react';

export const AssessmentScreen: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { assessmentState, updateAssessmentSymptoms, setActiveView } = usePlatform();

  const steps = [
    { num: '01', label: 'Profile', checked: true },
    { num: '02', label: 'Symptoms', active: true },
    { num: '03', label: 'Duration' },
    { num: '04', label: 'Severity' },
    { num: '05', label: 'Context' },
    { num: '06', label: 'Summary' },
  ];

  const symptomOptions = [
    { name: 'Fever', severity: 2 },
    { name: 'Headache', severity: 1 },
    { name: 'Cough', severity: 1 },
    { name: 'Sore Throat', severity: 1 },
    { name: 'Fatigue', severity: 1 },
    { name: 'Body Ache', severity: 2 },
    { name: 'Nausea', severity: 2 },
    { name: 'Vomiting', severity: 2 },
    { name: 'Shortness of Breath', severity: 3 },
    { name: 'Others', severity: 1 },
  ];

  const toggleSymptom = (sym: string) => {
    const current = [...assessmentState.selectedSymptoms];
    if (current.includes(sym)) {
      updateAssessmentSymptoms(current.filter(s => s !== sym));
    } else {
      updateAssessmentSymptoms([...current, sym]);
    }
  };

  // Dynamic calculation
  const totalSeverity = assessmentState.selectedSymptoms.reduce((acc, s) => {
    const item = symptomOptions.find(o => o.name === s);
    return acc + (item ? item.severity : 1);
  }, 0);

  const riskLabel = totalSeverity > 4 ? 'HIGH' : totalSeverity >= 2 ? 'MODERATE' : 'LOW';
  const riskColor = totalSeverity > 4 ? 'text-red-400 border-red-500/50 bg-red-950/30' : totalSeverity >= 2 ? 'text-amber-400 border-amber-500/50 bg-amber-950/30' : 'text-[#00ff88] border-[#00ff88]/50 bg-[#00ff88]/10';

  return (
    <div className={`screen-box relative overflow-hidden flex flex-col justify-between p-4 sm:p-5 ${isStandalone ? 'max-w-6xl mx-auto min-h-[85vh]' : 'h-full min-h-[460px]'}`}>
      
      {/* HUD Corner Accents */}
      <div className="hud-corner-tl" />
      <div className="hud-corner-tr" />
      <div className="hud-corner-bl" />
      <div className="hud-corner-br" />

      {/* Header */}
      <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#142d1f] relative z-10">
        <div className="flex items-center gap-2">
          <Emblem size="sm" />
          <div>
            <h2 className="font-serif text-sm sm:text-base font-bold text-white tracking-wide flex items-center gap-1.5">
              <span>HEALTH ASSESSMENT</span>
              <span className={`px-1.5 py-0.2 rounded text-[7px] font-mono font-bold border ${riskColor}`}>
                {riskLabel} RISK
              </span>
            </h2>
            <p className="text-[8px] sm:text-[9px] text-[#6d8a7b] font-mono">
              Step 2 of 6 — Diagnostic Symptom Triage
            </p>
          </div>
        </div>

        {!isStandalone && (
          <button onClick={() => setActiveView('assessment')} className="p-1 rounded text-[#6d8a7b] hover:text-[#00ff88]">
            <Maximize2 className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* Grid: Left Steps / Center Question / Right Gauge */}
      <div className="grid grid-cols-12 gap-3 flex-1 items-stretch relative z-10">
        
        {/* Left Steps List */}
        <div className="col-span-3 inner-box p-2.5 flex flex-col justify-between">
          <div className="space-y-2">
            {steps.map((s, idx) => (
              <div key={idx} className="flex items-center gap-2 text-[9px] font-mono">
                <div className={`w-4 h-4 rounded-full flex items-center justify-center text-[8px] font-bold ${
                  s.active 
                    ? 'bg-[#00ff88] text-[#040e08] shadow-[0_0_10px_#00ff88]' 
                    : s.checked 
                    ? 'bg-[#00f076]/30 text-[#00ff88]' 
                    : 'bg-[#102419] text-[#4b6657]'
                }`}>
                  {s.checked ? '✓' : s.num}
                </div>
                <span className={s.active ? 'text-[#00ff88] font-bold' : s.checked ? 'text-white' : 'text-[#506c5e]'}>
                  {s.label}
                </span>
              </div>
            ))}
          </div>

          <div className="pt-2 border-t border-[#12281c] text-[7px] font-mono text-[#557364]">
            <span>Selected: {assessmentState.selectedSymptoms.length} symptoms</span>
          </div>
        </div>

        {/* Center Questions Grid */}
        <div className="col-span-6 inner-box p-3 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-1">
              <h3 className="text-xs sm:text-sm font-serif font-bold text-white leading-tight">
                What symptoms are you experiencing?
              </h3>
            </div>
            <p className="text-[8px] sm:text-[9px] text-[#6e8a7b] font-mono mb-3">
              Select all that apply for AI clinical matching
            </p>

            {/* Symptom Pills */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
              {symptomOptions.map((symObj) => {
                const sym = symObj.name;
                const isSelected = assessmentState.selectedSymptoms.includes(sym);
                return (
                  <button
                    key={sym}
                    onClick={() => toggleSymptom(sym)}
                    className={`px-2.5 py-1.5 rounded-lg border text-[8px] sm:text-[9px] font-mono text-left flex items-center justify-between transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-[#00f076]/25 border-[#00ff88] text-[#00ff88] font-bold shadow-[0_0_10px_rgba(0,240,118,0.35)] translate-y-[-1px]'
                        : 'bg-[#06120b] border-[#12281b] text-[#8ea89b] hover:border-[#00f076]/50 hover:bg-[#08180f]'
                    }`}
                  >
                    <span className="truncate">{sym}</span>
                    {isSelected && <Check className="w-3 h-3 text-[#00ff88]" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Bottom Buttons */}
          <div className="flex items-center justify-between pt-2 border-t border-[#12281b] mt-3">
            <button className="px-3.5 py-1 rounded bg-[#06120b] border border-[#142e20] text-[9px] font-mono text-[#86a293] hover:text-white">
              Back
            </button>
            <button 
              onClick={() => setActiveView('assistant')}
              className="btn-green-solid px-4 py-1.5 text-[9px] font-mono font-bold uppercase flex items-center gap-1.5 cursor-pointer"
            >
              <span>Next Step</span>
              <ArrowRight className="w-3 h-3 text-[#030905]" />
            </button>
          </div>
        </div>

        {/* Right Gauge & Crest */}
        <div className="col-span-3 inner-box p-3 flex flex-col justify-between items-center text-center">
          <div>
            <span className="text-[8px] font-mono font-bold text-[#719080] uppercase block">
              ASSESSMENT PROGRESS
            </span>

            {/* Circular Progress Gauge with Glow */}
            <div className="relative w-24 h-24 mx-auto my-2 flex items-center justify-center">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 70 70">
                <circle cx="35" cy="35" r="28" stroke="rgba(0, 240, 118, 0.15)" strokeWidth="6" fill="transparent" />
                <circle cx="35" cy="35" r="28" stroke="#00ff88" strokeWidth="6" strokeDasharray="175.9" strokeDashoffset="117.8" strokeLinecap="round" fill="transparent" className="drop-shadow-[0_0_8px_#00ff88]" />
              </svg>
              <div className="absolute flex flex-col items-center">
                <span className="text-sm font-mono font-black text-white">33%</span>
                <span className="text-[7px] font-mono text-[#719080] uppercase font-bold">Completed</span>
              </div>
            </div>
          </div>

          <Emblem size="md" className="my-1 drop-shadow-[0_0_10px_rgba(0,240,118,0.6)]" />

          <div className="flex items-center gap-1 text-[7px] text-[#5b7868] font-mono">
            <Lock className="w-2.5 h-2.5 text-[#00f076]" />
            <span>End-to-End HIPAA Encrypted</span>
          </div>
        </div>

      </div>

    </div>
  );
};
