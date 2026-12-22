import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import {
  AlertTriangle,
  ShieldAlert,
  ShieldCheck,
  Search,
  Quote,
  HelpCircle,
  GitPullRequest,
  Check,
  BookOpen,
} from 'lucide-react';
import type {
  ClauseItem,
  ConfidenceLevel,
  ContractDocument,
  ExplanationTone,
  JargonTerm,
  RiskLevel,
} from '../types/contract';

interface EvidenceCanvasProps {
  contract: ContractDocument;
  tone: ExplanationTone;
  selectedClauseId: string | null;
  onSelectClause: (clauseId: string) => void;
  acceptedRedlineIds: string[];
  onOpenRedline: (clause: ClauseItem) => void;
}

function RiskLabel({ risk }: { risk: RiskLevel }) {
  if (risk === 'high') {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-red-700 whitespace-nowrap shrink-0">
        <ShieldAlert className="h-3.5 w-3.5 text-[#EF4444]" />
        High Risk
      </span>
    );
  }
  if (risk === 'caution') {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-700 whitespace-nowrap shrink-0">
        <AlertTriangle className="h-3.5 w-3.5 text-[#F59E0B]" />
        Caution
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 whitespace-nowrap shrink-0">
      <ShieldCheck className="h-3.5 w-3.5 text-[#10B981]" />
      Safe
    </span>
  );
}

function ConfidenceShield({
  level,
  percent,
}: {
  level: ConfidenceLevel;
  percent: number;
}) {
  if (level === 'direct_quote') {
    return (
      <span className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-600 tabular-nums whitespace-nowrap">
        <Quote className="h-3 w-3 text-emerald-600" />
        Direct Quote · {percent}%
      </span>
    );
  }
  if (level === 'inferred') {
    return (
      <span className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-600 tabular-nums whitespace-nowrap">
        <BookOpen className="h-3 w-3 text-amber-600" />
        Inferred · {percent}%
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 text-[11px] font-medium text-amber-800 tabular-nums whitespace-nowrap">
      <HelpCircle className="h-3 w-3 text-amber-600" />
      Ambiguous — Review Manually
    </span>
  );
}

interface JargonTooltipState {
  term: JargonTerm;
  top: number;
  left: number;
}

function renderTextWithJargon(
  text: string,
  jargonTerms: JargonTerm[],
  onShowTooltip: (state: JargonTooltipState) => void,
  onHideTooltip: () => void
): ReactNode {
  if (!jargonTerms.length) return text;

  const escaped = jargonTerms.map((j) =>
    j.term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  );
  const regex = new RegExp(`(${escaped.join('|')})`, 'gi');
  const parts = text.split(regex);

  return parts.map((part, idx) => {
    const match = jargonTerms.find(
      (j) => j.term.toLowerCase() === part.toLowerCase()
    );
    if (!match) return <span key={idx}>{part}</span>;

    const handleTrigger = (el: HTMLElement) => {
      const rect = el.getBoundingClientRect();
      const tooltipWidth = 300;
      const left = Math.min(
        Math.max(12, rect.left + rect.width / 2 - tooltipWidth / 2),
        window.innerWidth - tooltipWidth - 12
      );
      const showAbove = rect.bottom + 148 > window.innerHeight;
      const top = showAbove ? Math.max(12, rect.top - 138) : rect.bottom + 8;
      onShowTooltip({ term: match, top, left });
    };

    return (
      <span
        key={idx}
        tabIndex={0}
        role="button"
        aria-label={`Explain legal term: ${match.term}`}
        onMouseEnter={(e) => handleTrigger(e.currentTarget)}
        onMouseLeave={onHideTooltip}
        onFocus={(e) => handleTrigger(e.currentTarget)}
        onBlur={onHideTooltip}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            e.stopPropagation();
            handleTrigger(e.currentTarget);
          } else if (e.key === 'Escape') {
            onHideTooltip();
          }
        }}
        onClick={(e) => {
          e.stopPropagation();
          handleTrigger(e.currentTarget);
        }}
        className="underline decoration-dotted decoration-2 underline-offset-4 decoration-[#0F172A]/60 bg-slate-100/90 hover:bg-amber-100/80 rounded-[3px] px-0.5 cursor-help transition-colors text-[#0F172A] font-medium"
      >
        {part}
      </span>
    );
  });
}

