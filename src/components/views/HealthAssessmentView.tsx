import React, { useState } from 'react';
import { usePlatform } from '../../context/PlatformContext';
import { Emblem } from '../common/Emblem';
import { 
  Check, 
  ArrowLeft, 
  ArrowRight, 
  Lock, 
  Sparkles, 
  ShieldCheck, 
  Thermometer,
  Headphones,
  Flame,
  AlertCircle,
  FileCheck2,
  Stethoscope
} from 'lucide-react';

export const HealthAssessmentView: React.FC = () => {
  const { 
    assessmentState, 
    setAssessmentState, 
    updateAssessmentSymptoms,
    setActiveView 
  } = usePlatform();

  const [customSymptom, setCustomSymptom] = useState('');
  const [showCustomInput, setShowCustomInput] = useState(false);

  const steps = [
    { num: 1, label: 'Profile' },
    { num: 2, label: 'Symptoms' },
    { num: 3, label: 'Duration' },
    { num: 4, label: 'Severity' },
    { num: 5, label: 'Context' },
    { num: 6, label: 'Summary' },
  ];

  const symptomOptions = [
    'Fever',
    'Headache',
    'Cough',
    'Sore Throat',
    'Fatigue',
    'Body Ache',
    'Nausea',
    'Vomiting',
    'Shortness of Breath',
    'Others',
  ];

  const toggleSymptom = (sym: string) => {
    if (sym === 'Others') {
      setShowCustomInput(!showCustomInput);
      return;
    }
    const current = [...assessmentState.selectedSymptoms];
    if (current.includes(sym)) {
      updateAssessmentSymptoms(current.filter(s => s !== sym));
    } else {
      updateAssessmentSymptoms([...current, sym]);
    }
  };

  const addCustomSymptom = () => {
    if (customSymptom.trim()) {
      updateAssessmentSymptoms([...assessmentState.selectedSymptoms, customSymptom.trim()]);
      setCustomSymptom('');
    }
  };

  const currentStep = assessmentState.step;
  const progressPercent = Math.round((currentStep / 6) * 100);

  const handleNext = () => {
    if (currentStep < 6) {
      setAssessmentState(prev => ({ ...prev, step: prev.step + 1 }));
    } else {
      // Completed, jump to summary or assistant
      setAssessmentState(prev => ({ ...prev, completed: true }));
      setActiveView('assistant');
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setAssessmentState(prev => ({ ...prev, step: prev.step - 1 }));
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      
      {/* Screen Header */}
      <div className="flex items-center justify-between mb-6 pb-4 border-b border-[#00f076]/15">
        <div>
          <h1 className="font-serif text-2xl sm:text-3xl font-extrabold tracking-wide text-white">
            HEALTH ASSESSMENT
          </h1>
          <p className="text-xs sm:text-sm text-[#7e998b] font-mono mt-1">
            Step {currentStep} of 6 — Interactive AI Triage
          </p>
        </div>

        <div className="hidden sm:flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-[#0d2217] border border-[#00f076]/30 text-xs font-mono text-[#00ff88]">
          <ShieldCheck className="w-4 h-4 text-[#00ff88]" />
          <span>Encrypted Clinical Assessment</span>
        </div>
      </div>

      {/* Main Grid: Steps Nav, Question Body, Circular Gauge Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Steps Column */}
        <div className="lg:col-span-3 cyber-card p-5 rounded-xl border border-[#00f076]/20">
          <h3 className="text-xs font-mono font-bold tracking-widest text-[#719080] uppercase mb-4">
            ASSESSMENT PHASES
          </h3>

          <div className="space-y-3">
            {steps.map((s) => {
              const isPassed = s.num < currentStep;
              const isCurrent = s.num === currentStep;

              return (
                <div
                  key={s.num}
                  onClick={() => setAssessmentState(prev => ({ ...prev, step: s.num }))}
                  className={`flex items-center gap-3 p-2.5 rounded-lg cursor-pointer transition-all ${
                    isCurrent
                      ? 'bg-[#00f076]/15 border border-[#00f076] text-[#00ff88] font-bold shadow-[0_0_12px_rgba(0,240,118,0.2)]'
                      : isPassed
                      ? 'bg-[#0a1811] text-[#9bb3a6] hover:text-white'
                      : 'text-[#486355]'
                  }`}
                >
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-mono font-bold ${
                    isCurrent
                      ? 'bg-[#00ff88] text-[#040c07]'
                      : isPassed
                      ? 'bg-[#00f076]/30 text-[#00ff88]'
                      : 'bg-[#10241a] text-[#4f6b5c]'
                  }`}>
                    {isPassed ? <Check className="w-3.5 h-3.5" /> : `0${s.num}`}
                  </div>
                  <span className="text-xs tracking-wide font-mono uppercase">{s.label}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Center Main Step Content */}
        <div className="lg:col-span-6 cyber-card p-6 sm:p-8 rounded-xl border border-[#00f076]/25 min-h-[460px] flex flex-col justify-between">
          
          <div>
            {currentStep === 1 && (
              <div className="space-y-5 animate-in fade-in">
                <div>
                  <h2 className="font-serif text-xl sm:text-2xl font-bold text-white">
                    Patient Profile Information
                  </h2>
                  <p className="text-xs text-[#7e998b] font-mono mt-1">
                    Confirm your biometric profile for tailored accuracy.
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-3 bg-[#08150f] rounded-lg border border-[#173323]">
                    <span className="text-[10px] font-mono text-[#6c8b7b]">AGE</span>
                    <p className="text-sm font-bold text-white mt-0.5">{assessmentState.profile.age} Years</p>
                  </div>
                  <div className="p-3 bg-[#08150f] rounded-lg border border-[#173323]">
                    <span className="text-[10px] font-mono text-[#6c8b7b]">GENDER</span>
                    <p className="text-sm font-bold text-white mt-0.5">{assessmentState.profile.gender}</p>
                  </div>
                </div>
              </div>
            )}

            {currentStep === 2 && (
              <div className="space-y-6 animate-in fade-in">
                <div>
                  <h2 className="font-serif text-xl sm:text-2xl font-bold text-white">
                    What symptoms are you experiencing?
                  </h2>
                  <p className="text-xs text-[#7e998b] font-mono mt-1">
                    Select all that apply to your current condition.
                  </p>
                </div>

                {/* Symptom Selection Grid Chips */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {symptomOptions.map((sym) => {
                    const isSelected = assessmentState.selectedSymptoms.includes(sym);
                    return (
                      <button
                        key={sym}
                        type="button"
                        onClick={() => toggleSymptom(sym)}
                        className={`flex items-center justify-between p-3 rounded-xl border text-xs font-mono tracking-wide transition-all ${
                          isSelected
                            ? 'bg-[#00f076]/20 border-[#00f076] text-[#00ff88] font-bold shadow-[0_0_12px_rgba(0,240,118,0.25)]'
                            : 'bg-[#0b1b12] border-[#183625] text-[#93ab9e] hover:border-[#00f076]/40 hover:text-white'
                        }`}
                      >
                        <span>{sym}</span>
                        {isSelected && <Check className="w-4 h-4 text-[#00ff88]" />}
                      </button>
                    );
                  })}
                </div>

                {showCustomInput && (
                  <div className="flex gap-2 p-2 bg-[#091710] rounded-xl border border-[#00f076]/30">
                    <input
                      type="text"
                      value={customSymptom}
                      onChange={(e) => setCustomSymptom(e.target.value)}
                      placeholder="Type custom symptom..."
                      className="flex-1 bg-transparent px-3 py-1.5 text-xs text-white placeholder-[#507060] focus:outline-none"
                    />
                    <button
                      onClick={addCustomSymptom}
                      className="btn-emerald-glow px-3 py-1 text-xs font-mono font-bold"
                    >
                      Add
                    </button>
                  </div>
                )}
              </div>
            )}

            {currentStep === 3 && (
              <div className="space-y-6 animate-in fade-in">
                <div>
                  <h2 className="font-serif text-xl sm:text-2xl font-bold text-white">
                    How long have you had these symptoms?
                  </h2>
                  <p className="text-xs text-[#7e998b] font-mono mt-1">
                    Duration helps prioritize acute vs chronic conditions.
                  </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {['Less than 24 hours', '2 - 3 days', '1 - 2 weeks', 'More than a month'].map((dur) => (
                    <button
                      key={dur}
                      onClick={() => setAssessmentState(prev => ({ ...prev, duration: dur }))}
                      className={`p-3.5 rounded-xl border text-xs font-mono tracking-wide text-left transition-all ${
                        assessmentState.duration === dur
                          ? 'bg-[#00f076]/20 border-[#00f076] text-[#00ff88] font-bold shadow-[0_0_12px_rgba(0,240,118,0.25)]'
                          : 'bg-[#0b1b12] border-[#183625] text-[#93ab9e] hover:border-[#00f076]/40'
                      }`}
                    >
                      {dur}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {currentStep === 4 && (
              <div className="space-y-6 animate-in fade-in">
                <div>
                  <h2 className="font-serif text-xl sm:text-2xl font-bold text-white">
                    Rate the severity of your discomfort
                  </h2>
                  <p className="text-xs text-[#7e998b] font-mono mt-1">
                    On a clinical scale from 1 (Mild) to 10 (Severe).
                  </p>
                </div>
                
                <div className="space-y-4">
                  <div className="flex justify-between items-center text-sm font-mono">
                    <span className="text-[#8ba396]">Current Rating:</span>
                    <span className="text-xl font-bold text-[#00ff88]">{assessmentState.severity} / 10</span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="10"
                    value={assessmentState.severity}
                    onChange={(e) => setAssessmentState(prev => ({ ...prev, severity: Number(e.target.value) }))}
                    className="w-full accent-[#00ff88] cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] font-mono text-[#547363]">
                    <span>1 (Mild)</span>
                    <span>5 (Moderate)</span>
                    <span>10 (Emergency)</span>
                  </div>
                </div>
              </div>
            )}

            {currentStep === 5 && (
              <div className="space-y-6 animate-in fade-in">
                <div>
                  <h2 className="font-serif text-xl sm:text-2xl font-bold text-white">
                    Environmental & Health Context
                  </h2>
                  <p className="text-xs text-[#7e998b] font-mono mt-1">
                    Any recent travel, medication changes, or specific triggers?
                  </p>
                </div>
                <textarea
                  value={assessmentState.context}
                  onChange={(e) => setAssessmentState(prev => ({ ...prev, context: e.target.value }))}
                  rows={4}
                  className="w-full bg-[#08150f] border border-[#1b3d2b] focus:border-[#00ff88] rounded-xl p-3 text-xs text-white placeholder-[#507060] focus:outline-none"
                  placeholder="Provide additional details..."
                />
              </div>
            )}

            {currentStep === 6 && (
              <div className="space-y-6 animate-in fade-in">
                <div>
                  <h2 className="font-serif text-xl sm:text-2xl font-bold text-white">
                    Assessment Summary & Clinical Recommendation
                  </h2>
                  <p className="text-xs text-[#7e998b] font-mono mt-1">
                    AI synthesis ready for review.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-[#091710] border border-[#00f076]/30 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono text-[#8ca397]">INDICATED RISK:</span>
                    <span className="px-2.5 py-0.5 rounded bg-amber-500/20 text-[#f5c542] border border-amber-500/40 text-xs font-mono font-bold">
                      MODERATE RISK
                    </span>
                  </div>
                  <div className="text-xs text-[#d1e3d9] space-y-1">
                    <p><strong>Selected Symptoms:</strong> {assessmentState.selectedSymptoms.join(', ')}</p>
                    <p><strong>Duration:</strong> {assessmentState.duration}</p>
                    <p><strong>Severity:</strong> {assessmentState.severity} / 10</p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Bottom Step Navigation */}
          <div className="flex items-center justify-between pt-6 mt-6 border-t border-[#152e20]">
            <button
              type="button"
              onClick={handleBack}
              disabled={currentStep === 1}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg border text-xs font-mono transition-all ${
                currentStep === 1
                  ? 'opacity-40 cursor-not-allowed border-[#15261c] text-[#4b6355]'
                  : 'bg-[#0b1b12] border-[#183625] text-[#93ab9e] hover:border-[#00f076]/40 hover:text-white'
              }`}
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </button>

            <button
              type="button"
              onClick={handleNext}
              className="btn-emerald-glow px-6 py-2.5 text-xs font-mono font-bold tracking-wider uppercase flex items-center gap-2"
            >
              <span>{currentStep === 6 ? 'Complete & Save' : 'Next Step'}</span>
              <ArrowRight className="w-4 h-4 text-[#040e08]" />
            </button>
          </div>

        </div>

        {/* Right Assessment Progress & Crest Card */}
        <div className="lg:col-span-3 cyber-card p-6 rounded-xl border border-[#00f076]/30 flex flex-col items-center justify-between min-h-[460px] text-center">
          
          <div className="w-full">
            <h3 className="text-xs font-mono font-bold tracking-widest text-[#719080] uppercase mb-4">
              ASSESSMENT PROGRESS
            </h3>

            {/* Circular Progress Gauge */}
            <div className="relative w-36 h-36 mx-auto flex items-center justify-center my-4">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                {/* Background Ring */}
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  stroke="rgba(0, 240, 118, 0.15)"
                  strokeWidth="8"
                  fill="transparent"
                />
                {/* Glowing Progress Ring */}
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  stroke="#00ff88"
                  strokeWidth="8"
                  strokeDasharray={251.2}
                  strokeDashoffset={251.2 - (251.2 * progressPercent) / 100}
                  strokeLinecap="round"
                  fill="transparent"
                  className="transition-all duration-700 ease-out drop-shadow-[0_0_8px_#00ff88]"
                />
              </svg>

              <div className="absolute flex flex-col items-center justify-center">
                <span className="text-2xl font-mono font-black text-white">
                  {progressPercent}%
                </span>
                <span className="text-[9px] font-mono text-[#7e998b] uppercase tracking-wider">
                  Completed
                </span>
              </div>
            </div>
          </div>

          {/* Regal Crest Emblem Artwork */}
          <div className="my-3">
            <Emblem size="lg" />
          </div>

          {/* Privacy & Encryption Notice */}
          <div className="flex items-center gap-2 text-[11px] text-[#6e8a7c] font-mono">
            <Lock className="w-3.5 h-3.5 text-[#00f076]" />
            <span>Your information is secure and private</span>
          </div>

        </div>

      </div>

    </div>
  );
};
