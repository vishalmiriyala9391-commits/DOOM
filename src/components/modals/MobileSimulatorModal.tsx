import React from 'react';
import { usePlatform } from '../../context/PlatformContext';
import { MobileAppView } from '../views/MobileAppView';
import { X, Smartphone } from 'lucide-react';

export const MobileSimulatorModal: React.FC = () => {
  const { isMobileSimulatorOpen, setIsMobileSimulatorOpen } = usePlatform();

  if (!isMobileSimulatorOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
      <div className="relative max-w-lg w-full flex flex-col items-center animate-in fade-in zoom-in-95">
        
        {/* Top Control bar */}
        <div className="w-full max-w-[360px] flex items-center justify-between px-2 mb-2">
          <div className="flex items-center gap-1.5 text-xs font-mono text-[#00ff88]">
            <Smartphone className="w-4 h-4 text-[#00ff88]" />
            <span className="font-bold uppercase tracking-wider">DOOMEDIC Mobile iOS</span>
          </div>
          <button
            onClick={() => setIsMobileSimulatorOpen(false)}
            className="p-1.5 rounded-lg bg-[#0c1e14] border border-[#1b3d2b] text-[#789686] hover:text-white"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Embedded Interactive Phone Component */}
        <MobileAppView />

      </div>
    </div>
  );
};
