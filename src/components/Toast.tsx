import { CheckCircle2, Info, AlertTriangle, X } from 'lucide-react';

export interface ToastMessage {
  id: number;
  message: string;
  tone: 'success' | 'info' | 'warning';
}

interface ToastProps {
  toast: ToastMessage | null;
  onDismiss: () => void;
}

export function Toast({ toast, onDismiss }: ToastProps) {
  if (!toast) return null;

  const Icon =
    toast.tone === 'success'
      ? CheckCircle2
      : toast.tone === 'warning'
      ? AlertTriangle
      : Info;

  const accentClass =
    toast.tone === 'success'
      ? 'text-[#10B981]'
      : toast.tone === 'warning'
      ? 'text-[#F59E0B]'
      : 'text-slate-300';

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-5 right-5 z-50 animate-toast no-print"
    >
      <div className="flex items-center gap-3 rounded-lg bg-[#0F172A] px-4 py-3 text-sm text-white shadow-lg border border-slate-700/80 max-w-sm">
        <Icon className={`h-4 w-4 shrink-0 ${accentClass}`} />
        <span className="leading-snug">{toast.message}</span>
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss notification"
          className="ml-1 text-slate-400 hover:text-white transition-colors p-0.5 rounded focus-visible:ring-2 focus-visible:ring-white/40"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
