import { useState } from 'react';
import {
  CalendarPlus,
  CheckSquare,
  Square,
  ArrowUpRight,
  Clock,
  Download,
} from 'lucide-react';
import type { ContractDocument, ObligationItem } from '../types/contract';
import { downloadIcsForObligations } from '../utils/exportHelpers';

interface ObligationsTimelineTabProps {
  contract: ContractDocument;
  onJumpToClause: (clauseId: string) => void;
  onNotify: (message: string, tone?: 'success' | 'info' | 'warning') => void;
}

export function ObligationsTimelineTab({
  contract,
  onJumpToClause,
  onNotify,
}: ObligationsTimelineTabProps) {
  const [selectedMilestoneId, setSelectedMilestoneId] = useState<string>(
    contract.obligations[0]?.id ?? ''
  );
  const [matrixFilter, setMatrixFilter] = useState<'me' | 'them' | 'both'>('both');
  const [completedIds, setCompletedIds] = useState<string[]>([]);

  const selectedMilestone =
    contract.obligations.find((o) => o.id === selectedMilestoneId) ??
    contract.obligations[0];

  const toggleComplete = (id: string) => {
    setCompletedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSyncSingle = (item: ObligationItem) => {
    downloadIcsForObligations(
      contract.title,
      [item],
      `ClauseLens_${item.id}_${item.isoDate}.ics`
    );
    onNotify(`Downloaded .ics reminder for "${item.title}".`, 'success');
  };

  const handleSyncAll = () => {
    downloadIcsForObligations(
      contract.title,
      contract.obligations,
      `ClauseLens_All_Deadlines_${contract.id}.ics`
    );
    onNotify(
      `Exported ${contract.obligations.length} deadlines to calendar (.ics).`,
      'success'
    );
  };

  const myObligations = contract.obligations.filter((o) => o.party === 'me');
  const theirObligations = contract.obligations.filter((o) => o.party === 'them');

  const renderChecklistColumn = (
    title: string,
    subtitle: string,
    items: ObligationItem[],
    accent: 'navy' | 'slate'
  ) => (
    <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
      <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between gap-2">
        <div>
          <h4 className="text-sm font-semibold text-[#0F172A]">{title}</h4>
          <p className="text-xs text-slate-500 mt-0.5">{subtitle}</p>
        </div>
        <span
          className={`text-xs font-mono font-medium tabular-nums ${
            accent === 'navy' ? 'text-[#0F172A]' : 'text-slate-500'
          }`}
        >
          {items.filter((i) => completedIds.includes(i.id)).length}/{items.length} done
        </span>
      </div>
      <ul className="divide-y divide-slate-100">
        {items.map((item) => {
          const isDone = completedIds.includes(item.id);
          return (
            <li
              key={item.id}
              className="px-5 py-4 flex items-start gap-3 hover:bg-slate-50/70 transition-colors"
            >
              <button
                type="button"
                onClick={() => toggleComplete(item.id)}
                aria-label={`Mark "${item.title}" as ${isDone ? 'incomplete' : 'complete'}`}
                className="mt-0.5 text-slate-400 hover:text-[#0F172A] transition-colors shrink-0"
              >
                {isDone ? (
                  <CheckSquare className="h-4.5 w-4.5 text-[#10B981]" />
                ) : (
                  <Square className="h-4.5 w-4.5" />
                )}
              </button>
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={`text-sm font-medium ${
                      isDone ? 'line-through text-slate-400' : 'text-[#0F172A]'
                    }`}
                  >
                    {item.title}
                  </span>
                  <span className="text-xs font-mono text-slate-500 tabular-nums whitespace-nowrap">
                    {item.dueLabel}
                  </span>
                </div>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                  {item.description}
                </p>
                <div className="mt-2.5 flex flex-wrap items-center gap-3 text-xs">
                  <button
                    type="button"
                    onClick={() => onJumpToClause(item.clauseId)}
                    className="inline-flex items-center gap-1 font-medium text-[#0F172A] hover:underline"
                  >
                    <span>Source §{item.sectionNumber}</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSyncSingle(item)}
                    className="inline-flex items-center gap-1 font-medium text-slate-600 hover:text-[#0F172A] transition-colors"
                  >
                    <CalendarPlus className="h-3.5 w-3.5" />
                    <span>Add to calendar (.ics)</span>
                  </button>
                  {item.critical && (
                    <span className="text-amber-700 font-medium">Critical window</span>
                  )}
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fade-in">
      {/* Horizontal Interactive Timeline */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-7">
          <div>
            <h2 className="text-lg sm:text-xl font-semibold tracking-tight text-[#0F172A]">
              Obligations & Deadlines Timeline
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Click any milestone to inspect requirements and sync a 7-day advance reminder.
            </p>
          </div>
          <button
            type="button"
            onClick={handleSyncAll}
            className="inline-flex items-center gap-2 rounded-lg bg-[#0F172A] px-4 py-2 text-xs sm:text-sm font-medium text-white hover:bg-[#1E293B] transition-colors whitespace-nowrap shrink-0"
          >
            <Download className="h-4 w-4" />
            <span>Export All (.ics)</span>
          </button>
        </div>

        {/* Scrollable Horizontal Chronology Track */}
        <div className="overflow-x-auto cl-scroll pb-4 -mx-2 px-2">
          <div className="min-w-[740px] relative pt-4">
            <div
              className="absolute top-[29px] left-6 right-6 h-0.5 bg-slate-200"
              aria-hidden="true"
            />
            <div className="flex items-start justify-between gap-4 relative">
              {contract.obligations.map((item, idx) => {
                const isSelected = selectedMilestone?.id === item.id;
                const dotClass = item.critical
                  ? 'bg-[#F59E0B] border-amber-200'
                  : item.party === 'me'
                  ? 'bg-[#0F172A] border-slate-300'
                  : 'bg-[#10B981] border-emerald-200';

                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setSelectedMilestoneId(item.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'ArrowRight' && idx < contract.obligations.length - 1) {
                        e.preventDefault();
                        setSelectedMilestoneId(contract.obligations[idx + 1].id);
                      } else if (e.key === 'ArrowLeft' && idx > 0) {
                        e.preventDefault();
                        setSelectedMilestoneId(contract.obligations[idx - 1].id);
                      }
                    }}
                    className="flex-1 min-w-[110px] flex flex-col items-center text-center group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F172A]/40 rounded-lg py-1"
                  >
                    <span
                      className={`h-7 w-7 rounded-full border-4 flex items-center justify-center transition-transform ${dotClass} ${
                        isSelected ? 'scale-125 ring-2 ring-[#0F172A]/20' : 'group-hover:scale-110'
                      }`}
                    />
                    <span className="mt-3 text-[11px] font-mono font-medium text-slate-500 tabular-nums whitespace-nowrap">
                      {item.dueLabel}
                    </span>
                    <span
                      className={`mt-1 text-xs font-semibold leading-snug line-clamp-2 ${
                        isSelected ? 'text-[#0F172A]' : 'text-slate-600 group-hover:text-[#0F172A]'
                      }`}
                    >
                      {item.title}
                    </span>
                    <span className="mt-1 text-[11px] text-slate-400">
                      {item.party === 'me' ? 'You' : 'Counterparty'}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Selected Milestone Detail Strip */}
        {selectedMilestone && (
          <div className="mt-4 pt-5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1 max-w-2xl">
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 tabular-nums">
                <Clock className="h-3.5 w-3.5 text-[#0F172A]" />
                <span className="font-mono font-medium text-[#0F172A]">
                  {selectedMilestone.dueLabel}
                </span>
                <span aria-hidden="true">·</span>
                <span className="capitalize">{selectedMilestone.type}</span>
                <span aria-hidden="true">·</span>
                <span>Section {selectedMilestone.sectionNumber}</span>
                {selectedMilestone.critical && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="font-semibold text-amber-700">Critical Notice Window</span>
                  </>
                )}
              </div>
              <h3 className="text-base font-semibold text-[#0F172A]">
                {selectedMilestone.title}
              </h3>
              <p className="text-sm text-slate-600">{selectedMilestone.description}</p>
            </div>
            <div className="flex items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => onJumpToClause(selectedMilestone.clauseId)}
                className="px-3.5 py-2 text-xs font-medium text-[#0F172A] border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors whitespace-nowrap"
              >
                View Clause §{selectedMilestone.sectionNumber}
              </button>
              <button
                type="button"
                onClick={() => handleSyncSingle(selectedMilestone)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-white bg-[#0F172A] rounded-lg hover:bg-[#1E293B] transition-colors whitespace-nowrap"
              >
                <CalendarPlus className="h-3.5 w-3.5" />
                <span>Sync .ics</span>
              </button>
            </div>
          </div>
        )}
      </section>

      {/* "Who Owes What" Matrix */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h3 className="text-base font-semibold text-[#0F172A]">
              &ldquo;Who Owes What&rdquo; Matrix
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Track deliverables, payments, and legal notices across both parties
            </p>
          </div>
          <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-slate-200/70">
            {(
              [
                { id: 'both', label: 'Side-by-Side' },
                { id: 'me', label: 'My Obligations' },
                { id: 'them', label: 'Their Obligations' },
              ] as const
            ).map((btn) => (
              <button
                key={btn.id}
                type="button"
                onClick={() => setMatrixFilter(btn.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                  matrixFilter === btn.id
                    ? 'bg-white text-[#0F172A] shadow-sm'
                    : 'text-slate-600 hover:text-[#0F172A]'
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>
        </div>

        <div
          className={`grid gap-5 ${
            matrixFilter === 'both' ? 'grid-cols-1 lg:grid-cols-2' : 'grid-cols-1 max-w-3xl'
          }`}
        >
          {(matrixFilter === 'both' || matrixFilter === 'me') &&
            renderChecklistColumn(
              `My Obligations (${contract.parties.you})`,
              contract.parties.youRole,
              myObligations,
              'navy'
            )}
          {(matrixFilter === 'both' || matrixFilter === 'them') &&
            renderChecklistColumn(
              `Their Obligations (${contract.parties.counterparty})`,
              contract.parties.counterpartyRole,
              theirObligations,
              'slate'
            )}
        </div>
      </section>
    </div>
  );
}