export function EvidenceCanvas({
  contract,
  tone,
  selectedClauseId,
  onSelectClause,
  acceptedRedlineIds,
  onOpenRedline,
}: EvidenceCanvasProps) {
  const [riskFilter, setRiskFilter] = useState<'all' | RiskLevel>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [tooltip, setTooltip] = useState<JargonTooltipState | null>(null);

  const docPaneRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const sectionRefs = useRef<Record<string, HTMLElement | null>>({});
  const cardRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const lastSyncSourceRef = useRef<'card' | 'doc' | 'external'>('external');

  const counts = useMemo(() => {
    return {
      all: contract.clauses.length,
      high: contract.clauses.filter((c) => c.risk === 'high').length,
      caution: contract.clauses.filter((c) => c.risk === 'caution').length,
      safe: contract.clauses.filter((c) => c.risk === 'safe').length,
    };
  }, [contract.clauses]);

  const filteredClauses = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return contract.clauses.filter((c) => {
      if (riskFilter !== 'all' && c.risk !== riskFilter) return false;
      if (!q) return true;
      return (
        c.title.toLowerCase().includes(q) ||
        c.sectionNumber.toLowerCase().includes(q) ||
        c.category.toLowerCase().includes(q) ||
        c.summaries[tone].toLowerCase().includes(q) ||
        c.fullText.toLowerCase().includes(q)
      );
    });
  }, [contract.clauses, riskFilter, searchQuery, tone]);

  // Smooth bi-directional sync scrolling
  useEffect(() => {
    if (!selectedClauseId) return;
    if (lastSyncSourceRef.current === 'card' || lastSyncSourceRef.current === 'external') {
      const targetEl = sectionRefs.current[selectedClauseId];
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
    if (lastSyncSourceRef.current === 'doc' || lastSyncSourceRef.current === 'external') {
      const cardEl = cardRefs.current[selectedClauseId];
      if (cardEl) {
        cardEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    }
    lastSyncSourceRef.current = 'external';
  }, [selectedClauseId]);

  // Keyboard shortcuts inside Evidence Canvas: ArrowUp/Down (or j/k), r for redline, / for search, Esc to close tooltip
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setTooltip(null);
        return;
      }

      const target = e.target as HTMLElement | null;
      const isEditable =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable);
      if (isEditable || e.metaKey || e.ctrlKey || e.altKey) return;
      // Don't steal keys while a dialog modal is open
      if (document.querySelector('[role="dialog"]')) return;

      if (e.key === '/') {
        e.preventDefault();
        searchInputRef.current?.focus();
        return;
      }

      if (e.key === 'ArrowDown' || e.key === 'j') {
        if (filteredClauses.length === 0) return;
        e.preventDefault();
        const currentIdx = filteredClauses.findIndex((c) => c.id === selectedClauseId);
        const nextIdx = currentIdx < filteredClauses.length - 1 ? currentIdx + 1 : 0;
        lastSyncSourceRef.current = 'external';
        onSelectClause(filteredClauses[nextIdx].id);
        return;
      }

      if (e.key === 'ArrowUp' || e.key === 'k') {
        if (filteredClauses.length === 0) return;
        e.preventDefault();
        const currentIdx = filteredClauses.findIndex((c) => c.id === selectedClauseId);
        const prevIdx = currentIdx > 0 ? currentIdx - 1 : filteredClauses.length - 1;
        lastSyncSourceRef.current = 'external';
        onSelectClause(filteredClauses[prevIdx].id);
        return;
      }

      if (e.key === 'r' || e.key === 'R') {
        const current = contract.clauses.find((c) => c.id === selectedClauseId);
        if (current?.redline) {
          e.preventDefault();
          onOpenRedline(current);
        }
      }
    };

    const handleDocClick = () => setTooltip(null);

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('click', handleDocClick);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('click', handleDocClick);
    };
  }, [contract.clauses, filteredClauses, selectedClauseId, onSelectClause, onOpenRedline]);

  const handleCardClick = (clauseId: string) => {
    lastSyncSourceRef.current = 'card';
    onSelectClause(clauseId);
  };

  const handleDocSectionClick = (clauseId: string) => {
    lastSyncSourceRef.current = 'doc';
    onSelectClause(clauseId);
  };

  const handleHeatmapJump = (clauseId: string) => {
    lastSyncSourceRef.current = 'external';
    onSelectClause(clauseId);
  };

  return (
    <div className="flex flex-col lg:grid lg:grid-cols-12 lg:h-[calc(100vh-176px)] lg:min-h-[600px] border-t border-slate-200 bg-[#F8FAFC]">
      {/* Left Pane: AI Analysis & Risk Feed */}
      <section
        aria-label="Clause Analysis Feed"
        className="lg:col-span-5 flex flex-col border-b lg:border-b-0 lg:border-r border-slate-200 bg-[#F8FAFC] lg:overflow-hidden"
      >
        {/* Filter & Search Bar */}
        <div className="px-4 sm:px-5 py-3.5 bg-white border-b border-slate-200 space-y-2.5 shrink-0">
          <div className="flex flex-wrap items-center gap-1 p-1 rounded-lg bg-slate-100">
            {(
              [
                { id: 'all', label: `All (${counts.all})` },
                { id: 'high', label: `High Risk (${counts.high})` },
                { id: 'caution', label: `Caution (${counts.caution})` },
                { id: 'safe', label: `Safe (${counts.safe})` },
              ] as const
            ).map((btn) => (
              <button
                key={btn.id}
                type="button"
                onClick={() => setRiskFilter(btn.id)}
                className={`flex-1 px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap tabular-nums ${
                  riskFilter === btn.id
                    ? 'bg-white text-[#0F172A] shadow-sm'
                    : 'text-slate-600 hover:text-[#0F172A]'
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>

          <div className="relative">
            <Search className="h-3.5 w-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              ref={searchInputRef}
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Escape') {
                  if (searchQuery) {
                    e.preventDefault();
                    setSearchQuery('');
                  } else {
                    e.currentTarget.blur();
                  }
                }
              }}
              placeholder="Search clauses, sections, or terms... ( / )"
              aria-label="Search extracted clauses"
              className="w-full rounded-lg border border-slate-200 bg-slate-50/70 pl-9 pr-3 py-1.5 text-xs text-[#0F172A] placeholder:text-slate-400 focus:bg-white focus:border-[#0F172A] focus:outline-none transition-colors"
            />
          </div>
        </div>

        {/* Scrollable Clause Cards */}
        <div className="flex-1 overflow-y-auto cl-scroll p-4 sm:p-5 space-y-3">
          {filteredClauses.length === 0 ? (
            <div className="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center">
              <p className="text-sm font-medium text-[#0F172A]">
                No clauses match your filter
              </p>
              <p className="text-xs text-slate-500 mt-1">
                Try clearing the search query or selecting &ldquo;All&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => {
                  setRiskFilter('all');
                  setSearchQuery('');
                }}
                className="mt-4 px-3.5 py-1.5 text-xs font-medium text-white bg-[#0F172A] rounded-md hover:bg-[#1E293B] transition-colors"
              >
                Reset filters
              </button>
            </div>
          ) : (
            filteredClauses.map((clause) => {
              const isSelected = selectedClauseId === clause.id;
              const isRedlined = acceptedRedlineIds.includes(clause.id);
              const toneLabel =
                tone === 'plain'
                  ? 'Plain English'
                  : tone === 'business'
                  ? 'Business Summary'
                  : 'Legal Analyst';

              return (
                <div
                  key={clause.id}
                  ref={(el) => {
                    cardRefs.current[clause.id] = el;
                  }}
                  onClick={() => handleCardClick(clause.id)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleCardClick(clause.id);
                    }
                  }}
                  className={`rounded-xl bg-white p-4 border transition-all cursor-pointer text-left ${
                    isSelected
                      ? 'border-[#0F172A] ring-1 ring-[#0F172A]/15 shadow-sm'
                      : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  {/* Top Row: Section Meta & Risk Label */}
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <div className="flex items-center gap-2 text-xs text-slate-500 min-w-0">
                      <span className="font-mono font-medium text-[#0F172A] tabular-nums shrink-0">
                        §{clause.sectionNumber}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="truncate">{clause.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums shrink-0">p.{clause.page}</span>
                    </div>
                    <RiskLabel risk={clause.risk} />
                  </div>

                  {/* Title */}
                  <h3 className="text-[14.5px] font-semibold text-[#0F172A] leading-snug mb-1.5">
                    {clause.title}
                  </h3>

                  {/* Dynamic Role-Based Summary */}
                  <p className="text-[13.5px] leading-relaxed text-slate-600 mb-3">
                    {clause.summaries[tone]}
                  </p>

                  {/* Bottom Meta + Redline Action */}
                  <div className="pt-2.5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
                    <ConfidenceShield
                      level={clause.confidence}
                      percent={clause.confidencePercent}
                    />

                    {clause.redline ? (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectClause(clause.id);
                          onOpenRedline(clause);
                        }}
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                          isRedlined
                            ? 'bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100'
                            : 'bg-[#0F172A] text-white hover:bg-[#1E293B]'
                        }`}
                      >
                        {isRedlined ? (
                          <>
                            <Check className="h-3.5 w-3.5" />
                            <span>Redline Saved</span>
                          </>
                        ) : (
                          <>
                            <GitPullRequest className="h-3.5 w-3.5" />
                            <span>Suggest Redline</span>
                          </>
                        )}
                      </button>
                    ) : (
                      <span className="text-[11px] text-slate-400">
                        {toneLabel} · No change needed
                      </span>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </section>

      {/* Right Pane: Original Legal Document Viewer + Heatmap Rail */}
      <section
        aria-label="Original Contract Viewer"
        className="lg:col-span-7 relative flex flex-col bg-[#EEF2F6] lg:overflow-hidden"
      >
        {/* Document Viewer Sub-Header */}
        <div className="px-5 py-2.5 bg-white border-b border-slate-200 flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2 min-w-0 text-xs text-slate-600">
            <span className="font-medium text-[#0F172A] truncate">
              {contract.fileName}
            </span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums whitespace-nowrap shrink-0">
              {contract.pageCount} pages
            </span>
          </div>
          <span className="text-xs text-slate-500 hidden sm:inline whitespace-nowrap shrink-0">
            Hover underlined legal terms for Jargon Lens
          </span>
        </div>

        {/* Viewer Body + Miniature Traffic Light Heatmap Rail */}
        <div className="relative flex-1 flex overflow-hidden">
          <div
            ref={docPaneRef}
            onScroll={() => setTooltip(null)}
            className="flex-1 overflow-y-auto cl-scroll px-4 sm:px-8 py-6 sm:py-8"
          >
            {/* Paper Contract Sheet */}
            <article className="max-w-2xl mx-auto bg-white rounded-lg border border-slate-200/90 shadow-sm px-6 sm:px-11 py-9 sm:py-12">
              <div className="text-center pb-6 mb-7 border-b border-slate-200">
                <p className="text-[11px] font-mono tracking-wider text-slate-400 mb-2">
                  EXECUTION REVIEW DRAFT · {contract.governingLaw}
                </p>
                <h2 className="font-legal text-lg sm:text-xl font-bold text-[#0F172A] tracking-tight">
                  {contract.shortLabel.toUpperCase()}
                </h2>
                <p className="mt-2 text-xs text-slate-500 tabular-nums">
                  Effective {contract.effectiveDate} · {contract.termLabel} · {contract.contractValue}
                </p>
              </div>

              <div className="font-legal text-[13px] sm:text-[13.5px] leading-[1.82] text-slate-800 space-y-5">
                <p>{contract.preamble}</p>
                <p className="text-slate-700">{contract.recitals}</p>

                <div className="pt-2 space-y-5">
                  {contract.clauses.map((clause) => {
                    const isSelected = selectedClauseId === clause.id;
                    const activeClass = isSelected
                      ? clause.risk === 'high'
                        ? 'clause-active-high ring-1 ring-red-300/80'
                        : clause.risk === 'caution'
                        ? 'clause-active-caution ring-1 ring-amber-300/80'
                        : 'clause-active-safe ring-1 ring-emerald-300/80'
                      : 'hover:bg-slate-50';

                    const dotColor =
                      clause.risk === 'high'
                        ? 'bg-[#EF4444]'
                        : clause.risk === 'caution'
                        ? 'bg-[#F59E0B]'
                        : 'bg-[#10B981]';

                    return (
                      <div
                        key={clause.id}
                        ref={(el) => {
                          sectionRefs.current[clause.id] = el;
                        }}
                        onClick={() => handleDocSectionClick(clause.id)}
                        className={`relative rounded-md px-3.5 py-3 -mx-3.5 transition-colors cursor-pointer ${activeClass}`}
                      >
                        <div className="flex items-center justify-between gap-2 mb-1 font-sans">
                          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-500 tabular-nums">
                            <span
                              className={`h-2 w-2 rounded-full ${dotColor}`}
                              aria-hidden="true"
                            />
                            <span>
                              Section {clause.sectionNumber} · Page {clause.page}
                            </span>
                          </span>
                          {isSelected && (
                            <span className="text-[11px] font-medium text-[#0F172A]">
                              Active citation
                            </span>
                          )}
                        </div>
                        <p className="text-slate-800">
                          {renderTextWithJargon(
                            clause.fullText,
                            clause.jargonTerms,
                            setTooltip,
                            () => setTooltip(null)
                          )}
                        </p>
                      </div>
                    );
                  })}
                </div>

                {/* Signature Block */}
                <div className="pt-8 mt-8 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-8 font-sans">
                  <div>
                    <div className="h-px bg-slate-300 mb-2 mt-6" />
                    <p className="text-xs font-semibold text-[#0F172A]">
                      {contract.signatureBlock.partyAName}
                    </p>
                    <p className="text-[11px] text-slate-500">
                      {contract.signatureBlock.partyATitle}
                    </p>
                  </div>
                  <div>
                    <div className="h-px bg-slate-300 mb-2 mt-6" />
                    <p className="text-xs font-semibold text-[#0F172A]">
                      {contract.signatureBlock.partyBName}
                    </p>
                    <p className="text-[11px] text-slate-500">
                      {contract.signatureBlock.partyBTitle}
                    </p>
                  </div>
                </div>
              </div>
            </article>
          </div>

          {/* Miniature Traffic Light Heatmap Scrollbar Rail */}
          <aside
            aria-label="Document Risk Heatmap"
            className="hidden sm:flex w-8 shrink-0 flex-col items-center py-4 px-1.5 bg-white/90 border-l border-slate-200 select-none"
          >
            <span className="text-[9px] font-mono text-slate-400 mb-2 [writing-mode:vertical-rl] rotate-180 tracking-wider">
              RISK MAP
            </span>
            <div className="flex-1 w-full flex flex-col gap-1.5 justify-between py-1">
              {contract.clauses.map((clause) => {
                const isSelected = selectedClauseId === clause.id;
                const barColor =
                  clause.risk === 'high'
                    ? 'bg-[#EF4444]'
                    : clause.risk === 'caution'
                    ? 'bg-[#F59E0B]'
                    : 'bg-[#10B981]';
                return (
                  <button
                    key={clause.id}
                    type="button"
                    onClick={() => handleHeatmapJump(clause.id)}
                    title={`§${clause.sectionNumber} ${clause.title} (${clause.risk})`}
                    aria-label={`Jump to section ${clause.sectionNumber}: ${clause.title}`}
                    className={`w-full flex-1 rounded-sm transition-all ${barColor} ${
                      isSelected
                        ? 'opacity-100 ring-2 ring-[#0F172A] ring-offset-1'
                        : 'opacity-55 hover:opacity-100'
                    }`}
                  />
                );
              })}
            </div>
          </aside>
        </div>

        {/* Floating Jargon Lens Tooltip */}
        {tooltip && (
          <div
            role="tooltip"
            style={{ top: tooltip.top, left: tooltip.left, width: 300 }}
            className="fixed z-40 rounded-xl bg-[#0F172A] text-white p-3.5 shadow-xl border border-slate-700 pointer-events-none animate-fade-in"
          >
            <div className="flex items-center justify-between gap-2 mb-1">
              <span className="text-xs font-semibold text-emerald-400 capitalize">
                Jargon Lens · {tooltip.term.term}
              </span>
            </div>
            <p className="text-xs text-slate-200 leading-relaxed">
              {tooltip.term.plainDefinition}
            </p>
            <div className="mt-2 pt-2 border-t border-slate-700/80 text-[11.5px] text-slate-300 leading-relaxed">
              <span className="font-semibold text-white">In this contract: </span>
              {tooltip.term.contextualMeaning}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
