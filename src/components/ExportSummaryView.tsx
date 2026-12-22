import { useEffect, useMemo, useState } from 'react';
import {
  FileDown,
  CalendarPlus,
  Copy,
  Check,
  Trash2,
  ArrowLeft,
  Upload,
  ShieldCheck,
  Printer,
  AlertTriangle,
} from 'lucide-react';
import { BrandMark } from './BrandMark';
import type { ContractDocument } from '../types/contract';
import {
  buildAllRedlinesEmail,
  copyTextToClipboard,
  downloadCitationReportHtml,
  downloadIcsForObligations,
} from '../utils/exportHelpers';

interface ExportSummaryViewProps {
  contract: ContractDocument;
  acceptedRedlineIds: string[];
  onReturnToWorkspace: () => void;
  onAnalyzeAnother: () => void;
  onPermanentDelete: () => void;
  onOpenPrivacy: () => void;
  onNotify: (message: string, tone?: 'success' | 'info' | 'warning') => void;
}

function computeReadinessGrade(
  baseGrade: string,
  highTotal: number,
  highRedlined: number,
  totalRedlined: number
): string {
  if (highRedlined >= highTotal && totalRedlined >= 3) return 'A-';
  if (highRedlined >= Math.max(1, highTotal - 1) && totalRedlined >= 2) return 'B+';
  if (totalRedlined >= 2) return 'B';
  if (totalRedlined === 1) return 'B-';
  return baseGrade;
}

