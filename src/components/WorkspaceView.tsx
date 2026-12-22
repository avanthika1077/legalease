import { useEffect } from 'react';
import {
  FileText,
  Radar,
  CalendarClock,
  GitCompare,
  ArrowRight,
  ChevronLeft,
} from 'lucide-react';
import { BrandMark } from './BrandMark';
import { EvidenceCanvas } from './EvidenceCanvas';
import { RiskRadarTab } from './RiskRadarTab';
import { ObligationsTimelineTab } from './ObligationsTimelineTab';
import { ScenarioSimulatorTab } from './ScenarioSimulatorTab';
import type {
  ClauseItem,
  ContractDocument,
  ExplanationTone,
  WorkspaceTab,
} from '../types/contract';

interface WorkspaceViewProps {
  contract: ContractDocument;
  activeTab: WorkspaceTab;
  onChangeTab: (tab: WorkspaceTab) => void;
  tone: ExplanationTone;
  onChangeTone: (tone: ExplanationTone) => void;
  selectedClauseId: string | null;
  onSelectClause: (clauseId: string) => void;
  acceptedRedlineIds: string[];
  onOpenRedline: (clause: ClauseItem) => void;
  onFinalizeExport: () => void;
  onBackToUpload: () => void;
  onNotify: (message: string, tone?: 'success' | 'info' | 'warning') => void;
}

const WORKSPACE_TABS: {
  id: WorkspaceTab;
  label: string;
  icon: typeof FileText;
}[] = [
  { id: 'evidence', label: 'Evidence Canvas', icon: FileText },
  { id: 'radar', label: 'Risk Radar', icon: Radar },
  { id: 'obligations', label: 'Obligations & Timeline', icon: CalendarClock },
  { id: 'simulator', label: 'What-If & Diff', icon: GitCompare },
];

const TONE_OPTIONS: { id: ExplanationTone; label: string }[] = [
  { id: 'plain', label: 'Plain English' },
  { id: 'business', label: 'Business Summary' },
  { id: 'legal', label: 'Legal Analyst' },
];

