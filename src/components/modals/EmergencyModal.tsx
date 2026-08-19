import React from 'react';
import { usePlatform } from '../../context/PlatformContext';
import { AlertTriangle, Phone, MapPin, X, ShieldAlert, HeartPulse } from 'lucide-react';

export const EmergencyModal: React.FC = () => {
  const { isEmergencyOpen, setIsEmergencyOpen, setActiveView } = usePlatform();

  if (!isEmergencyOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
      <div className="relative w-full max-w-lg cyber-card p-6 sm:p-8 rounded-2xl border-2 border-red-500 shadow-[0_0_50px_rgba(255,71,87,0.4)] bg-[#0c0506] space-y-6 animate-in fade-in zoom-in-95">
        
        {/* Close Button */}
        <button
          onClick={() => setIsEmergencyOpen(false)}
          className="absolute top-4 right-4 p-1.5 rounded-lg border border-red-900/60 text-red-400 hover:bg-red-900/40"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="text-center space-y-2">
          <div className="w-16 h-16 rounded-full bg-red-500/20 border-2 border-red-500 flex items-center justify-center mx-auto animate-pulse">
            <HeartPulse className="w-8 h-8 text-red-400" />
          </div>
          <h2 className="font-serif text-2xl font-black text-white tracking-wide">
            EMERGENCY MEDICAL PROTOCOL
          </h2>
          <p className="text-xs text-red-300 font-mono">
            If you are experiencing severe chest pain, extreme breathlessness, or collapse, dispatch emergency services immediately.
          </p>
        </div>

        {/* Quick Emergency Hotlines */}
        <div className="space-y-3 font-mono text-xs">
          <a
            href="tel:112"
            className="flex items-center justify-between p-3.5 rounded-xl bg-red-900/30 border border-red-500 text-white font-bold hover:bg-red-900/50 transition-colors"
          >
            <div className="flex items-center gap-3">
              <Phone className="w-5 h-5 text-red-400 animate-bounce" />
              <span>National Emergency Number (All-India)</span>
            </div>
            <span className="text-sm text-red-300 font-black">112</span>
          </a>

          <a
            href="tel:108"
            className="flex items-center justify-between p-3.5 rounded-xl bg-red-900/20 border border-red-500/50 text-white font-bold hover:bg-red-900/40 transition-colors"
          >
            <div className="flex items-center gap-3">
              <Phone className="w-5 h-5 text-red-400" />
              <span>State Ambulance Dispatch</span>
            </div>
            <span className="text-sm text-red-300 font-black">108</span>
          </a>

          <a
            href="tel:102"
            className="flex items-center justify-between p-3.5 rounded-xl bg-red-900/20 border border-red-500/50 text-white font-bold hover:bg-red-900/40 transition-colors"
          >
            <div className="flex items-center gap-3">
              <Phone className="w-5 h-5 text-red-400" />
              <span>Maternity & Child Emergency Hotline</span>
            </div>
            <span className="text-sm text-red-300 font-black">102</span>
          </a>
        </div>

        {/* Action Button to Nearest Facility */}
        <div className="pt-2 flex gap-3">
          <button
            onClick={() => {
              setIsEmergencyOpen(false);
              setActiveView('facility');
            }}
            className="flex-1 btn-emerald-glow py-3 text-xs font-mono font-bold tracking-wider uppercase flex items-center justify-center gap-2"
          >
            <MapPin className="w-4 h-4 text-[#040e08]" />
            Find Nearest Emergency Ward
          </button>
        </div>

      </div>
    </div>
  );
};