export function ExportSummaryView({
  contract,
  acceptedRedlineIds,
  onReturnToWorkspace,
  onAnalyzeAnother,
  onPermanentDelete,
  onOpenPrivacy,
  onNotify,
}: ExportSummaryViewProps) {
  const [copiedBundle, setCopiedBundle] = useState(false);
  const [confirmingDelete, setConfirmingDelete] = useState(false);

  useEffect(() => {
    if (!confirmingDelete) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setConfirmingDelete(false);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [confirmingDelete]);

  const metrics = useMemo(() => {
    const highCount = contract.clauses.filter((c) => c.risk === 'high').length;
    const cautionCount = contract.clauses.filter((c) => c.risk === 'caution').length;
    const flaggedTotal = highCount + cautionCount;
    const highRedlined = contract.clauses.filter(
      (c) => c.risk === 'high' && acceptedRedlineIds.includes(c.id)
    ).length;
    const allSuggested = contract.clauses.filter((c) => Boolean(c.redline)).length;
    const grade = computeReadinessGrade(
      contract.baseGrade,
      highCount,
      highRedlined,
      acceptedRedlineIds.length
    );

    return {
      highCount,
      cautionCount,
      flaggedTotal,
      highRedlined,
      allSuggested,
      grade,
    };
  }, [contract, acceptedRedlineIds]);

  const includedRedlineClauses = useMemo(() => {
    const accepted = contract.clauses.filter(
      (c) => c.redline && acceptedRedlineIds.includes(c.id)
    );
    return accepted.length > 0
      ? accepted
      : contract.clauses.filter((c) => Boolean(c.redline));
  }, [contract.clauses, acceptedRedlineIds]);

  const handleDownloadReport = () => {
    downloadCitationReportHtml(contract, metrics.grade, acceptedRedlineIds);
    onNotify('Downloaded citation-backed executive report.', 'success');
  };

  const handleExportCalendar = () => {
    downloadIcsForObligations(
      contract.title,
      contract.obligations,
      `ClauseLens_Obligations_${contract.id}.ics`
    );
    onNotify(
      `Exported ${contract.obligations.length} deadlines to calendar (.ics).`,
      'success'
    );
  };

  const handleCopyAllRedlines = async () => {
    const emailText = buildAllRedlinesEmail(contract, acceptedRedlineIds);
    const ok = await copyTextToClipboard(emailText);
    if (ok) {
      setCopiedBundle(true);
      onNotify('Copied email-ready redlines bundle to clipboard.', 'success');
      window.setTimeout(() => setCopiedBundle(false), 2000);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC]">
      {/* Header */}
      <header className="w-full bg-white border-b border-slate-200 no-print">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between gap-6">
          <BrandMark variant="dark" />
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onReturnToWorkspace}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-medium text-[#0F172A] border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors whitespace-nowrap"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Return to Workspace</span>
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-5xl w-full mx-auto px-6 py-10 space-y-8 animate-fade-in">
        {/* Executive Readiness Summary */}
        <section className="rounded-2xl bg-[#0F172A] text-white p-7 sm:p-10 relative overflow-hidden">
          <div
            className="pointer-events-none absolute -top-20 -right-20 h-64 w-64 rounded-full bg-emerald-500/10 blur-3xl"
            aria-hidden="true"
          />
          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-8">
            <div className="space-y-2.5 max-w-xl">
              <div className="inline-flex items-center gap-2 text-xs font-medium text-emerald-400">
                <ShieldCheck className="h-4 w-4" />
                <span>Executive Readiness Summary</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight [text-wrap:balance]">
                {contract.title}
              </h1>
              <p className="text-sm text-slate-300 leading-relaxed">
                {contract.fileName} · {contract.pageCount} pages reviewed ·{' '}
                {acceptedRedlineIds.length > 0
                  ? `${acceptedRedlineIds.length} accepted redline${
                      acceptedRedlineIds.length === 1 ? '' : 's'
                    } ready for counterparty negotiation.`
                  : `${metrics.allSuggested} suggested redlines available in your export bundle.`}
              </p>
            </div>

            {/* Grade Display */}
            <div className="flex items-center gap-6 shrink-0 border-t md:border-t-0 md:border-l border-slate-700/80 pt-5 md:pt-0 md:pl-8">
              <div>
                <span className="block text-xs text-slate-400 mb-1">
                  Contract Risk Grade
                </span>
                <span className="text-5xl font-semibold tracking-tight text-white tabular-nums">
                  {metrics.grade}
                </span>
              </div>
            </div>
          </div>

          <div className="relative z-10 mt-8 pt-6 border-t border-slate-700/70 grid grid-cols-2 sm:grid-cols-4 gap-5 tabular-nums">
            <div>
              <div className="text-2xl font-semibold text-white">
                {metrics.flaggedTotal}
              </div>
              <div className="text-xs text-slate-400 mt-0.5">Flagged Clauses</div>
            </div>
            <div>
              <div className="text-2xl font-semibold text-red-400">
                {metrics.highCount}
              </div>
              <div className="text-xs text-slate-400 mt-0.5">High-Risk Findings</div>
            </div>
            <div>
              <div className="text-2xl font-semibold text-emerald-400">
                {acceptedRedlineIds.length > 0
                  ? acceptedRedlineIds.length
                  : metrics.allSuggested}
              </div>
              <div className="text-xs text-slate-400 mt-0.5">
                {acceptedRedlineIds.length > 0 ? 'Redlines Saved' : 'Redlines Drafted'}
              </div>
            </div>
            <div>
              <div className="text-2xl font-semibold text-white">
                {contract.obligations.length}
              </div>
              <div className="text-xs text-slate-400 mt-0.5">Tracked Deadlines</div>
            </div>
          </div>
        </section>

        {/* Actionable Export Cards */}
        <section className="space-y-4">
          <h2 className="text-base font-semibold text-[#0F172A]">
            Export & Share Deliverables
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="rounded-xl border border-slate-200 bg-white p-6 flex flex-col justify-between gap-5">
              <div>
                <div className="h-10 w-10 rounded-lg bg-slate-100 flex items-center justify-center mb-4">
                  <FileDown className="h-5 w-5 text-[#0F172A]" />
                </div>
                <h3 className="text-sm font-semibold text-[#0F172A]">
                  Citation-Backed PDF Report
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed mt-1.5">
                  Executive brief linking every risk rating directly to its verbatim source text and suggested revision.
                </p>
              </div>
              <div className="flex flex-col gap-2">
                <button
                  type="button"
                  onClick={handleDownloadReport}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#0F172A] px-3.5 py-2.5 text-xs font-medium text-white hover:bg-[#1E293B] transition-colors whitespace-nowrap"
                >
                  <FileDown className="h-3.5 w-3.5" />
                  <span>Download Report</span>
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="w-full inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-200 px-3.5 py-2 text-xs font-medium text-slate-600 hover:text-[#0F172A] hover:bg-slate-50 transition-colors whitespace-nowrap no-print"
                >
                  <Printer className="h-3.5 w-3.5" />
                  <span>Print to PDF</span>
                </button>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-6 flex flex-col justify-between gap-5">
              <div>
                <div className="h-10 w-10 rounded-lg bg-slate-100 flex items-center justify-center mb-4">
                  <CalendarPlus className="h-5 w-5 text-[#0F172A]" />
                </div>
                <h3 className="text-sm font-semibold text-[#0F172A]">
                  Export Obligations to Calendar (.ics)
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed mt-1.5">
                  Add all {contract.obligations.length} payment milestones, deliverables, and renewal opt-out alerts to Google Calendar or Outlook.
                </p>
              </div>
              <button
                type="button"
                onClick={handleExportCalendar}
                className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#0F172A] px-3.5 py-2.5 text-xs font-medium text-white hover:bg-[#1E293B] transition-colors whitespace-nowrap"
              >
                <CalendarPlus className="h-3.5 w-3.5" />
                <span>Download .ics Bundle</span>
              </button>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-6 flex flex-col justify-between gap-5">
              <div>
                <div className="h-10 w-10 rounded-lg bg-slate-100 flex items-center justify-center mb-4">
                  <Copy className="h-5 w-5 text-[#0F172A]" />
                </div>
                <h3 className="text-sm font-semibold text-[#0F172A]">
                  Copy All Suggested Redlines (Email-Ready)
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed mt-1.5">
                  Polite, numbered negotiation summary with replacement wording and missing-clause requests ready to paste into email.
                </p>
              </div>
              <button
                type="button"
                onClick={handleCopyAllRedlines}
                className={`w-full inline-flex items-center justify-center gap-2 rounded-lg px-3.5 py-2.5 text-xs font-medium transition-colors whitespace-nowrap ${
                  copiedBundle
                    ? 'bg-emerald-600 text-white'
                    : 'bg-[#0F172A] text-white hover:bg-[#1E293B]'
                }`}
              >
                {copiedBundle ? (
                  <>
                    <Check className="h-3.5 w-3.5" />
                    <span>Copied to Clipboard</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy Email Bundle</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </section>

        {/* Included Redlines Overview */}
        <section className="rounded-2xl border border-slate-200 bg-white overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100 flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-sm font-semibold text-[#0F172A]">
              Redlines Included in Export ({includedRedlineClauses.length})
            </h2>
            <span className="text-xs text-slate-500">
              {acceptedRedlineIds.length > 0
                ? 'Filtered to your saved selections'
                : 'Showing all recommended revisions'}
            </span>
          </div>
          <ul className="divide-y divide-slate-100">
            {includedRedlineClauses.map((clause) => (
              <li key={clause.id} className="px-6 py-4 flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 text-xs text-slate-500 tabular-nums">
                    <span className="font-mono font-medium text-[#0F172A]">
                      §{clause.sectionNumber}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span
                      className={
                        clause.risk === 'high'
                          ? 'font-semibold text-red-700'
                          : 'font-semibold text-amber-700'
                      }
                    >
                      {clause.risk === 'high' ? 'High Risk' : 'Caution'}
                    </span>
                  </div>
                  <div className="text-sm font-semibold text-[#0F172A] mt-0.5">
                    {clause.title}
                  </div>
                  <p className="text-xs text-slate-600 mt-1">
                    {clause.redline?.impactSummary}
                  </p>
                </div>
                <span className="text-xs font-medium text-emerald-700 whitespace-nowrap shrink-0">
                  {acceptedRedlineIds.includes(clause.id) ? 'Saved' : 'Recommended'}
                </span>
              </li>
            ))}
          </ul>
        </section>

        {/* Next Steps & Zero-Retention Session Deletion */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 flex flex-col md:flex-row md:items-center justify-between gap-5 no-print">
          <div className="space-y-1 max-w-lg">
            <h2 className="text-sm font-semibold text-[#0F172A]">
              Next Steps & Session Security
            </h2>
            <p className="text-xs text-slate-600 leading-relaxed">
              Finished exporting? Permanently purge this contract and all drafted redlines from your browser session, or start reviewing another file.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onAnalyzeAnother}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-medium text-[#0F172A] hover:bg-slate-50 transition-colors whitespace-nowrap"
            >
              <Upload className="h-3.5 w-3.5" />
              <span>Analyze Another Contract</span>
            </button>

            {!confirmingDelete ? (
              <button
                type="button"
                onClick={() => setConfirmingDelete(true)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 bg-red-50 px-4 py-2 text-xs font-semibold text-red-700 hover:bg-red-100 transition-colors whitespace-nowrap"
              >
                <Trash2 className="h-3.5 w-3.5" />
                <span>Permanently Delete Document from Session</span>
              </button>
            ) : (
              <div className="inline-flex items-center gap-2 rounded-lg border border-red-300 bg-red-50 px-3 py-1.5">
                <AlertTriangle className="h-3.5 w-3.5 text-red-600 shrink-0" />
                <span className="text-xs font-medium text-red-800 whitespace-nowrap">
                  Confirm wipe?
                </span>
                <button
                  type="button"
                  onClick={onPermanentDelete}
                  className="px-2.5 py-1 text-xs font-semibold text-white bg-red-600 rounded hover:bg-red-700 transition-colors whitespace-nowrap"
                >
                  Delete Now
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmingDelete(false)}
                  className="px-2 py-1 text-xs font-medium text-slate-600 hover:text-[#0F172A] whitespace-nowrap"
                >
                  Cancel
                </button>
              </div>
            )}
          </div>
        </section>
      </main>

      {/* Clean Footer */}
      <footer className="border-t border-slate-200 bg-white py-6 px-6 no-print">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p className="text-center sm:text-left">
            ClauseLens provides AI-assisted analysis, not formal legal advice. Always consult qualified counsel prior to signing.
          </p>
          <div className="flex items-center gap-4 shrink-0">
            <button
              type="button"
              onClick={onOpenPrivacy}
              className="hover:text-[#0F172A] underline underline-offset-4 transition-colors whitespace-nowrap"
            >
              Privacy Policy
            </button>
            <span className="whitespace-nowrap">© 2026 ClauseLens</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
