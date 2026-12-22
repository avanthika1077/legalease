import { useState, type FormEvent } from 'react';
import {
  ShieldCheck,
  FileSearch,
  ScanText,
  ArrowRight,
  Lock,
  AlertCircle,
} from 'lucide-react';
import { BrandMark } from './BrandMark';

interface LoginViewProps {
  onAuthenticate: (email: string) => void;
  onTryDemo: () => void;
}

export function LoginView({ onAuthenticate, onTryDemo }: LoginViewProps) {
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [formError, setFormError] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      setFormError('Please enter a valid work email address.');
      return;
    }
    if (password.length < 4) {
      setFormError('Please enter your password (at least 4 characters for demo sign-in).');
      return;
    }
    setFormError(null);
    onAuthenticate(email.trim());
  };

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-12 bg-white">
      {/* Left Side: Clean Auth Card */}
      <div className="lg:col-span-6 flex flex-col justify-between px-6 py-8 sm:px-12 lg:px-16">
        <div className="flex items-center justify-between">
          <BrandMark variant="dark" />
          <span className="text-xs font-medium text-slate-500">
            SOC 2 Type II Ready
          </span>
        </div>

        <main className="w-full max-w-md mx-auto py-10">
          <div className="mb-8">
            <h1 className="text-3xl font-semibold tracking-tight text-[#0F172A] [text-wrap:balance]">
              {mode === 'login'
                ? 'Review contracts with verifiable certainty'
                : 'Create your ClauseLens workspace'}
            </h1>
            <p className="mt-2.5 text-[15px] text-slate-600 leading-relaxed">
              {mode === 'login'
                ? 'Sign in to inspect clauses, uncover hidden risk, and draft balanced redlines.'
                : 'Start analyzing MSAs, NDAs, and leases with zero-retention security.'}
            </p>
          </div>

          {/* Segmented Auth Mode Toggle */}
          <div
            className="grid grid-cols-2 p-1 rounded-lg bg-slate-100 mb-6"
            role="tablist"
            onKeyDown={(e) => {
              if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
                e.preventDefault();
                setMode((prev) => (prev === 'login' ? 'signup' : 'login'));
                setFormError(null);
              }
            }}
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'login'}
              onClick={() => {
                setMode('login');
                setFormError(null);
              }}
              className={`py-2 text-sm font-medium rounded-md transition-all whitespace-nowrap ${
                mode === 'login'
                  ? 'bg-white text-[#0F172A] shadow-sm'
                  : 'text-slate-600 hover:text-[#0F172A]'
              }`}
            >
              Sign in
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'signup'}
              onClick={() => {
                setMode('signup');
                setFormError(null);
              }}
              className={`py-2 text-sm font-medium rounded-md transition-all whitespace-nowrap ${
                mode === 'signup'
                  ? 'bg-white text-[#0F172A] shadow-sm'
                  : 'text-slate-600 hover:text-[#0F172A]'
              }`}
            >
              Create account
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <div>
              <label
                htmlFor="cl-email"
                className="block text-sm font-medium text-[#0F172A] mb-1.5"
              >
                Work email
              </label>
              <input
                id="cl-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@company.com"
                autoComplete="email"
                className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#0F172A]/10 transition-colors"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label
                  htmlFor="cl-password"
                  className="block text-sm font-medium text-[#0F172A]"
                >
                  Password
                </label>
                {mode === 'login' && (
                  <button
                    type="button"
                    onClick={onTryDemo}
                    className="text-xs font-medium text-slate-500 hover:text-[#0F172A] transition-colors"
                  >
                    Use demo access instead
                  </button>
                )}
              </div>
              <input
                id="cl-password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#0F172A]/10 transition-colors"
              />
            </div>

            {formError && (
              <div
                role="alert"
                className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2.5 text-xs text-red-700"
              >
                <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                <span>{formError}</span>
              </div>
            )}

            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 rounded-lg bg-[#0F172A] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#1E293B] transition-colors whitespace-nowrap"
            >
              <span>{mode === 'login' ? 'Sign in securely' : 'Create free account'}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          <div className="my-5 flex items-center gap-3">
            <div className="h-px flex-1 bg-slate-200" />
            <span className="text-xs text-slate-400">or</span>
            <div className="h-px flex-1 bg-slate-200" />
          </div>

          <div className="space-y-2.5">
            <button
              type="button"
              onClick={() => onAuthenticate('elena.park@northstaradvisory.com')}
              className="w-full flex items-center justify-center gap-2.5 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-[#0F172A] hover:bg-slate-50 transition-colors whitespace-nowrap"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
                <path
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  fill="#4285F4"
                />
                <path
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  fill="#34A853"
                />
                <path
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  fill="#FBBC05"
                />
                <path
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  fill="#EA4335"
                />
              </svg>
              <span>Continue with Google</span>
            </button>

            <button
              type="button"
              onClick={onTryDemo}
              className="w-full flex items-center justify-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50/70 px-4 py-2.5 text-sm font-semibold text-emerald-900 hover:bg-emerald-50 transition-colors whitespace-nowrap"
            >
              <span>Try Live Demo (No Login)</span>
              <ArrowRight className="h-4 w-4 text-emerald-700" />
            </button>
          </div>
        </main>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-4 border-t border-slate-100 text-xs text-slate-500">
          <div className="inline-flex items-center gap-1.5">
            <Lock className="h-3.5 w-3.5 text-slate-400 shrink-0" />
            <span>ClauseLens provides AI-assisted analysis, not formal legal advice.</span>
          </div>
          <span>© 2026 ClauseLens</span>
        </div>
      </div>

      {/* Right Side: Authoritative Dark Navy Trust Panel */}
      <aside className="lg:col-span-6 bg-[#0F172A] bg-navy-grid text-white px-8 py-12 sm:px-14 lg:px-16 flex flex-col justify-between relative overflow-hidden">
        <div
          className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-emerald-500/10 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-lg">
          <p className="text-xs font-medium text-emerald-400 tracking-wide mb-4">
            Built for founders, counsel, and procurement teams
          </p>
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white leading-tight [text-wrap:balance]">
            Every risk finding links directly to the exact line of contract text.
          </h2>
        </div>

        {/* Realistic Preview Artifact inside Trust Panel */}
        <div className="relative z-10 my-10 rounded-xl border border-slate-700/80 bg-slate-900/90 p-5 shadow-2xl max-w-lg">
          <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-slate-800">
            <span className="text-xs font-mono text-slate-400 tabular-nums">
              Section 5.1 · Page 8
            </span>
            <span className="text-xs font-medium text-red-400">
              High Risk · 97% Direct Quote
            </span>
          </div>
          <p className="font-legal text-[13px] leading-relaxed text-slate-200 italic">
            &ldquo;Company’s total cumulative liability shall not exceed{' '}
            <mark className="bg-red-500/25 text-red-200 px-1 rounded not-italic">
              five thousand dollars ($5,000)
            </mark>
            . Nothing shall limit Consultant’s liability for indemnification or confidentiality.&rdquo;
          </p>
          <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between text-xs">
            <span className="text-slate-400">Asymmetry ratio</span>
            <span className="font-mono font-medium text-amber-300 tabular-nums">
              36.8× counterparty favored
            </span>
          </div>
        </div>

        {/* Three Trust Value Propositions */}
        <div className="relative z-10 space-y-5 max-w-lg">
          <div className="flex items-start gap-3.5">
            <div className="h-9 w-9 rounded-lg bg-slate-800/90 border border-slate-700/80 flex items-center justify-center shrink-0">
              <ShieldCheck className="h-4 w-4 text-emerald-400" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-white">Zero-Retention Encryption</h3>
              <p className="text-sm text-slate-400 leading-relaxed mt-0.5">
                AES-256 encrypted in transit and cleared from session memory the moment you delete.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="h-9 w-9 rounded-lg bg-slate-800/90 border border-slate-700/80 flex items-center justify-center shrink-0">
              <FileSearch className="h-4 w-4 text-emerald-400" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-white">100% Citation-Backed AI</h3>
              <p className="text-sm text-slate-400 leading-relaxed mt-0.5">
                Every risk summary carries a Direct Quote, Inferred, or Ambiguous verification shield.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="h-9 w-9 rounded-lg bg-slate-800/90 border border-slate-700/80 flex items-center justify-center shrink-0">
              <ScanText className="h-4 w-4 text-emerald-400" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-white">OCR Support for Scanned PDFs</h3>
              <p className="text-sm text-slate-400 leading-relaxed mt-0.5">
                Reads multi-page scans, photographed signatures, DOCX drafts, and redlined packets.
              </p>
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}
