import React, { useState } from 'react';
import { usePlatform } from '../../context/PlatformContext';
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
  Sparkles,
  Volume2,
  CheckCircle2,
  Stethoscope,
  Building,
  Save
} from 'lucide-react';

export const HealthAssistantView: React.FC = () => {
  const { 
    chatMessages, 
    sendChatMessage, 
    isAiTyping, 
    setActiveView, 
    setIsEmergencyOpen 
  } = usePlatform();

  const [inputVal, setInputVal] = useState('');
  const [activeTab, setActiveTab] = useState<'chat' | 'history' | 'assessments' | 'summary' | 'reports' | 'settings'>('chat');
  const [isListening, setIsListening] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputVal.trim()) return;
    sendChatMessage(inputVal);
    setInputVal('');
  };

  const handleActionClick = (action: string) => {
    if (action === 'assessment') {
      setActiveView('assessment');
    } else if (action === 'facility') {
      setActiveView('facility');
    } else if (action === 'emergency') {
      setIsEmergencyOpen(true);
    } else if (action === 'save_summary') {
      alert('Health conversation summary saved to your profile reports.');
    }
  };

  const handleMicToggle = () => {
    setIsListening(!isListening);
    if (!isListening) {
      setTimeout(() => {
        setInputVal('I am experiencing mild chest pressure and fatigue since morning.');
        setIsListening(false);
      }, 2000);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      
      {/* Screen Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-[#00f076]/15">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="font-serif text-2xl sm:text-3xl font-extrabold tracking-wide text-white">
              AI HEALTH ASSISTANT
            </h1>
            <span className="px-2 py-0.5 text-[10px] font-mono font-bold rounded bg-[#00f076]/20 text-[#00ff88] border border-[#00f076]/40">
              v4.2 PRO
            </span>
          </div>
          <p className="text-xs sm:text-sm text-[#7e998b] font-mono mt-1">
            Your Intelligent Health Companion
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs font-mono text-[#6c8678]">
          <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0c1b13] border border-[#00f076]/20 text-[#00ff88]">
            <span className="w-2 h-2 rounded-full bg-[#00ff88] animate-pulse" />
            Active Session #4489
          </span>
          <button className="p-2 rounded-lg bg-[#0c1b13] border border-[#1b3627] hover:border-[#00f076]/40 text-gray-300">
            <Maximize2 className="w-4 h-4" />
          </button>
          <button className="p-2 rounded-lg bg-[#0c1b13] border border-[#1b3627] hover:border-[#00f076]/40 text-gray-300">
            <Settings className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main 3-Column Assistant Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Mini Sidebar Navigation */}
        <div className="lg:col-span-2 flex lg:flex-col gap-2 overflow-x-auto pb-2 lg:pb-0">
          {[
            { id: 'chat', label: 'CHAT', icon: <MessageSquare className="w-4 h-4" /> },
            { id: 'history', label: 'HISTORY', icon: <History className="w-4 h-4" /> },
            { id: 'assessments', label: 'ASSESSMENTS', icon: <Activity className="w-4 h-4" /> },
            { id: 'summary', label: 'SUMMARY', icon: <FileText className="w-4 h-4" /> },
            { id: 'reports', label: 'HEALTH REPORTS', icon: <FileBarChart className="w-4 h-4" /> },
            { id: 'settings', label: 'SETTINGS', icon: <Settings className="w-4 h-4" /> },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-xs font-mono tracking-wider transition-all whitespace-nowrap ${
                activeTab === tab.id
                  ? 'bg-[#00f076]/15 border border-[#00f076] text-[#00ff88] font-bold shadow-[0_0_12px_rgba(0,240,118,0.2)]'
                  : 'bg-[#09150e] border border-[#14281c] text-[#869f92] hover:border-[#00f076]/30 hover:text-white'
              }`}
            >
              <span className={activeTab === tab.id ? 'text-[#00ff88]' : 'text-[#627e70]'}>
                {tab.icon}
              </span>
              <span>{tab.label}</span>
            </button>
          ))}

          {/* Quick Stats Widget in Sidebar */}
          <div className="hidden lg:block mt-6 p-3 rounded-xl bg-[#08150f] border border-[#142d1f]">
            <p className="text-[10px] font-mono text-[#5b7868] uppercase font-bold">Encrypted Telemetry</p>
            <p className="text-xs text-[#00ff88] font-mono mt-1">256-Bit SSL Secured</p>
          </div>
        </div>

        {/* Center Chat Box */}
        <div className="lg:col-span-7 flex flex-col h-[620px] cyber-card rounded-xl overflow-hidden border border-[#00f076]/25">
          
          {/* Chat Messages List */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
            
            {chatMessages.map(msg => (
              <div 
                key={msg.id} 
                className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
              >
                {msg.sender === 'user' ? (
                  /* User Chat Bubble */
                  <div className="max-w-md bg-[#00f076]/15 border border-[#00f076]/40 rounded-2xl rounded-tr-none px-4 py-3 text-sm text-[#e6fbf1] shadow-lg">
                    <p className="leading-relaxed">{msg.text}</p>
                    <span className="block text-right text-[10px] font-mono text-[#00ff88]/70 mt-1">
                      {msg.time}
                    </span>
                  </div>
                ) : (
                  /* AI Chat Response Card */
                  <div className="max-w-xl w-full bg-[#0c1812] border border-[#1b3d2b] rounded-2xl rounded-tl-none p-4 sm:p-5 text-sm text-[#dcebe2] space-y-4 shadow-xl">
                    <div className="flex items-center gap-2 pb-2 border-b border-[#162f22]">
                      <div className="w-5 h-5 rounded-full bg-[#00f076]/20 border border-[#00ff88] flex items-center justify-center">
                        <Sparkles className="w-3 h-3 text-[#00ff88]" />
                      </div>
                      <span className="text-xs font-mono font-bold text-[#00ff88]">DOOMEDIC AI COMPANION</span>
                      <span className="ml-auto text-[10px] font-mono text-[#597867]">{msg.time}</span>
                    </div>

                    <p className="leading-relaxed text-sm text-[#cfdfd6]">{msg.text}</p>

                    {/* Embedded Risk Indicator Subcard */}
                    {msg.riskIndicator && (
                      <div className="p-3.5 rounded-xl bg-[#07110a] border border-[#d4af37]/30 space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-mono uppercase tracking-wider text-[#9baea4]">
                            RISK INDICATOR
                          </span>
                          <span className={`px-2.5 py-0.5 text-xs font-mono font-black rounded ${
                            msg.riskIndicator === 'HIGH' 
                              ? 'bg-red-500/20 text-red-400 border border-red-500/50 animate-pulse'
                              : msg.riskIndicator === 'MODERATE'
                              ? 'bg-amber-500/20 text-[#f5c542] border border-amber-500/40'
                              : 'bg-emerald-500/20 text-[#00ff88] border border-emerald-500/40'
                          }`}>
                            {msg.riskIndicator}
                          </span>
                        </div>

                        {msg.recommendedAction && (
                          <div className="pt-2 border-t border-[#182a1f]">
                            <p className="text-[10px] font-mono text-[#00f076] uppercase font-bold">
                              NEXT RECOMMENDED STEP
                            </p>
                            <p className="text-xs text-[#d1e3d9] mt-0.5">
                              {msg.recommendedAction}
                            </p>
                          </div>
                        )}
                      </div>
                    )}

                    {/* Quick Interactive Actions Row */}
                    {msg.actions && (
                      <div className="flex flex-wrap gap-2 pt-1">
                        {msg.actions.map((act, i) => (
                          <button
                            key={i}
                            onClick={() => handleActionClick(act.action)}
                            className={`px-3 py-1.5 rounded-lg text-xs font-mono font-semibold transition-all ${
                              act.variant === 'danger'
                                ? 'bg-red-500/15 border border-red-500/40 text-red-400 hover:bg-red-500/30'
                                : act.variant === 'primary'
                                ? 'bg-[#00f076]/20 border border-[#00f076] text-[#00ff88] hover:bg-[#00f076]/30 shadow-[0_0_10px_rgba(0,240,118,0.2)]'
                                : 'bg-[#0e2117] border border-[#1f3f2d] text-[#a1b8ac] hover:border-[#00f076]/40 hover:text-white'
                            }`}
                          >
                            {act.label}
                          </button>
                        ))}
                      </div>
                    )}

                  </div>
                )}
              </div>
            ))}

            {isAiTyping && (
              <div className="flex items-center gap-2 p-3 bg-[#0c1812] border border-[#1b3d2b] rounded-xl w-44">
                <span className="w-2 h-2 rounded-full bg-[#00ff88] animate-bounce" />
                <span className="w-2 h-2 rounded-full bg-[#00ff88] animate-bounce [animation-delay:0.2s]" />
                <span className="w-2 h-2 rounded-full bg-[#00ff88] animate-bounce [animation-delay:0.4s]" />
                <span className="text-xs font-mono text-[#7ea08f] ml-1">Analyzing...</span>
              </div>
            )}
          </div>

          {/* Bottom Chat Input Bar */}
          <form onSubmit={handleSubmit} className="p-3 sm:p-4 bg-[#08120c] border-t border-[#152e20] flex items-center gap-2.5">
            <button
              type="button"
              onClick={handleMicToggle}
              className={`p-2.5 rounded-lg border transition-all ${
                isListening 
                  ? 'bg-red-500/20 border-red-500 text-red-400 animate-pulse' 
                  : 'bg-[#0d2217] border-[#1f422e] text-[#86a293] hover:text-[#00ff88] hover:border-[#00f076]'
              }`}
              title="Voice Input"
            >
              <Mic className="w-4 h-4" />
            </button>

            <input
              type="text"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              placeholder="Ask anything about your health, symptoms, or assistance..."
              className="flex-1 bg-[#0c1d14] border border-[#1b3d2b] focus:border-[#00ff88] rounded-lg px-4 py-2.5 text-xs sm:text-sm text-white placeholder-[#506e5e] focus:outline-none focus:ring-1 focus:ring-[#00ff88] transition-all"
            />

            <button
              type="submit"
              className="btn-emerald-glow p-2.5 sm:px-4 sm:py-2.5 rounded-lg flex items-center justify-center cursor-pointer"
            >
              <Send className="w-4 h-4 text-[#040e08]" />
            </button>
          </form>

        </div>

        {/* Right AI Status & Waveform Panel */}
        <div className="lg:col-span-3 space-y-4">
          
          {/* Profile / Avatar Card */}
          <div className="cyber-card p-5 rounded-xl border border-[#00f076]/30 flex flex-col items-center text-center">
            <DoctorDoomAvatar variant="avatar" className="w-28 h-28 mb-3" />
            
            <div className="mt-2">
              <span className="text-[10px] font-mono text-[#638372] uppercase tracking-widest font-bold">
                AI STATUS
              </span>
              <p className="text-lg font-serif font-black text-[#00ff88] tracking-wider flex items-center justify-center gap-2 mt-0.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#00ff88] animate-ping" />
                ONLINE
              </p>
            </div>

            {/* Audio Waveform Equalizer */}
            <div className="flex items-center justify-center gap-1.5 h-8 my-4">
              <div className="w-1.5 bg-[#00ff88] rounded-full bar-1" />
              <div className="w-1.5 bg-[#00ff88] rounded-full bar-2" />
              <div className="w-1.5 bg-[#00ff88] rounded-full bar-3" />
              <div className="w-1.5 bg-[#00ff88] rounded-full bar-4" />
              <div className="w-1.5 bg-[#00ff88] rounded-full bar-5" />
              <div className="w-1.5 bg-[#00ff88] rounded-full bar-6" />
              <div className="w-1.5 bg-[#00ff88] rounded-full bar-2" />
              <div className="w-1.5 bg-[#00ff88] rounded-full bar-4" />
            </div>

            <p className="text-[11px] text-[#718d7e] leading-relaxed font-mono">
              Biometric Neural Link synchronized. 128 verified clinical protocols active.
            </p>
          </div>

          {/* Medical Disclaimer Card */}
          <div className="cyber-card p-4 rounded-xl border border-[#d4af37]/30 bg-[#0c140e]">
            <div className="flex items-start gap-2.5">
              <AlertTriangle className="w-4 h-4 text-[#d4af37] shrink-0 mt-0.5" />
              <p className="text-[11px] text-[#93aba0] leading-relaxed">
                <strong className="text-[#f1d782] block font-semibold mb-0.5">Legal Medical Notice:</strong>
                AI responses are for informational purposes only and not a substitute for professional medical diagnosis or clinical advice.
              </p>
            </div>
          </div>

          {/* Quick Emergency Button */}
          <button
            onClick={() => setIsEmergencyOpen(true)}
            className="w-full py-3 px-4 rounded-xl bg-red-950/40 border border-red-500/50 text-red-400 hover:bg-red-900/60 font-mono text-xs font-bold tracking-wider flex items-center justify-center gap-2 transition-all shadow-[0_0_15px_rgba(255,71,87,0.2)] cursor-pointer"
          >
            <AlertTriangle className="w-4 h-4 text-red-400" />
            EMERGENCY ASSISTANCE (112)
          </button>

        </div>

      </div>

    </div>
  );
};