export function WorkspaceView({
  contract,
  activeTab,
  onChangeTab,
  tone,
  onChangeTone,
  selectedClauseId,
  onSelectClause,
  acceptedRedlineIds,
  onOpenRedline,
  onFinalizeExport,
  onBackToUpload,
  onNotify,
}: WorkspaceViewProps) {
  const handleJumpToClause = (clauseId: string) => {
    onSelectClause(clauseId);
    onChangeTab('evidence');
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isEditable =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable);
      if (isEditable || e.metaKey || e.ctrlKey || e.altKey) return;
      if (document.querySelector('[role="dialog"]')) return;

      if (e.key === '1') onChangeTab('evidence');
      else if (e.key === '2') onChangeTab('radar');
      else if (e.key === '3') onChangeTab('obligations');
      else if (e.key === '4') onChangeTab('simulator');
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onChangeTab]);

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC]">
      {/* Sticky Top Header */}
      <header className="sticky top-0 z-30 bg-white border-b border-slate-200 no-print">
        {/* Zone Row: Brand | Document Title | Primary Export Action */}
        <div className="px-4 sm:px-6 h-16 flex items-center justify-between gap-4 sm:gap-8">
          <div className="flex items-center gap-3 sm:gap-5 min-w-0">
            <button
              type="button"
              onClick={onBackToUpload}
              title="Back to upload"
              className="inline-flex items-center gap-1.5 text-slate-500 hover:text-[#0F172A] transition-colors shrink-0"
              aria-label="Back to contract upload"
            >
              <ChevronLeft className="h-4 w-4" />
              <BrandMark variant="dark" size="sm" />
            </button>
            <div className="hidden md:block h-5 w-px bg-slate-200 shrink-0" aria-hidden="true" />
            <div className="hidden md:flex flex-col min-w-0">
              <h1 className="text-sm font-semibold text-[#0F172A] truncate max-w-[360px] lg:max-w-[520px]">
                {contract.title}
              </h1>
              <span className="text-[11px] text-slate-500 tabular-nums truncate">
                {contract.parties.you} · {contract.pageCount} pages · {acceptedRedlineIds.length} redline{acceptedRedlineIds.length === 1 ? '' : 's'} drafted
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={onFinalizeExport}
            className="inline-flex items-center gap-2 rounded-lg bg-[#0F172A] px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-medium text-white hover:bg-[#1E293B] transition-colors whitespace-nowrap shrink-0"
          >
            <span>Finalize & Export Report</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        {/* Workspace Sub-Toolbar: 4 Tabs + Role-Based Simplification Toggle */}
        <div className="px-4 sm:px-6 border-t border-slate-100 bg-white flex flex-wrap items-center justify-between gap-3 py-2">
          <nav
            aria-label="Workspace views"
            role="tablist"
            onKeyDown={(e) => {
              const idx = WORKSPACE_TABS.findIndex((t) => t.id === activeTab);
              if (e.key === 'ArrowRight') {
                e.preventDefault();
                onChangeTab(WORKSPACE_TABS[(idx + 1) % WORKSPACE_TABS.length].id);
              } else if (e.key === 'ArrowLeft') {
                e.preventDefault();
                onChangeTab(
                  WORKSPACE_TABS[(idx - 1 + WORKSPACE_TABS.length) % WORKSPACE_TABS.length].id
                );
              }
            }}
            className="flex items-center gap-1 overflow-x-auto cl-scroll max-w-full"
          >
            {WORKSPACE_TABS.map((tab, idx) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  title={`${tab.label} (shortcut: ${idx + 1})`}
                  onClick={() => onChangeTab(tab.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs sm:text-[13px] font-medium rounded-md transition-colors whitespace-nowrap shrink-0 relative ${
                    isActive
                      ? 'text-[#0F172A] bg-slate-100'
                      : 'text-slate-600 hover:text-[#0F172A] hover:bg-slate-50'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5 shrink-0" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Role-Based Simplification Toggle */}
          <div
            className="inline-flex items-center gap-1 p-1 rounded-lg bg-slate-100 shrink-0"
            role="radiogroup"
            aria-label="Explanation tone"
            onKeyDown={(e) => {
              const idx = TONE_OPTIONS.findIndex((t) => t.id === tone);
              if (e.key === 'ArrowRight') {
                e.preventDefault();
                onChangeTone(TONE_OPTIONS[(idx + 1) % TONE_OPTIONS.length].id);
              } else if (e.key === 'ArrowLeft') {
                e.preventDefault();
                onChangeTone(
                  TONE_OPTIONS[(idx - 1 + TONE_OPTIONS.length) % TONE_OPTIONS.length].id
                );
              }
            }}
          >
            {TONE_OPTIONS.map((option) => {
              const isActive = tone === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="radio"
                  aria-checked={isActive}
                  onClick={() => onChangeTone(option.id)}
                  className={`px-2.5 py-1 text-xs font-medium rounded-md transition-all whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-white text-[#0F172A] shadow-sm'
                      : 'text-slate-600 hover:text-[#0F172A]'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>
      </header>

      {/* Main Tab Viewport */}
      <main className="flex-1">
        {activeTab === 'evidence' && (
          <EvidenceCanvas
            key={contract.id}
            contract={contract}
            tone={tone}
            selectedClauseId={selectedClauseId}
            onSelectClause={onSelectClause}
            acceptedRedlineIds={acceptedRedlineIds}
            onOpenRedline={onOpenRedline}
          />
        )}
        {activeTab === 'radar' && (
          <RiskRadarTab
            key={contract.id}
            contract={contract}
            tone={tone}
            acceptedRedlineIds={acceptedRedlineIds}
            onJumpToClause={handleJumpToClause}
            onNotify={onNotify}
          />
        )}
        {activeTab === 'obligations' && (
          <ObligationsTimelineTab
            key={contract.id}
            contract={contract}
            onJumpToClause={handleJumpToClause}
            onNotify={onNotify}
          />
        )}
        {activeTab === 'simulator' && (
          <ScenarioSimulatorTab
            key={contract.id}
            contract={contract}
            tone={tone}
            onJumpToClause={handleJumpToClause}
          />
        )}
      </main>
    </div>
  );
}
