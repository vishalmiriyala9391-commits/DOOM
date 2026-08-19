import React, { useState } from 'react';
import { usePlatform } from '../../context/PlatformContext';
import { Emblem } from '../common/Emblem';
import { DoctorDoomAvatar } from '../common/DoctorDoomAvatar';
import { 
  MessageSquare, 
  History, 
  Activity, 
  FileText, 
  FileBarChart, 
  Settings, 
  Mic, 
  Send, 
  AlertTriangle, 
  Maximize2, 
  Share2, 
  X
} from 'lucide-react';

export const AssistantScreen: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { 
    chatMessages, 
    sendChatMessage, 
    setActiveView, 
    setIsEmergencyOpen 
  } = usePlatform();

  const [inputVal, setInputVal] = useState('');
  const [activeTab, setActiveTab] = useState('chat');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputVal.trim()) return;
    sendChatMessage(inputVal);
    setInputVal('');
  };

  return (
    <div className={`screen-box relative overflow-hidden flex flex-col justify-between p-4 sm:p-5 ${isStandalone ? 'max-w-6xl mx-auto min-h-[85vh]' : 'h-full min-h-[500px]'}`}>
      
      {/* Header */}
      <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#142d1f]">
        <div className="flex items-center gap-2">
          <Emblem size="sm" />
          <div>
            <h2 className="font-serif text-sm sm:text-base font-bold text-white tracking-wide">
              AI HEALTH ASSISTANT
            </h2>
            <p className="text-[8px] sm:text-[9px] text-[#6d8a7b] font-mono">
              Your Intelligent Health Companion
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 text-[#6d8a7b]">
          <button className="p-1 rounded hover:text-[#00ff88] transition-colors"><Share2 className="w-3 h-3" /></button>
          {!isStandalone && (
            <button onClick={() => setActiveView('assistant')} className="p-1 rounded hover:text-[#00ff88] transition-colors">
              <Maximize2 className="w-3.5 h-3.5" />
            </button>
          )}
          <button className="p-1 rounded hover:text-red-400 transition-colors"><X className="w-3 h-3" /></button>
        </div>
      </div>

      {/* 3-Column Grid: Left Menu / Center Chat / Right Status */}
      <div className="grid grid-cols-12 gap-3 flex-1 items-stretch">
        
        {/* Left Vertical Tab Strip */}
        <div className="col-span-2 flex flex-col gap-1.5 pr-1 border-r border-[#12281b]">
          {[
            { id: 'chat', label: 'CHAT', icon: <MessageSquare className="w-3 h-3" /> },
            { id: 'history', label: 'HISTORY', icon: <History className="w-3 h-3" /> },
            { id: 'assessments', label: 'ASSESSMENTS', icon: <Activity className="w-3 h-3" /> },
            { id: 'summary', label: 'SUMMARY', icon: <FileText className="w-3 h-3" /> },
            { id: 'reports', label: 'HEALTH REPORTS', icon: <FileBarChart className="w-3 h-3" /> },
            { id: 'settings', label: 'SETTINGS', icon: <Settings className="w-3 h-3" /> },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-1.5 px-2 py-1.5 rounded text-[8px] font-mono font-semibold transition-all ${
                activeTab === tab.id
                  ? 'bg-[#00f076]/20 text-[#00ff88] border border-[#00f076]/50 shadow-[0_0_10px_rgba(0,240,118,0.2)]'
                  : 'text-[#648071] hover:text-white hover:bg-[#07170f]'
              }`}
            >
              <span>{tab.icon}</span>
              <span className="hidden sm:inline">{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Center Chat Conversation */}
        <div className="col-span-7 flex flex-col justify-between inner-box p-3 border border-[#142d1f]">
          
          <div className="space-y-3 overflow-y-auto max-h-[320px] pr-1">
            
            {/* User message */}
            <div className="flex justify-end">
              <div className="bg-[#0b2417] border border-[#00f076]/40 rounded-xl rounded-tr-none px-3 py-2 text-[10px] sm:text-xs text-white max-w-[85%] shadow-md">
                <p>I have had a fever and headache for two days.</p>
                <span className="block text-right text-[8px] font-mono text-[#00ff88]/70 mt-0.5">10:30 AM ✓✓</span>
              </div>
            </div>

            {/* AI message */}
            <div className="flex justify-start">
              <div className="bg-[#06120b] border border-[#163322] rounded-xl rounded-tl-none p-3 text-[10px] sm:text-xs text-[#cfe0d7] max-w-[95%] space-y-2.5 shadow-xl">
                <p className="leading-relaxed text-[10px] sm:text-[11px]">
                  Based on the information you've provided, I can help you understand possible areas of concern and appropriate next steps. I cannot provide a medical diagnosis.
                </p>

                {/* Sub-card Risk Box */}
                <div className="p-2.5 rounded-lg bg-[#040a06] border border-[#d4af37]/40 space-y-1.5 font-mono text-[9px]">
                  <div className="flex items-center justify-between">
                    <span className="text-[#8ba396]">RISK INDICATOR</span>
                    <span className="px-2 py-0.5 rounded bg-amber-500/20 text-[#f5c542] border border-amber-500/40 font-bold">
                      MODERATE
                    </span>
                  </div>
                  <div>
                    <span className="text-[#00f076] font-bold block text-[8px]">NEXT RECOMMENDED STEP</span>
                    <span className="text-[#a4bcaf]">Consider speaking with a qualified healthcare professional.</span>
                  </div>
                </div>

                <span className="block text-right text-[8px] font-mono text-[#587566]">10:31 AM</span>

                {/* 4 Action Pills */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  <button 
                    onClick={() => setActiveView('assessment')} 
                    className="px-2.5 py-1 rounded bg-[#00f076]/20 border border-[#00f076]/60 text-[#00ff88] text-[8px] font-mono font-bold hover:bg-[#00f076]/30 transition-all shadow-[0_0_8px_rgba(0,240,118,0.2)]"
                  >
                    + Continue Assessment
                  </button>
                  <button 
                    onClick={() => setActiveView('facility')} 
                    className="px-2.5 py-1 rounded bg-[#091a11] border border-[#173824] text-[#93aba0] text-[8px] font-mono hover:text-white transition-all"
                  >
                    + Find Healthcare
                  </button>
                  <button 
                    className="px-2.5 py-1 rounded bg-[#091a11] border border-[#173824] text-[#93aba0] text-[8px] font-mono hover:text-white transition-all"
                  >
                    + Save Summary
                  </button>
                  <button 
                    onClick={() => setIsEmergencyOpen(true)} 
                    className="px-2.5 py-1 rounded bg-red-950/40 border border-red-500/50 text-red-400 text-[8px] font-mono font-bold hover:bg-red-900/60 transition-all flex items-center gap-1"
                  >
                    <AlertTriangle className="w-2.5 h-2.5" /> Emergency Help
                  </button>
                </div>

              </div>
            </div>

          </div>

          {/* Bottom Chat Input */}
          <form onSubmit={handleSubmit} className="flex items-center gap-1.5 pt-2 border-t border-[#12281b] mt-2">
            <input
              type="text"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              placeholder="Ask anything about your health..."
              className="flex-1 bg-[#040a06] border border-[#142e20] focus:border-[#00ff88] rounded-lg px-3 py-1.5 text-[9px] sm:text-[10px] text-white placeholder-[#4e6b5c] focus:outline-none"
            />
            <button type="button" className="p-1.5 rounded bg-[#091a11] border border-[#173824] text-[#789686] hover:text-[#00ff88]">
              <Mic className="w-3.5 h-3.5" />
            </button>
            <button type="submit" className="p-1.5 rounded-full bg-[#00f076] text-[#030a06] hover:bg-[#00ff88] transition-all shadow-[0_0_10px_#00ff88]">
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>

        </div>

        {/* Right Status & Waveform */}
        <div className="col-span-3 flex flex-col justify-between inner-box p-3 text-center border border-[#142d1f]">
          <div>
            <DoctorDoomAvatar variant="avatar" className="w-16 h-16 mx-auto mb-2" />
            <span className="text-[8px] font-mono text-[#618070] uppercase font-bold">AI STATUS</span>
            <p className="text-xs sm:text-sm font-serif font-black text-[#00ff88] mt-0.5">ONLINE</p>

            {/* Waveform Equalizer */}
            <div className="flex items-center justify-center gap-1 h-6 my-2.5">
              <div className="w-1 bg-[#00ff88] rounded-full eq-1" />
              <div className="w-1 bg-[#00ff88] rounded-full eq-2" />
              <div className="w-1 bg-[#00ff88] rounded-full eq-3" />
              <div className="w-1 bg-[#00ff88] rounded-full eq-4" />
              <div className="w-1 bg-[#00ff88] rounded-full eq-5" />
            </div>
          </div>

          <p className="text-[8px] text-[#557364] font-mono leading-tight border-t border-[#12281c] pt-2">
            AI responses are for informational purposes only and not a substitute for professional medical advice.
          </p>
        </div>

      </div>

    </div>
  );
};
