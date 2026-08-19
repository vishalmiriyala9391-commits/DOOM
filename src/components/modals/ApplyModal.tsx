import React, { useState } from 'react';
import { usePlatform } from '../../context/PlatformContext';
import { Emblem } from '../common/Emblem';
import { X, CheckCircle2, ShieldCheck, UploadCloud, ArrowRight, Coins } from 'lucide-react';

export const ApplyModal: React.FC = () => {
  const { 
    isApplyModalOpen, 
    setIsApplyModalOpen, 
    applyingProgram, 
    userProfile, 
    setApplicationData,
    setActiveView 
  } = usePlatform();

  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    beneficiaryName: userProfile.name,
    aadhaarNumber: 'XXXX-XXXX-8821',
    annualIncome: userProfile.incomeRange,
    hospitalName: 'City Care Hospital',
    notes: 'Requesting fast-track subsidy approval for diagnostic and medication costs.'
  });

  if (!isApplyModalOpen || !applyingProgram) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep(2);
    setTimeout(() => {
      setApplicationData(prev => ({
        ...prev,
        id: `APP-${Math.floor(1000 + Math.random() * 9000)}`,
        programName: applyingProgram.name,
        submittedOn: 'Today, ' + new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        status: 'Under Review',
        progress: 35,
      }));
      setIsApplyModalOpen(false);
      setStep(1);
      setActiveView('tracking');
    }, 1800);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
      <div className="relative w-full max-w-xl cyber-card p-6 sm:p-8 rounded-2xl border border-[#00f076]/40 shadow-[0_0_50px_rgba(0,240,118,0.25)] space-y-5 animate-in fade-in zoom-in-95 bg-[#08130d]">
        
        {/* Close Button */}
        <button
          onClick={() => setIsApplyModalOpen(false)}
          className="absolute top-4 right-4 p-1.5 rounded-lg border border-[#1b3d2b] text-[#789686] hover:text-white"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3 pb-3 border-b border-[#142e20]">
          <Emblem size="md" />
          <div>
            <h2 className="font-serif text-lg font-bold text-white leading-tight">
              Application for {applyingProgram.name}
            </h2>
            <p className="text-xs text-[#00ff88] font-mono">
              Match Rating: {applyingProgram.matchScore}% — {applyingProgram.coverageAmount}
            </p>
          </div>
        </div>

        {step === 1 ? (
          <form onSubmit={handleSubmit} className="space-y-4 text-xs font-mono">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-[10px] text-[#6a8877] uppercase block">Beneficiary Name</label>
                <input
                  type="text"
                  value={formData.beneficiaryName}
                  onChange={(e) => setFormData({ ...formData, beneficiaryName: e.target.value })}
                  className="w-full bg-[#050c08] border border-[#1b3f2b] focus:border-[#00ff88] rounded-lg p-2.5 text-white mt-1"
                  required
                />
              </div>

              <div>
                <label className="text-[10px] text-[#6a8877] uppercase block">Identity Number (Aadhaar/ID)</label>
                <input
                  type="text"
                  value={formData.aadhaarNumber}
                  onChange={(e) => setFormData({ ...formData, aadhaarNumber: e.target.value })}
                  className="w-full bg-[#050c08] border border-[#1b3f2b] focus:border-[#00ff88] rounded-lg p-2.5 text-white mt-1"
                  required
                />
              </div>
            </div>

            <div>
              <label className="text-[10px] text-[#6a8877] uppercase block">Target Treatment Facility</label>
              <input
                type="text"
                value={formData.hospitalName}
                onChange={(e) => setFormData({ ...formData, hospitalName: e.target.value })}
                className="w-full bg-[#050c08] border border-[#1b3f2b] focus:border-[#00ff88] rounded-lg p-2.5 text-white mt-1"
              />
            </div>

            <div>
              <label className="text-[10px] text-[#6a8877] uppercase block">Application Notes / Medical Context</label>
              <textarea
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                rows={3}
                className="w-full bg-[#050c08] border border-[#1b3f2b] focus:border-[#00ff88] rounded-lg p-2.5 text-white mt-1"
              />
            </div>

            <div className="p-3 rounded-lg bg-[#050e09] border border-[#143121] flex items-center gap-2 text-[#7ca08e]">
              <ShieldCheck className="w-4 h-4 text-[#00ff88] shrink-0" />
              <span className="text-[11px]">Direct integration with National Health Authority DB for verified disbursement.</span>
            </div>

            <div className="pt-2 flex gap-3">
              <button
                type="button"
                onClick={() => setIsApplyModalOpen(false)}
                className="flex-1 py-2.5 rounded-lg border border-[#183625] text-xs font-mono text-[#86a293] hover:text-white"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 btn-emerald-glow py-2.5 text-xs font-mono font-bold tracking-wider uppercase flex items-center justify-center gap-2"
              >
                <span>Submit Scheme Application</span>
                <ArrowRight className="w-4 h-4 text-[#040e08]" />
              </button>
            </div>
          </form>
        ) : (
          <div className="py-8 text-center space-y-4">
            <div className="w-14 h-14 rounded-full bg-[#00ff88]/20 border-2 border-[#00ff88] flex items-center justify-center mx-auto animate-spin">
              <Coins className="w-7 h-7 text-[#00ff88]" />
            </div>
            <h3 className="font-serif text-lg font-bold text-white">Transmitting Application to Tele-Officers...</h3>
            <p className="text-xs font-mono text-[#7ea08f]">Generating cryptographic enrollment certificate and notifying case manager.</p>
          </div>
        )}

      </div>
    </div>
  );
};
