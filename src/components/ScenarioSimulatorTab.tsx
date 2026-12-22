import { useState, type FormEvent } from 'react';
import {
  MessageSquareText,
  ArrowUpRight,
  GitCompare,
  AlertTriangle,
  Send,
  ShieldCheck,
} from 'lucide-react';
import type {
  ContractDocument,
  ExplanationTone,
  ScenarioItem,
} from '../types/contract';

interface ScenarioSimulatorTabProps {
  contract: ContractDocument;
  tone: ExplanationTone;
  onJumpToClause: (clauseId: string) => void;
}

export function ScenarioSimulatorTab({
  contract,
  tone,
  onJumpToClause,
}: ScenarioSimulatorTabProps) {
  const [subMode, setSubMode] = useState<'simulator' | 'diff'>('simulator');
  const [selectedScenarioId, setSelectedScenarioId] = useState<string>(
    contract.scenarios[0]?.id ?? ''
  );
  const [customQuestion, setCustomQuestion] = useState('');
  const [matchedCustomNote, setMatchedCustomNote] = useState<string | null>(null);
  const [matchedClauseId, setMatchedClauseId] = useState<string | null>(null);
  const [selectedDiffId, setSelectedDiffId] = useState<string>(
    contract.versionDiffs[0]?.id ?? ''
  );

  const activeScenario: ScenarioItem | undefined =
    contract.scenarios.find((s) => s.id === selectedScenarioId) ??
    contract.scenarios[0];

  const activeDiff =
    contract.versionDiffs.find((d) => d.id === selectedDiffId) ??
    contract.versionDiffs[0];

  const matchedClause = matchedClauseId
    ? contract.clauses.find((c) => c.id === matchedClauseId) ?? null
    : null;

  const handleAskCustom = (e: FormEvent) => {
    e.preventDefault();
    const query = customQuestion.trim().toLowerCase();
    if (!query) return;

    const match = contract.scenarios.find((s) =>
      s.keywords.some((kw) => query.includes(kw))
    );

    if (match) {
      setSelectedScenarioId(match.id);
      setMatchedClauseId(null);
      setMatchedCustomNote(`Matched "${customQuestion.trim()}" to the closest contract scenario below.`);
      setCustomQuestion('');
      return;
    }

    const clauseMatch = contract.clauses.find(
      (c) =>
        c.title.toLowerCase().includes(query) ||
        c.category.toLowerCase().includes(query) ||
        c.fullText.toLowerCase().includes(query)
    );

    if (clauseMatch) {
      setMatchedClauseId(clauseMatch.id);
      setMatchedCustomNote(
        `Matched "${customQuestion.trim()}" directly to Section ${clauseMatch.sectionNumber} (${clauseMatch.title}).`
      );
      setCustomQuestion('');
    } else {
      setMatchedClauseId(null);
      setMatchedCustomNote(
        'No direct keyword match in this sample contract. Try asking about late payment, portfolio use, templates, liability cap, confidentiality, or early termination.'
      );
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6 animate-fade-in">
      {/* Top Mode Toggle */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-lg sm:text-xl font-semibold tracking-tight text-[#0F172A]">
            {subMode === 'simulator'
              ? '“What-If” Scenario Simulator'
              : 'Version Diff & Meaning Shift Alerts'}
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            {subMode === 'simulator'
              ? 'Stress-test real-world situations against exact contract citations.'
              : 'Compare Original Draft vs. Revised Draft to see how wording changes shift liability.'}
          </p>
        </div>

        <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-slate-200/70">
          <button
            type="button"
            onClick={() => setSubMode('simulator')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
              subMode === 'simulator'
                ? 'bg-white text-[#0F172A] shadow-sm'
                : 'text-slate-600 hover:text-[#0F172A]'
            }`}
          >
            <MessageSquareText className="h-3.5 w-3.5" />
            <span>What-If Simulator</span>
          </button>
          <button
            type="button"
            onClick={() => setSubMode('diff')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
              subMode === 'diff'
                ? 'bg-white text-[#0F172A] shadow-sm'
                : 'text-slate-600 hover:text-[#0F172A]'
            }`}
          >
            <GitCompare className="h-3.5 w-3.5" />
            <span>Version Diff Mode</span>
          </button>
        </div>
      </div>

      {subMode === 'simulator' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Guided Q&A Chips + Input */}
          <div className="lg:col-span-5 space-y-4">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
              <h3 className="text-sm font-semibold text-[#0F172A]">
                Guided Scenario Questions
              </h3>
              <div className="flex flex-col gap-2">
                {contract.scenarios.map((scenario) => {
                  const isActive = activeScenario?.id === scenario.id;
                  return (
                    <button
                      key={scenario.id}
                      type="button"
                      onClick={() => {
                        setSelectedScenarioId(scenario.id);
                        setMatchedCustomNote(null);
                        setMatchedClauseId(null);
                      }}
                      className={`text-left rounded-xl px-4 py-3 text-[13.5px] font-medium border transition-all flex items-center justify-between gap-2 ${
                        isActive
                          ? 'bg-[#0F172A] text-white border-[#0F172A]'
                          : 'bg-slate-50/70 text-[#0F172A] border-slate-200 hover:border-slate-400 hover:bg-white'
                      }`}
                    >
                      <span>{scenario.question}</span>
                      <span
                        className={`text-[11px] font-medium shrink-0 ${
                          isActive
                            ? scenario.riskImplication === 'high'
                              ? 'text-red-300'
                              : 'text-amber-300'
                            : scenario.riskImplication === 'high'
                            ? 'text-red-600'
                            : 'text-amber-700'
                        }`}
                      >
                        {scenario.riskImplication === 'high' ? 'High' : 'Caution'}
                      </span>
                    </button>
                  );
                })}
              </div>

              <form onSubmit={handleAskCustom} className="pt-3 border-t border-slate-100">
                <label
                  htmlFor="custom-scenario-input"
                  className="block text-xs font-medium text-slate-500 mb-2"
                >
                  Or test another scenario
                </label>
                <div className="flex gap-2">
                  <input
                    id="custom-scenario-input"
                    type="text"
                    value={customQuestion}
                    onChange={(e) => setCustomQuestion(e.target.value)}
                    placeholder="e.g. What if we cancel early?"
                    className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-xs text-[#0F172A] placeholder:text-slate-400 focus:border-[#0F172A] focus:outline-none"
                  />
                  <button
                    type="submit"
                    aria-label="Run scenario question"
                    className="px-3 py-2 rounded-lg bg-[#0F172A] text-white hover:bg-[#1E293B] transition-colors shrink-0"
                  >
                    <Send className="h-3.5 w-3.5" />
                  </button>
                </div>
              </form>
            </div>
          </div>

          {/* Evidence-Backed Answer Panel */}
          <div className="lg:col-span-7">
            {matchedClause ? (
              <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 space-y-5">
                {matchedCustomNote && (
                  <p className="text-xs font-medium text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-lg px-3 py-2">
                    {matchedCustomNote}
                  </p>
                )}

                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-100">
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <ShieldCheck className="h-4 w-4 text-emerald-600" />
                    <span>
                      Direct clause match · §{matchedClause.sectionNumber} · Page {matchedClause.page}
                    </span>
                  </div>
                  <span
                    className={`text-xs font-semibold ${
                      matchedClause.risk === 'high'
                        ? 'text-red-700'
                        : matchedClause.risk === 'caution'
                        ? 'text-amber-700'
                        : 'text-emerald-700'
                    }`}
                  >
                    {matchedClause.risk === 'high'
                      ? 'High Risk'
                      : matchedClause.risk === 'caution'
                      ? 'Caution'
                      : 'Safe'}
                  </span>
                </div>

                <h3 className="text-lg font-semibold text-[#0F172A]">
                  {matchedClause.title}
                </h3>

                <p className="text-[15px] leading-relaxed text-slate-700">
                  {matchedClause.summaries[tone]}
                </p>

                <blockquote className="rounded-lg bg-slate-50 border border-slate-200/80 px-4 py-3 font-legal text-[13px] leading-relaxed text-slate-700">
                  &ldquo;{matchedClause.sourceQuote}&rdquo;
                </blockquote>

                <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onJumpToClause(matchedClause.id)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F172A] px-3.5 py-2 text-xs font-medium text-white hover:bg-[#1E293B] transition-colors whitespace-nowrap"
                  >
                    <span>Highlight §{matchedClause.sectionNumber} in document</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMatchedClauseId(null);
                      setMatchedCustomNote(null);
                    }}
                    className="text-xs font-medium text-slate-600 hover:text-[#0F172A] transition-colors"
                  >
                    Back to guided scenarios
                  </button>
                </div>
              </div>
            ) : activeScenario && (
              <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 space-y-5">
                {matchedCustomNote && (
                  <p className="text-xs font-medium text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-lg px-3 py-2">
                    {matchedCustomNote}
                  </p>
                )}

                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-100">
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <ShieldCheck className="h-4 w-4 text-emerald-600" />
                    <span>
                      Evidence-backed answer ·{' '}
                      {tone === 'plain'
                        ? 'Plain English'
                        : tone === 'business'
                        ? 'Business Summary'
                        : 'Legal Analyst'}
                    </span>
                  </div>
                  <span
                    className={`text-xs font-semibold ${
                      activeScenario.riskImplication === 'high'
                        ? 'text-red-700'
                        : activeScenario.riskImplication === 'caution'
                        ? 'text-amber-700'
                        : 'text-emerald-700'
                    }`}
                  >
                    {activeScenario.riskImplication === 'high'
                      ? 'High Exposure Scenario'
                      : 'Moderate Caution Scenario'}
                  </span>
                </div>

                <h3 className="text-lg font-semibold text-[#0F172A]">
                  {activeScenario.question}
                </h3>

                <p className="text-[15px] leading-relaxed text-slate-700">
                  {activeScenario.answers[tone]}
                </p>

                {/* Inline Citation Links */}
                <div className="pt-4 border-t border-slate-100 space-y-2.5">
                  <span className="text-xs font-medium text-slate-500 block">
                    Supporting contract citations (click to highlight source text)
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {activeScenario.citations.map((cit) => (
                      <button
                        key={cit.clauseId}
                        type="button"
                        onClick={() => onJumpToClause(cit.clauseId)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-slate-50 px-3 py-1.5 text-xs font-medium text-[#0F172A] hover:bg-[#0F172A] hover:text-white hover:border-[#0F172A] transition-colors whitespace-nowrap"
                      >
                        <span className="font-mono">{cit.sectionNumber}</span>
                        <span>{cit.label}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      ) : (
        /* Version Diff Mode */
        <div className="space-y-5">
          {/* Diff Selector Tabs */}
          <div className="flex flex-wrap items-center gap-2">
            {contract.versionDiffs.map((diff) => {
              const isSelected = activeDiff?.id === diff.id;
              return (
                <button
                  key={diff.id}
                  type="button"
                  onClick={() => setSelectedDiffId(diff.id)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap ${
                    isSelected
                      ? 'bg-[#0F172A] text-white border-[#0F172A]'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-slate-400'
                  }`}
                >
                  <span className="font-mono mr-1.5">§{diff.sectionNumber}</span>
                  {diff.clauseTitle}
                </button>
              );
            })}
          </div>

          {activeDiff && (
            <div className="space-y-4">
              {/* Meaning Shift Alert */}
              <div className="rounded-xl border border-amber-200 bg-amber-50/75 px-5 py-4 flex items-start gap-3">
                <AlertTriangle className="h-5 w-5 text-[#F59E0B] shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-sm font-semibold text-[#0F172A]">
                    {activeDiff.meaningShiftTitle}
                  </h3>
                  <p className="text-[13.5px] text-slate-700 leading-relaxed mt-1">
                    {activeDiff.meaningShiftExplanation}
                  </p>
                </div>
              </div>

              {/* Side-by-Side Comparison */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
                  <div className="px-5 py-3 border-b border-slate-100 bg-slate-50 flex items-center justify-between">
                    <span className="text-xs font-semibold text-red-700">
                      Original Draft
                    </span>
                    <span className="text-[11px] font-mono text-slate-500">
                      {activeDiff.draftDateOriginal}
                    </span>
                  </div>
                  <p className="p-5 font-legal text-[13.5px] leading-[1.8] text-slate-700">
                    {activeDiff.originalParagraph}
                  </p>
                </div>

                <div className="rounded-xl border border-emerald-200 bg-white overflow-hidden">
                  <div className="px-5 py-3 border-b border-emerald-100 bg-emerald-50/50 flex items-center justify-between">
                    <span className="text-xs font-semibold text-emerald-800">
                      Revised Draft
                    </span>
                    <span className="text-[11px] font-mono text-emerald-700">
                      {activeDiff.draftDateRevised}
                    </span>
                  </div>
                  <p className="p-5 font-legal text-[13.5px] leading-[1.8] text-[#0F172A]">
                    {activeDiff.revisedParagraph}
                  </p>
                </div>
              </div>

              {/* Unified Inline Redline Strip */}
              <div className="rounded-xl border border-slate-200 bg-white p-5">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="text-xs font-semibold text-[#0F172A]">
                    Unified Inline Redline View
                  </span>
                  <button
                    type="button"
                    onClick={() => onJumpToClause(activeDiff.clauseId)}
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#0F172A] hover:underline"
                  >
                    <span>Jump to §{activeDiff.sectionNumber} in document</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
                <p className="font-legal text-[13.5px] leading-[1.9] text-slate-800">
                  {activeDiff.tokens.map((tok, idx) => {
                    if (tok.type === 'removed') {
                      return (
                        <del
                          key={idx}
                          className="bg-red-100/90 text-red-900 line-through decoration-red-500/70 px-0.5 rounded-[2px]"
                        >
                          {tok.text}
                        </del>
                      );
                    }
                    if (tok.type === 'added') {
                      return (
                        <ins
                          key={idx}
                          className="bg-emerald-100/90 text-emerald-950 no-underline font-medium px-0.5 rounded-[2px]"
                        >
                          {tok.text}
                        </ins>
                      );
                    }
                    return <span key={idx}>{tok.text}</span>;
                  })}
                </p>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
