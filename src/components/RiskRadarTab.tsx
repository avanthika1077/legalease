import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ShieldAlert,
  Copy,
  Check,
  ArrowRight,
  Scale,
} from 'lucide-react';
import type { ContractDocument, ExplanationTone } from '../types/contract';
import { copyTextToClipboard } from '../utils/exportHelpers';

interface RiskRadarTabProps {
  contract: ContractDocument;
  tone: ExplanationTone;
  acceptedRedlineIds: string[];
  onJumpToClause: (clauseId: string) => void;
  onNotify: (message: string, tone?: 'success' | 'info' | 'warning') => void;
}

export function RiskRadarTab({
  contract,
  tone,
  acceptedRedlineIds,
  onJumpToClause,
  onNotify,
}: RiskRadarTabProps) {
  const [copiedMissingId, setCopiedMissingId] = useState<string | null>(null);

  const stats = useMemo(() => {
    const total = contract.clauses.length;
    const high = contract.clauses.filter((c) => c.risk === 'high').length;
    const caution = contract.clauses.filter((c) => c.risk === 'caution').length;
    const safe = contract.clauses.filter((c) => c.risk === 'safe').length;
    const avgConfidence = Math.round(
      contract.clauses.reduce((acc, c) => acc + c.confidencePercent, 0) / Math.max(1, total)
    );
    const highAddressed = contract.clauses.filter(
      (c) => c.risk === 'high' && acceptedRedlineIds.includes(c.id)
    ).length;
    const cautionAddressed = contract.clauses.filter(
      (c) => c.risk === 'caution' && acceptedRedlineIds.includes(c.id)
    ).length;

    // Dynamically adjust balance gauge toward 50 (Balanced) as redlines are drafted
    const improvement = highAddressed * 6 + cautionAddressed * 2.5;
    const adjustedScore = Math.max(50, Math.round(contract.balanceScore - improvement));

    return {
      total,
      high,
      caution,
      safe,
      avgConfidence,
      adjustedScore,
      highAddressed,
    };
  }, [contract, acceptedRedlineIds]);

  const handleCopyMissingClause = async (id: string, title: string, text: string) => {
    const ok = await copyTextToClipboard(text);
    if (ok) {
      setCopiedMissingId(id);
      onNotify(`Copied protective clause for "${title}".`, 'success');
      window.setTimeout(() => setCopiedMissingId(null), 1800);
    }
  };

  const favorLabel =
    stats.adjustedScore >= 63
      ? `${stats.adjustedScore}% Counterparty Favored`
      : stats.adjustedScore <= 42
      ? `${100 - stats.adjustedScore}% Favors You`
      : `${stats.adjustedScore}% Near Balanced`;

  const topDrivers = useMemo(
    () => contract.clauses.filter((c) => c.risk === 'high' || c.risk === 'caution').slice(0, 5),
    [contract.clauses]
  );

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fade-in">
      {/* Power Dynamic Gauge Card */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-medium text-slate-500 mb-1.5">
              <Scale className="h-3.5 w-3.5 text-[#0F172A]" />
              <span>Power Dynamic Gauge · Balance Score</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-[#0F172A]">
              {favorLabel}
            </h2>
            <p className="mt-1.5 text-sm text-slate-600 max-w-2xl leading-relaxed">
              {stats.highAddressed > 0
                ? `Drafting ${acceptedRedlineIds.length} redline${
                    acceptedRedlineIds.length === 1 ? '' : 's'
                  } improved contract balance from ${contract.balanceScore}% down to ${stats.adjustedScore}% toward neutral commercial terms.`
                : contract.balanceVerdict}
            </p>
          </div>
          <div className="text-left sm:text-right">
            <span className="block text-xs text-slate-500">Original draft baseline</span>
            <span className="font-mono text-sm font-semibold text-[#0F172A] tabular-nums">
              {contract.balanceScore}% Counterparty Favored
            </span>
          </div>
        </div>

        {/* Visual Horizontal Balance Slider */}
        <div className="pt-2 pb-1">
          <div className="relative h-3 w-full rounded-full bg-gradient-to-r from-emerald-500 via-amber-400 to-red-500 overflow-visible">
            {/* Balanced center marker */}
            <div
              className="absolute top-1/2 -translate-y-1/2 h-5 w-0.5 bg-slate-900/40"
              style={{ left: '50%' }}
              aria-hidden="true"
            />
            {/* Original marker ghost if improved */}
            {stats.adjustedScore < contract.balanceScore && (
              <div
                className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 h-4 w-4 rounded-full bg-white/70 border-2 border-slate-500 border-dashed transition-all duration-300"
                style={{ left: `${contract.balanceScore}%` }}
                title={`Original score: ${contract.balanceScore}%`}
              />
            )}
            {/* Current dynamic indicator */}
            <div
              className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 h-6 w-6 rounded-full bg-[#0F172A] border-[3px] border-white shadow-md transition-all duration-500"
              style={{ left: `${stats.adjustedScore}%` }}
              role="img"
              aria-label={`Balance score ${stats.adjustedScore} percent`}
            />
          </div>

          <div className="mt-3 flex items-center justify-between text-xs font-medium text-slate-500">
            <span className="text-emerald-700">Favors You ({contract.parties.you.split(' ')[0]})</span>
            <span>Balanced (50%)</span>
            <span className="text-red-700">
              Favors Counterparty ({contract.parties.counterparty.split(' ')[0]})
            </span>
          </div>
        </div>
      </section>

      {/* KPI Summary Strip (Single Elevation, Hairline Separators) */}
      <section className="rounded-2xl border border-slate-200 bg-white grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-slate-200">
        <div className="p-5 sm:p-6">
          <div className="text-xs font-medium text-slate-500">Total Clauses Analyzed</div>
          <div className="mt-2 text-3xl font-semibold tracking-tight text-[#0F172A] tabular-nums">
            {stats.total}
          </div>
          <div className="mt-1 text-xs text-slate-500 tabular-nums">
            {stats.safe} safe · {stats.caution} caution · {stats.high} high risk
          </div>
        </div>

        <div className="p-5 sm:p-6">
          <div className="text-xs font-medium text-slate-500">High-Risk Traps Found</div>
          <div className="mt-2 text-3xl font-semibold tracking-tight text-[#EF4444] tabular-nums">
            {stats.high}
          </div>
          <div className="mt-1 text-xs text-slate-500 tabular-nums">
            {stats.highAddressed} of {stats.high} redlined so far
          </div>
        </div>

        <div className="p-5 sm:p-6">
          <div className="text-xs font-medium text-slate-500">Upcoming Deadlines</div>
          <div className="mt-2 text-3xl font-semibold tracking-tight text-[#0F172A] tabular-nums">
            {contract.obligations.length}
          </div>
          <div className="mt-1 text-xs text-slate-500 tabular-nums">
            {contract.obligations.filter((o) => o.critical).length} critical notice windows
          </div>
        </div>

        <div className="p-5 sm:p-6">
          <div className="text-xs font-medium text-slate-500">Confidence Score</div>
          <div className="mt-2 text-3xl font-semibold tracking-tight text-[#10B981] tabular-nums">
            {stats.avgConfidence}%
          </div>
          <div className="mt-1 text-xs text-slate-500">
            Citation-backed verification
          </div>
        </div>
      </section>

      {/* Two-Column Breakdown: Clause Risk Mix & Missing Clause Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Missing Clause Alerts */}
        <section className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-semibold text-[#0F172A]">
                Missing Clause Alerts
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Standard commercial protections omitted from this draft
              </p>
            </div>
            <span className="text-xs font-mono font-medium text-slate-500 tabular-nums">
              {contract.missingClauses.length} gaps detected
            </span>
          </div>

          <div className="space-y-3">
            {contract.missingClauses.map((item) => {
              const isHigh = item.severity === 'high';
              const isCopied = copiedMissingId === item.id;

              return (
                <div
                  key={item.id}
                  className="rounded-xl border border-slate-200 bg-white p-5 space-y-3"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-2">
                      {isHigh ? (
                        <ShieldAlert className="h-4 w-4 text-[#EF4444] shrink-0" />
                      ) : (
                        <AlertTriangle className="h-4 w-4 text-[#F59E0B] shrink-0" />
                      )}
                      <h4 className="text-sm font-semibold text-[#0F172A]">
                        {item.title}
                      </h4>
                    </div>
                    <span
                      className={`text-xs font-semibold whitespace-nowrap shrink-0 ${
                        isHigh ? 'text-red-700' : 'text-amber-700'
                      }`}
                    >
                      {isHigh ? 'High Priority' : 'Recommended'}
                    </span>
                  </div>

                  <p className="text-[13.5px] leading-relaxed text-slate-600">
                    {item.whyItMatters}
                  </p>

                  <div className="rounded-lg bg-slate-50 border border-slate-200/80 px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-3">
                    <p className="font-legal text-xs text-slate-700 flex-1 min-w-[200px]">
                      &ldquo;{item.recommendedAddition}&rdquo;
                    </p>
                    <button
                      type="button"
                      onClick={() =>
                        handleCopyMissingClause(item.id, item.title, item.recommendedAddition)
                      }
                      className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-[#0F172A] hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0"
                    >
                      {isCopied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-600" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Copy clause</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Risk Distribution & Priority Review Queue */}
        <section className="lg:col-span-5 space-y-4">
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <h3 className="text-base font-semibold text-[#0F172A] mb-1">
              Risk Distribution
            </h3>
            <p className="text-xs text-slate-500 mb-4">
              Proportion of clauses by severity rating
            </p>
            <div className="flex h-3 w-full rounded-full overflow-hidden gap-0.5 bg-slate-100">
              <div
                className="bg-[#EF4444] transition-all"
                style={{ width: `${(stats.high / Math.max(1, stats.total)) * 100}%` }}
                title={`High Risk: ${stats.high}`}
              />
              <div
                className="bg-[#F59E0B] transition-all"
                style={{ width: `${(stats.caution / Math.max(1, stats.total)) * 100}%` }}
                title={`Caution: ${stats.caution}`}
              />
              <div
                className="bg-[#10B981] transition-all"
                style={{ width: `${(stats.safe / Math.max(1, stats.total)) * 100}%` }}
                title={`Safe: ${stats.safe}`}
              />
            </div>

            <div className="mt-4 grid grid-cols-3 gap-2 text-xs tabular-nums">
              <div>
                <div className="font-semibold text-[#0F172A]">{stats.high} High Risk</div>
                <div className="text-slate-500">
                  {Math.round((stats.high / Math.max(1, stats.total)) * 100)}% of draft
                </div>
              </div>
              <div>
                <div className="font-semibold text-[#0F172A]">{stats.caution} Caution</div>
                <div className="text-slate-500">
                  {Math.round((stats.caution / Math.max(1, stats.total)) * 100)}% of draft
                </div>
              </div>
              <div>
                <div className="font-semibold text-[#0F172A]">{stats.safe} Safe</div>
                <div className="text-slate-500">
                  {Math.round((stats.safe / Math.max(1, stats.total)) * 100)}% of draft
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-100">
              <h3 className="text-sm font-semibold text-[#0F172A]">
                Priority Clauses to Negotiate
              </h3>
            </div>
            <ul className="divide-y divide-slate-100">
              {topDrivers.map((clause) => {
                const isDone = acceptedRedlineIds.includes(clause.id);
                return (
                  <li key={clause.id}>
                    <button
                      type="button"
                      onClick={() => onJumpToClause(clause.id)}
                      className="w-full text-left px-5 py-3.5 hover:bg-slate-50 transition-colors flex items-start justify-between gap-3 group"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 text-xs text-slate-500 tabular-nums">
                          <span className="font-mono font-medium text-[#0F172A]">
                            §{clause.sectionNumber}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span
                            className={
                              clause.risk === 'high'
                                ? 'text-red-600 font-medium'
                                : 'text-amber-700 font-medium'
                            }
                          >
                            {clause.risk === 'high' ? 'High Risk' : 'Caution'}
                          </span>
                          {isDone && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="text-emerald-700 font-medium">Redlined</span>
                            </>
                          )}
                        </div>
                        <div className="text-sm font-medium text-[#0F172A] mt-0.5 truncate">
                          {clause.title}
                        </div>
                        <p className="text-xs text-slate-500 mt-0.5 line-clamp-1">
                          {clause.summaries[tone]}
                        </p>
                      </div>
                      <ArrowRight className="h-4 w-4 text-slate-400 group-hover:text-[#0F172A] shrink-0 mt-2 transition-colors" />
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      </div>
    </div>
  );
}
