import { useEffect, useRef, useState, type DragEvent } from 'react';
import {
  Upload,
  FileText,
  Shield,
  CheckCircle2,
  Loader2,
  ArrowRight,
  LogOut,
  Building2,
  Briefcase,
} from 'lucide-react';
import { BrandMark } from './BrandMark';
import { SAMPLE_CONTRACTS } from '../data/contracts';
import type { ContractDocument } from '../types/contract';

interface UploadViewProps {
  userEmail: string | null;
  onSignOut: () => void;
  onAnalysisComplete: (contract: ContractDocument) => void;
}

const PIPELINE_STEPS = [
  {
    id: 'ocr',
    label: 'Running OCR on scanned pages...',
    detail: 'Detected 14 clean text layers and normalized margin annotations',
  },
  {
    id: 'extract',
    label: 'Extracting clauses & obligations...',
    detail: 'Indexed indemnification, liability caps, IP rights, and renewal windows',
  },
  {
    id: 'verify',
    label: 'Verifying citations & confidence scores...',
    detail: 'Cross-referenced every summary against exact source paragraph spans',
  },
  {
    id: 'redact',
    label: 'Redacting sensitive PII...',
    detail: 'Masked banking routing strings, direct phone numbers, and tax IDs',
  },
];

export function UploadView({
  userEmail,
  onSignOut,
  onAnalysisComplete,
}: UploadViewProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [processingContract, setProcessingContract] = useState<ContractDocument | null>(null);
  const [uploadedFileName, setUploadedFileName] = useState<string | null>(null);
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  const startPipeline = (contract: ContractDocument, customFileName?: string) => {
    setUploadedFileName(customFileName ?? contract.fileName);
    setProcessingContract(contract);
    setActiveStepIndex(0);
    setProgress(8);
  };

  useEffect(() => {
    if (!processingContract) return;

    const timers: number[] = [];
    timers.push(
      window.setTimeout(() => {
        setActiveStepIndex(1);
        setProgress(34);
      }, 650)
    );
    timers.push(
      window.setTimeout(() => {
        setActiveStepIndex(2);
        setProgress(63);
      }, 1350)
    );
    timers.push(
      window.setTimeout(() => {
        setActiveStepIndex(3);
        setProgress(88);
      }, 2050)
    );
    timers.push(
      window.setTimeout(() => {
        setActiveStepIndex(4);
        setProgress(100);
      }, 2650)
    );
    timers.push(
      window.setTimeout(() => {
        const finalDoc: ContractDocument =
          uploadedFileName && uploadedFileName !== processingContract.fileName
            ? {
                ...processingContract,
                fileName: uploadedFileName,
                uploadedAt: 'Just now',
              }
            : processingContract;
        onAnalysisComplete(finalDoc);
      }, 3150)
    );

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setProcessingContract(null);
      }
    };
    window.addEventListener('keydown', handleEscape);

    return () => {
      timers.forEach((t) => window.clearTimeout(t));
      window.removeEventListener('keydown', handleEscape);
    };
  }, [processingContract, uploadedFileName, onAnalysisComplete]);

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      startPipeline(SAMPLE_CONTRACTS[0], file.name);
    }
  };

  const handleFileChange = (input: HTMLInputElement) => {
    const file = input.files?.[0];
    if (file) {
      startPipeline(SAMPLE_CONTRACTS[0], file.name);
    }
    input.value = '';
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC]">
      {/* Minimal 3-Zone Top Bar */}
      <header className="w-full border-b border-slate-200 bg-white">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-8">
          <BrandMark variant="dark" />
          <div className="hidden sm:flex items-center gap-2 text-xs text-slate-500 whitespace-nowrap shrink-0">
            <Shield className="h-3.5 w-3.5 text-emerald-600" />
            <span>Zero-retention session active</span>
            {userEmail && (
              <>
                <span aria-hidden="true">·</span>
                <span className="text-slate-700 font-medium truncate max-w-[200px]">
                  {userEmail}
                </span>
              </>
            )}
          </div>
          <button
            type="button"
            onClick={onSignOut}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-[#0F172A] transition-colors whitespace-nowrap shrink-0"
          >
            <LogOut className="h-4 w-4" />
            <span>Sign out</span>
          </button>
        </div>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center px-6 py-12">
        {!processingContract ? (
          <div className="w-full max-w-2xl animate-fade-in">
            <div className="text-center mb-8">
              <h1 className="text-3xl font-semibold tracking-tight text-[#0F172A] [text-wrap:balance]">
                Upload a contract for private analysis
              </h1>
              <p className="mt-2.5 text-[15px] text-slate-600 leading-relaxed max-w-lg mx-auto">
                Drop a PDF, DOCX, or scanned image to map obligations, spot one-sided traps, and draft balanced redlines.
              </p>
            </div>

            {/* Privacy-First Dropzone */}
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  fileInputRef.current?.click();
                }
              }}
              role="button"
              tabIndex={0}
              aria-label="Upload contract file"
              className={`group rounded-2xl border-2 border-dashed bg-white px-8 py-12 text-center cursor-pointer transition-all ${
                isDragging
                  ? 'border-[#0F172A] bg-slate-50 scale-[1.005]'
                  : 'border-slate-300 hover:border-slate-500'
              }`}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept=".pdf,.docx,.doc,.png,.jpg,.jpeg"
                onChange={(e) => handleFileChange(e.target)}
                className="hidden"
              />
              <div className="mx-auto mb-4 h-12 w-12 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center group-hover:bg-[#0F172A] transition-colors">
                <Upload className="h-5 w-5 text-[#0F172A] group-hover:text-white transition-colors" />
              </div>
              <p className="text-base font-semibold text-[#0F172A]">
                Drop your contract here, or{' '}
                <span className="underline underline-offset-4">browse files</span>
              </p>
              <p className="mt-1.5 text-sm text-slate-500">
                Supports PDF, DOCX, and scanned PNG / JPG pages up to 25 MB
              </p>

              {/* Trust Badges */}
              <div className="mt-6 flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 text-xs font-medium text-slate-600">
                <span>AES-256 Encrypted</span>
                <span aria-hidden="true" className="text-slate-300">
                  •
                </span>
                <span>Auto-Delete After Session</span>
                <span aria-hidden="true" className="text-slate-300">
                  •
                </span>
                <span>PII Redaction Ready</span>
              </div>
            </div>

            {/* Sample Contract Quick Loader */}
            <div className="mt-8">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-semibold text-slate-500">
                  Or explore instantly with a pre-loaded sample contract
                </span>
                <button
                  type="button"
                  onClick={() => startPipeline(SAMPLE_CONTRACTS[0])}
                  className="text-xs font-semibold text-[#0F172A] hover:underline whitespace-nowrap"
                >
                  Load Sample Contract →
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {SAMPLE_CONTRACTS.map((sample, index) => {
                  const Icon = index === 0 ? Briefcase : Building2;
                  return (
                    <button
                      key={sample.id}
                      type="button"
                      onClick={() => startPipeline(sample)}
                      className="text-left rounded-xl border border-slate-200 bg-white p-4 hover:border-[#0F172A] transition-all flex flex-col justify-between gap-3 group"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-2.5">
                          <div className="h-8 w-8 rounded-lg bg-slate-100 flex items-center justify-center shrink-0">
                            <Icon className="h-4 w-4 text-[#0F172A]" />
                          </div>
                          <div>
                            <div className="text-sm font-semibold text-[#0F172A]">
                              {sample.shortLabel}
                            </div>
                            <div className="text-xs text-slate-500 tabular-nums">
                              {sample.pageCount} pages · {sample.clauses.length} clauses
                            </div>
                          </div>
                        </div>
                        <ArrowRight className="h-4 w-4 text-slate-400 group-hover:text-[#0F172A] group-hover:translate-x-0.5 transition-all shrink-0 mt-1" />
                      </div>
                      <p className="text-xs text-slate-600 line-clamp-1">
                        {sample.parties.counterparty} · {sample.contractValue}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        ) : (
          /* Live 4-Step Processing Pipeline Screen */
          <div className="w-full max-w-xl animate-fade-in">
            <div className="rounded-2xl border border-slate-200 bg-white p-7 sm:p-8 shadow-sm">
              <div className="flex items-center gap-3.5 pb-6 border-b border-slate-100">
                <div className="h-11 w-11 rounded-xl bg-[#0F172A] flex items-center justify-center shrink-0">
                  <FileText className="h-5 w-5 text-white" />
                </div>
                <div className="min-w-0 flex-1">
                  <h2 className="text-base font-semibold text-[#0F172A] truncate">
                    {uploadedFileName}
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5 tabular-nums">
                    {processingContract.pageCount} pages · Encrypted local pipeline · {progress}% complete
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setProcessingContract(null)}
                  className="text-xs font-medium text-slate-500 hover:text-[#0F172A] whitespace-nowrap shrink-0"
                >
                  Cancel
                </button>
              </div>

              {/* Clean Progress Bar */}
              <div className="mt-6 h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
                <div
                  className="h-full bg-[#0F172A] transition-all duration-500 ease-out"
                  style={{ width: `${progress}%` }}
                />
              </div>

              {/* 4-Step Processing Log */}
              <ol className="mt-6 space-y-4">
                {PIPELINE_STEPS.map((step, idx) => {
                  const isDone = activeStepIndex > idx;
                  const isCurrent = activeStepIndex === idx;
                  return (
                    <li
                      key={step.id}
                      className={`flex items-start gap-3 transition-opacity duration-300 ${
                        idx > activeStepIndex ? 'opacity-40' : 'opacity-100'
                      }`}
                    >
                      <div className="mt-0.5 shrink-0">
                        {isDone ? (
                          <CheckCircle2 className="h-4.5 w-4.5 text-[#10B981]" />
                        ) : isCurrent ? (
                          <Loader2 className="h-4.5 w-4.5 text-[#0F172A] animate-spin" />
                        ) : (
                          <div className="h-4.5 w-4.5 rounded-full border-2 border-slate-300" />
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p
                          className={`font-mono text-[13px] ${
                            isDone
                              ? 'text-[#0F172A] font-medium'
                              : isCurrent
                              ? 'text-[#0F172A] font-semibold'
                              : 'text-slate-500'
                          }`}
                        >
                          {step.label}
                        </p>
                        {(isDone || isCurrent) && (
                          <p className="text-xs text-slate-500 mt-0.5">{step.detail}</p>
                        )}
                      </div>
                      <span className="text-[11px] font-mono text-slate-400 tabular-nums shrink-0 mt-0.5">
                        {isDone ? 'Done' : isCurrent ? 'Active' : 'Queued'}
                      </span>
                    </li>
                  );
                })}
              </ol>

              <div className="mt-7 pt-5 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                <span>Preparing evidence canvas & redline suggestions</span>
                <span className="font-mono tabular-nums text-[#0F172A]">
                  {activeStepIndex === 4 ? 'Opening...' : `${Math.min(activeStepIndex + 1, 4)}/4`}
                </span>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
