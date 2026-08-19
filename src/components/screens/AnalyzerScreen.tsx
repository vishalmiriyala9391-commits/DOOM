import React, { useState } from 'react';
import { usePlatform } from '../../context/PlatformContext';
import { Emblem } from '../common/Emblem';
import { UploadCloud, CheckCircle2, Maximize2, Sparkles, Scan, FileCheck } from 'lucide-react';
import { sound } from '../../utils/soundEngine';

export const AnalyzerScreen: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { extractedDoc, analyzeDocument, setActiveView } = usePlatform();
  const [isScanningActive, setIsScanningActive] = useState<boolean>(false);

  const triggerScan = () => {
    setIsScanningActive(true);
    sound.playScan();
    analyzeDocument();
    setTimeout(() => setIsScanningActive(false), 2000);
  };

  return (
    <div className={`screen-box relative overflow-hidden flex flex-col justify-between p-4 sm:p-5 ${isStandalone ? 'max-w-6xl mx-auto min-h-[85vh]' : 'h-full min-h-[440px]'}`}>
      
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
            <h2 className="font-serif text-sm sm:text-base font-bold text-white tracking-wide">
              DOCUMENT ANALYZER
            </h2>
            <p className="text-[8px] sm:text-[9px] text-[#6d8a7b] font-mono">
              AI-Powered Neural Optical Character Recognition (OCR)
            </p>
          </div>
        </div>

        {!isStandalone && (
          <button onClick={() => setActiveView('analyzer')} className="p-1 rounded text-[#6d8a7b] hover:text-[#00ff88]">
            <Maximize2 className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* 3-Column Grid: Upload Dropzone / Document Preview / Extracted Data */}
      <div className="grid grid-cols-12 gap-3 flex-1 items-stretch mb-2 relative z-10">
        
        {/* Left Column: Dropzone */}
        <div 
          onClick={triggerScan} 
          className="col-span-3 inner-box p-3 border-dashed border-[#00f076]/40 hover:border-[#00ff88] hover:bg-[#092215] flex flex-col items-center justify-center text-center cursor-pointer transition-all group"
        >
          <div className="relative">
            <UploadCloud className="w-8 h-8 text-[#00ff88] mb-2 group-hover:scale-110 transition-transform" />
            <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-[#00ff88] animate-ping" />
          </div>
          <h4 className="text-[8px] sm:text-[9px] font-bold text-white leading-tight">Drop document here or click to upload</h4>
          <p className="text-[6px] sm:text-[7px] text-[#6b8877] font-mono mt-1">Supported: PDF, JPG, PNG<br />Max size: 10MB</p>
          <span className="mt-2 px-2 py-0.5 rounded bg-[#00f076]/20 border border-[#00ff88]/40 text-[6px] font-mono text-[#00ff88] font-bold">
            CLICK TO SCAN
          </span>
        </div>

        {/* Center Column: Realistic Document Sheet with Laser Scanner */}
        <div className="col-span-5 inner-box p-2.5 flex flex-col items-center justify-center relative bg-[#040806] overflow-hidden">
          
          {/* Dual Laser Scanning Beam */}
          <div className="absolute inset-x-2 h-[2px] bg-gradient-to-r from-transparent via-[#00ff88] to-transparent shadow-[0_0_15px_#00ff88] laser-scanner pointer-events-none z-20" />
          <div className="absolute inset-x-6 h-[1px] bg-gradient-to-r from-transparent via-[#d4af37] to-transparent shadow-[0_0_8px_#d4af37] laser-scanner pointer-events-none z-20 delay-150" />

          {/* Pure Vector Crisp White Paper Sheet */}
          <div className="w-36 sm:w-42 bg-[#f8faf9] text-[#12241b] rounded-md p-3 shadow-[0_10px_30px_rgba(0,0,0,0.9)] border border-gray-300 font-sans text-[6px] sm:text-[7px] space-y-1 relative">
            <div className="text-center pb-1 border-b border-gray-300">
              <span className="font-bold text-[7px] sm:text-[8px] block uppercase text-[#0d3b23] tracking-wide">INCOME CERTIFICATE</span>
              <span className="text-gray-500 text-[5px] sm:text-[6px]">Govt. of Telangana</span>
            </div>

            <div className="my-1 space-y-0.5 leading-tight">
              <p><strong>Name:</strong> {extractedDoc.name}</p>
              <p><strong>Annual Income:</strong> {extractedDoc.income}</p>
              <p><strong>Date of Issue:</strong> {extractedDoc.issueDate}</p>
              <p><strong>Authority:</strong> {extractedDoc.issuingAuthority}</p>
            </div>

            <div className="flex items-end justify-between pt-1 border-t border-gray-200">
              <span className="text-[5px] text-gray-500">Sign: Tahsildar</span>
              <div className="w-8 h-8 rounded-full border-2 border-dashed border-blue-700 text-blue-700 flex flex-col items-center justify-center text-[4px] font-bold text-center rotate-[-12deg]">
                <span>GOVT</span>
                <span>SEAL</span>
              </div>
            </div>
          </div>

          <div className="absolute bottom-1 px-2 py-0.2 rounded bg-[#030905]/90 border border-[#00f076]/40 text-[6px] font-mono text-[#00ff88]">
            ● NEURAL OCR ACTIVE: 98% MATCH
          </div>
        </div>

        {/* Right Column: Extracted Information */}
        <div className="col-span-4 inner-box p-2.5 flex flex-col justify-between text-[8px] font-mono">
          <div>
            <span className="text-[8px] font-bold text-[#719080] uppercase block mb-1.5">EXTRACTED INFORMATION</span>
            <div className="space-y-1.5 text-[#91a89c]">
              <div className="flex items-center justify-between">
                <div><span className="text-[#557364] block">Document Type</span><span className="text-white font-semibold">{extractedDoc.documentType}</span></div>
                <CheckCircle2 className="w-3 h-3 text-[#00ff88]" />
              </div>

              <div className="flex items-center justify-between">
                <div><span className="text-[#557364] block">Name</span><span className="text-white font-semibold">{extractedDoc.name}</span></div>
                <CheckCircle2 className="w-3 h-3 text-[#00ff88]" />
              </div>

              <div className="flex items-center justify-between">
                <div><span className="text-[#557364] block">Income</span><span className="text-[#00ff88] font-bold">{extractedDoc.income}</span></div>
                <CheckCircle2 className="w-3 h-3 text-[#00ff88]" />
              </div>

              <div className="flex items-center justify-between">
                <div><span className="text-[#557364] block">Date of Issue</span><span className="text-white">{extractedDoc.issueDate}</span></div>
                <CheckCircle2 className="w-3 h-3 text-[#00ff88]" />
              </div>

              <div className="flex items-center justify-between">
                <div><span className="text-[#557364] block">Issuing Authority</span><span className="text-white">{extractedDoc.issuingAuthority}</span></div>
                <CheckCircle2 className="w-3 h-3 text-[#00ff88]" />
              </div>

              <div className="flex items-center justify-between pt-0.5">
                <div><span className="text-[#557364] block">Confidence</span><span className="text-[#00ff88] font-bold">High (98%)</span></div>
                <span className="px-1 py-0.2 rounded bg-[#00f076]/20 text-[6px] text-[#00ff88] font-bold">VERIFIED</span>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Bottom Confirm Button */}
      <div className="text-center pt-2 border-t border-[#12281c] relative z-10">
        <button 
          onClick={() => {
            sound.playClick();
            alert('Document verified & auto-mapped to Application #APP-2411.');
            setActiveView('tracking');
          }}
          className="btn-green-solid px-6 py-1.5 text-[9px] font-mono font-bold uppercase cursor-pointer"
        >
          Review & Confirm
        </button>
        <p className="text-[7px] font-mono text-[#5b7868] mt-1">Please review the extracted information and confirm.</p>
      </div>

    </div>
  );
};
