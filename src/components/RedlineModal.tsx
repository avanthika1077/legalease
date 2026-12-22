import { useEffect, useRef, useState } from 'react';
import { X, Copy, Check, Mail, Sparkles, ArrowRightLeft } from 'lucide-react';
import type { ClauseItem } from '../types/contract';
import { copyTextToClipboard } from '../utils/exportHelpers';

interface RedlineModalProps {
  clause: ClauseItem | null;
  isAccepted: boolean;
  onClose: () => void;
  onToggleAccept: (clauseId: string) => void;
  onNotify: (message: string, tone?: 'success' | 'info' | 'warning') => void;
}

export function RedlineModal({
  clause,
  isAccepted,
  onClose,
  onToggleAccept,
  onNotify,
}: RedlineModalProps) {
  const [copiedRevision, setCopiedRevision] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!clause) return;
    setCopiedRevision(false);
    setCopiedEmail(false);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [clause, onClose]);

  if (!clause || !clause.redline) return null;

  const { redline } = clause;

  const handleCopyRevision = async () => {
    const ok = await copyTextToClipboard(redline.proposedText);
    if (ok) {
      setCopiedRevision(true);
      onNotify(`Copied proposed revision for §${clause.sectionNumber}.`, 'success');
      window.setTimeout(() => setCopiedRevision(false), 1800);
    }
  };

  const handleCopyEmail = async () => {
    const snippet = `Subject: ${redline.emailSubject}\n\n${redline.emailBody}`;
    const ok = await copyTextToClipboard(snippet);
    if (ok) {
      setCopiedEmail(true);
      onNotify(`Copied email snippet for §${clause.sectionNumber}.`, 'success');
      window.setTimeout(() => setCopiedEmail(false), 1800);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/55 backdrop-blur-[2px] p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="redline-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[90vh] flex flex-col rounded-2xl bg-white border border-slate-200 shadow-2xl animate-fade-in overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 px-6 py-5 border-b border-slate-200 bg-white">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-1">
              <span className="font-mono font-medium text-[#0F172A] tabular-nums">
                Section {clause.sectionNumber}
              </span>
              <span aria-hidden="true">·</span>
              <span>Page {clause.page}</span>
              <span aria-hidden="true">·</span>
              <span
                className={
                  clause.risk === 'high'
                    ? 'font-semibold text-red-600'
                    : 'font-semibold text-amber-700'
                }
              >
                {clause.risk === 'high' ? 'High Risk' : 'Caution'}
              </span>
            </div>
            <h2
              id="redline-modal-title"
              className="text-lg font-semibold text-[#0F172A] tracking-tight"
            >
              Suggested Redline: {clause.title}
            </h2>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close redline modal"
            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-[#0F172A] transition-colors shrink-0"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto cl-scroll px-6 py-5 space-y-5 bg-[#F8FAFC]">
          {/* Impact Banner */}
          <div className="rounded-xl border border-slate-200 bg-white px-4 py-3.5 flex items-start gap-3">
            <ArrowRightLeft className="h-4 w-4 text-[#0F172A] shrink-0 mt-0.5" />
            <div className="text-sm leading-relaxed">
              <span className="font-semibold text-[#0F172A]">Risk impact: </span>
              <span className="text-slate-600">{redline.impactSummary} </span>
              <span className="text-slate-500">{redline.rationale}</span>
            </div>
          </div>

          {/* Side-by-Side Comparison */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-xl border border-red-200/80 bg-white p-4">
              <div className="flex items-center justify-between mb-2.5">
                <span className="text-xs font-semibold text-red-700">Original Wording</span>
                <span className="text-[11px] font-mono text-slate-400">Remove / Narrow</span>
              </div>
              <p className="font-legal text-[12.5px] leading-relaxed text-slate-700">
                &ldquo;{clause.sourceQuote}&rdquo;
              </p>
            </div>

            <div className="rounded-xl border border-emerald-200 bg-white p-4">
              <div className="flex items-center justify-between mb-2.5">
                <span className="text-xs font-semibold text-emerald-700">
                  Counter-Proposal
                </span>
                <button
                  type="button"
                  onClick={handleCopyRevision}
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#0F172A] hover:underline whitespace-nowrap"
                >
                  {copiedRevision ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-600" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy text</span>
                    </>
                  )}
                </button>
              </div>
              <p className="font-legal text-[12.5px] leading-relaxed text-[#0F172A]">
                &ldquo;{redline.proposedText}&rdquo;
              </p>
            </div>
          </div>

          {/* Polite Email Snippet */}
          <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100 bg-slate-50/70">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#0F172A]">
                <Mail className="h-3.5 w-3.5 text-slate-500" />
                <span>Ready-to-Send Email Snippet</span>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-2.5 py-1 text-xs font-medium text-[#0F172A] hover:bg-slate-50 transition-colors whitespace-nowrap"
              >
                {copiedEmail ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-600" />
                    <span>Email copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy email</span>
                  </>
                )}
              </button>
            </div>
            <div className="p-4 text-[13px] leading-relaxed text-slate-700 whitespace-pre-line">
              <div className="text-xs font-medium text-slate-500 mb-2">
                Subject:{' '}
                <span className="text-[#0F172A] font-semibold">{redline.emailSubject}</span>
              </div>
              {redline.emailBody}
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-4 border-t border-slate-200 bg-white">
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-500">
            <Sparkles className="h-3.5 w-3.5 text-slate-400" />
            <span>Drafted for polite commercial negotiation. Review with counsel.</span>
          </span>
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-slate-700 border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors whitespace-nowrap"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => {
                onToggleAccept(clause.id);
                onClose();
              }}
              className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors whitespace-nowrap inline-flex items-center gap-1.5 ${
                isAccepted
                  ? 'bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100'
                  : 'bg-[#0F172A] text-white hover:bg-[#1E293B]'
              }`}
            >
              {isAccepted ? (
                <>
                  <Check className="h-4 w-4" />
                  <span>Saved in Export Bundle</span>
                </>
              ) : (
                <span>Include in Export Bundle</span>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
