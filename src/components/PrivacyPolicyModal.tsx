import { useEffect, useRef } from 'react';
import { X, ShieldCheck } from 'lucide-react';

interface PrivacyPolicyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function PrivacyPolicyModal({ isOpen, onClose }: PrivacyPolicyModalProps) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    closeRef.current?.focus();
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-[2px] p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="privacy-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-xl bg-white border border-slate-200 shadow-xl animate-fade-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="h-5 w-5 text-[#0F172A]" />
            <h2 id="privacy-modal-title" className="text-base font-semibold text-[#0F172A]">
              Zero-Retention Privacy & Disclaimer
            </h2>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="rounded-md p-1.5 text-slate-500 hover:bg-slate-100 hover:text-[#0F172A] transition-colors"
            aria-label="Close modal"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="px-6 py-5 space-y-4 text-sm text-slate-600 leading-relaxed">
          <p>
            <strong className="font-semibold text-[#0F172A]">Session-only handling:</strong>{' '}
            Documents reviewed inside this interactive demo remain strictly inside your browser
            session. Clicking &ldquo;Permanently Delete Document from Session&rdquo; clears all
            loaded text, drafted redlines, and review checkpoints immediately.
          </p>
          <p>
            <strong className="font-semibold text-[#0F172A]">No model training:</strong>{' '}
            Under ClauseLens’s zero-retention architecture, contract text is never used to train
            third-party models or retained beyond active review.
          </p>
          <p>
            <strong className="font-semibold text-[#0F172A]">Legal advice disclaimer:</strong>{' '}
            ClauseLens provides AI-assisted analysis, plain-language summaries, and negotiation
            drafts for informational purposes only. It is not a law firm and does not provide
            formal legal advice or create an attorney-client relationship.
          </p>
        </div>
        <div className="flex justify-end px-6 py-4 border-t border-slate-200 bg-slate-50/70 rounded-b-xl">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-white bg-[#0F172A] rounded-lg hover:bg-[#1E293B] transition-colors whitespace-nowrap"
          >
            Understood
          </button>
        </div>
      </div>
    </div>
  );
}
