import React, { useState, useEffect } from 'react';
import { Activity, Shield, Cpu, Wifi, Radio, Volume2, VolumeX } from 'lucide-react';
import { sound } from '../../utils/soundEngine';

export const CyberTicker: React.FC = () => {
  const [time, setTime] = useState<string>('');
  const [bpm, setBpm] = useState<number>(74);
  const [soundOn, setSoundOn] = useState<boolean>(false);

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      setTime(now.toISOString().replace('T', ' ').substring(0, 19) + ' UTC');
      setBpm(Math.floor(72 + Math.sin(Date.now() / 1000) * 4));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const toggleSound = () => {
    const next = !soundOn;
    setSoundOn(next);
    sound.soundEnabled = next;
    if (next) sound.playClick();
  };

  return (
    <div className="w-full bg-[#030905]/95 border-b border-[#00f076]/30 px-3 py-1 text-[8px] font-mono text-[#6c8a7b] flex flex-wrap items-center justify-between gap-2 shadow-[0_0_15px_rgba(0,240,118,0.15)] relative z-50 backdrop-blur-md">
      
      {/* Left: Futuristic Systems Online */}
      <div className="flex items-center gap-3">
        <span className="flex items-center gap-1 text-[#00ff88] font-bold">
          <span className="w-1.5 h-1.5 rounded-full bg-[#00ff88] animate-ping" />
          SYS-NODE: LATVERIA-7 ONLINE
        </span>
        <span className="hidden sm:inline text-[#1a3d28]">|</span>
        <span className="hidden sm:flex items-center gap-1 text-[#93aba0]">
          <Activity className="w-2.5 h-2.5 text-[#00ff88]" />
          BIO-PULSE: <strong className="text-white font-mono">{bpm} BPM</strong>
        </span>
        <span className="hidden md:inline text-[#1a3d28]">|</span>
        <span className="hidden md:flex items-center gap-1 text-[#93aba0]">
          <Cpu className="w-2.5 h-2.5 text-[#d4af37]" />
          NEURAL LINK: <strong className="text-[#00ff88]">99.8%</strong>
        </span>
      </div>

      {/* Center: Live Satellite Feed */}
      <div className="hidden lg:flex items-center gap-2 text-[#5e7d6e]">
        <Radio className="w-2.5 h-2.5 text-[#00ff88] animate-pulse" />
        <span className="tracking-wider">HYD-GEO-04 SATELLITE UPLINK ACTIVE (4096-BIT QUANTUM AES)</span>
      </div>

      {/* Right: Sound Toggle & Clock */}
      <div className="flex items-center gap-3">
        <button
          onClick={toggleSound}
          className={`flex items-center gap-1 px-1.5 py-0.5 rounded border text-[7px] font-bold transition-all cursor-pointer ${
            soundOn 
              ? 'bg-[#00f076]/20 border-[#00ff88] text-[#00ff88] shadow-[0_0_8px_#00ff88]' 
              : 'bg-[#06120b] border-[#142e20] text-[#6d8a7b] hover:text-white'
          }`}
          title="Toggle Futuristic Sci-Fi Audio Synthesizer"
        >
          {soundOn ? <Volume2 className="w-2.5 h-2.5" /> : <VolumeX className="w-2.5 h-2.5" />}
          <span>{soundOn ? 'SFX ON' : 'SFX MUTED'}</span>
        </button>

        <span className="text-white font-mono font-semibold tracking-wider">
          {time || '2026-08-19 15:22:00 UTC'}
        </span>
      </div>

    </div>
  );
};
