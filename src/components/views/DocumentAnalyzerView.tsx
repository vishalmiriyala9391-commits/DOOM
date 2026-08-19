import React, { useState, useRef } from 'react';
import { usePlatform } from '../../context/PlatformContext';
import { 
  UploadCloud, 
  FileCheck, 
  CheckCircle2, 
  Sparkles, 
  ShieldCheck, 
  FileText, 
  Scan, 
  Check, 
  ArrowRight,
  Eye,
  RefreshCw
} from 'lucide-react';

export const DocumentAnalyzerView: React.FC = () => {
  const { 
    extractedDoc, 
    setExtractedDoc, 
    isAnalyzingDoc, 
    analyzeDocument, 
    setActiveView 
  } = usePlatform();

  const [isConfirmed, setIsConfirmed] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      analyzeDocument(e.target.files[0]);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      analyzeDocument(e.dataTransfer.files[0]);
    }
  };

  const handleConfirm = () => {
    setIsConfirmed(true);
    setTimeout(() => {
      alert('Document verified and mapped to Application #APP-2411.');
      setActiveView('tracking');
    }, 1200);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      
      {/* Screen Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-[#00f076]/15">
        <div>
          <h1 className="font-serif text-2xl sm:text-3xl font-extrabold tracking-wide text-white">
            DOCUMENT ANALYZER
          </h1>
          <p className="text-xs sm:text-sm text-[#7e998b] font-mono mt-1">
            AI-powered document processing & OCR extraction
          </p>
        </div>

        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#0d2217] border border-[#00f076]/30 text-xs font-mono text-[#00ff88]">
          <Scan className="w-3.5 h-3.5 text-[#00ff88]" />
          <span>DOOMEDIC OCR v3.4 Active</span>
        </div>
      </div>

      {/* Main 3-Section Grid: Upload Zone / Realistic Preview / Extracted Data Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* Left Column: Upload Dropzone */}
        <div 
          onDragOver={(e) => e.preventDefault()}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          className="lg:col-span-3 cyber-card p-6 rounded-xl border-2 border-dashed border-[#00f076]/40 hover:border-[#00ff88] flex flex-col items-center justify-center text-center cursor-pointer transition-all min-h-[420px] group bg-[#07130c]/80"
        >
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleFileUpload} 
            className="hidden" 
            accept=".pdf,.jpg,.jpeg,.png"
          />

          <div className="p-4 rounded-2xl bg-[#0d2819] border border-[#00ff88]/30 group-hover:scale-110 group-hover:border-[#00ff88] transition-all mb-4">
            <UploadCloud className="w-10 h-10 text-[#00ff88]" />
          </div>

          <h3 className="font-serif text-sm font-bold text-white group-hover:text-[#00ff88] transition-colors">
            Drop document here or click to upload
          </h3>
          
          <p className="text-[11px] text-[#6d8a7c] font-mono mt-2 leading-relaxed">
            Supported: PDF, JPG, PNG<br />Max size: 10MB
          </p>

          <button
            type="button"
            className="mt-6 px-4 py-2 rounded-lg bg-[#0e2619] border border-[#1d4b31] text-xs font-mono text-[#00ff88] group-hover:border-[#00ff88]"
          >
            Browse Files
          </button>
        </div>

        {/* Center Column: Realistic Document Preview with Laser Scan */}
        <div className="lg:col-span-5 cyber-card p-4 sm:p-6 rounded-xl border border-[#00f076]/30 flex flex-col items-center justify-center relative min-h-[420px] bg-[#050a07]">
          
          {/* Laser Scanning Line Animation */}
          <div className="absolute inset-x-6 h-[2px] bg-gradient-to-r from-transparent via-[#00ff88] to-transparent shadow-[0_0_12px_#00ff88] animate-laser-scan z-30 pointer-events-none" />

          {/* Paper Document Preview Container */}
          <div className="relative w-full max-w-[340px] bg-[#f8faf9] text-[#1a231e] rounded-lg p-6 shadow-2xl border border-gray-300 transform transition-transform hover:scale-[1.01]">
            
            {/* Watermark Govt Emblem */}
            <div className="absolute inset-0 flex items-center justify-center opacity-5 pointer-events-none">
              <div className="w-48 h-48 rounded-full border-8 border-[#04331e]" />
            </div>

            {/* Document Header */}
            <div className="text-center pb-3 border-b-2 border-[#1a3d2b] space-y-1">
              <p className="text-[9px] font-bold tracking-widest text-[#0a4d2c] uppercase">
                GOVERNMENT OF TELANGANA
              </p>
              <h2 className="text-sm font-serif font-black tracking-wide text-[#0d2a1b] uppercase">
                INCOME CERTIFICATE
              </h2>
              <p className="text-[8px] text-gray-500 font-mono">
                Certificate No: TS-REV-2024-998124
              </p>
            </div>

            {/* Document Details Table Preview */}
            <div className="my-4 space-y-2 text-[10px] font-sans">
              <div className="flex justify-between py-1 border-b border-gray-200">
                <span className="text-gray-600 font-medium">Applicant Name:</span>
                <span className="font-bold text-[#0e2a1b]">{extractedDoc.name}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-gray-200">
                <span className="text-gray-600 font-medium">Annual Income:</span>
                <span className="font-bold text-[#0a522c]">{extractedDoc.income}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-gray-200">
                <span className="text-gray-600 font-medium">Date of Issue:</span>
                <span className="font-semibold text-gray-800">{extractedDoc.issueDate}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-gray-200">
                <span className="text-gray-600 font-medium">Issuing Authority:</span>
                <span className="font-semibold text-gray-800">{extractedDoc.issuingAuthority}</span>
              </div>
            </div>

            {/* Official Stamp / Seal Emblem */}
            <div className="flex items-end justify-between pt-2">
              <div className="text-[8px] text-gray-500 font-mono">
                Digitally Signed by<br />Tahsildar
              </div>

              {/* Blue Official Stamp */}
              <div className="w-14 h-14 rounded-full border-2 border-dashed border-[#13437c] flex flex-col items-center justify-center p-1 text-center rotate-[-12deg] text-[#13437c]">
                <span className="text-[6px] font-bold uppercase leading-tight">OFFICIAL SEAL</span>
                <span className="text-[8px] font-black">GOVT</span>
                <span className="text-[5px]">VERIFIED</span>
              </div>
            </div>

          </div>

          <div className="mt-4 flex items-center gap-2 text-xs font-mono text-[#00ff88]">
            <Sparkles className="w-3.5 h-3.5 text-[#00ff88]" />
            <span>AI Neural OCR Optical Verification Complete</span>
          </div>

        </div>

        {/* Right Column: EXTRACTED INFORMATION Card */}
        <div className="lg:col-span-4 cyber-card p-6 rounded-xl border border-[#00f076]/30 flex flex-col justify-between">
          
          <div>
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#173323]">
              <h3 className="text-xs font-mono font-bold tracking-widest text-[#719080] uppercase">
                EXTRACTED INFORMATION
              </h3>
              <span className="px-2 py-0.5 rounded bg-[#00f076]/20 text-[#00ff88] text-[10px] font-mono font-bold">
                {extractedDoc.confidence}% Match
              </span>
            </div>

            {/* Extracted Fields */}
            <div className="space-y-3 text-xs font-mono">
              <div className="p-3 rounded-lg bg-[#08150f] border border-[#142e20] flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-[#638272] block">Document Type</span>
                  <span className="text-white font-bold">{extractedDoc.documentType}</span>
                </div>
                <CheckCircle2 className="w-4 h-4 text-[#00ff88]" />
              </div>

              <div className="p-3 rounded-lg bg-[#08150f] border border-[#142e20] flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-[#638272] block">Name</span>
                  <span className="text-white font-bold">{extractedDoc.name}</span>
                </div>
                <CheckCircle2 className="w-4 h-4 text-[#00ff88]" />
              </div>

              <div className="p-3 rounded-lg bg-[#08150f] border border-[#142e20] flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-[#638272] block">Annual Income</span>
                  <span className="text-[#00ff88] font-bold">{extractedDoc.income}</span>
                </div>
                <CheckCircle2 className="w-4 h-4 text-[#00ff88]" />
              </div>

              <div className="p-3 rounded-lg bg-[#08150f] border border-[#142e20] flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-[#638272] block">Date of Issue</span>
                  <span className="text-white font-bold">{extractedDoc.issueDate}</span>
                </div>
                <CheckCircle2 className="w-4 h-4 text-[#00ff88]" />
              </div>

              <div className="p-3 rounded-lg bg-[#08150f] border border-[#142e20] flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-[#638272] block">Issuing Authority</span>
                  <span className="text-white font-bold">{extractedDoc.issuingAuthority}</span>
                </div>
                <CheckCircle2 className="w-4 h-4 text-[#00ff88]" />
              </div>

              <div className="p-3 rounded-lg bg-[#08150f] border border-[#142e20] flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-[#638272] block">Confidence Level</span>
                  <span className="text-[#00ff88] font-bold">High (98%)</span>
                </div>
                <ShieldCheck className="w-4 h-4 text-[#00ff88]" />
              </div>
            </div>
          </div>

          {/* Confirm Button & Notice */}
          <div className="mt-6 pt-4 border-t border-[#142d1f] space-y-2">
            <button
              onClick={handleConfirm}
              className="w-full btn-emerald-glow py-3 text-xs font-mono font-bold tracking-wider uppercase flex items-center justify-center gap-2 cursor-pointer"
            >
              <Check className="w-4 h-4 text-[#040e08]" />
              <span>{isConfirmed ? 'Verified & Linked!' : 'Review & Confirm'}</span>
            </button>
            <p className="text-center text-[10px] font-mono text-[#5b7868]">
              Please review the extracted information and confirm.
            </p>
          </div>

        </div>

      </div>

    </div>
  );
};
