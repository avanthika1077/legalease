import { useState, type FormEvent } from 'react';
import {
  MessageSquareText,
  ArrowUpRight,
  GitCompare,
  AlertTriangle,
  Send,
  ShieldCheck,
  Loader2,
  AlertCircle,
} from 'lucide-react';
import type {
  ContractDocument,
  ExplanationTone,
  RiskLevel,
  ScenarioItem,
} from '../types/contract';

interface ScenarioSimulatorTabProps {
  contract: ContractDocument;
  tone: ExplanationTone;
  onJumpToClause: (clauseId: string) => void;
}

interface LiveAnswer {
  question: string;
  answer: string;
  riskImplication: RiskLevel;
  citedClauseIds: string[];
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
  const [isAsking, setIsAsking] = useState(false);
  const [liveAnswer, setLiveAnswer] = useState<LiveAnswer | null>(null);
  const [askError, setAskError] = useState<string | null>(null);
  const [selectedDiffId, setSelectedDiffId] = useState<string>(
    contract.versionDiffs[0]?.id ?? ''
  );

  const activeScenario: ScenarioItem | undefined =
    contract.scenarios.find((s) => s.id === selectedScenarioId) ??
    contract.scenarios[0];

  const activeDiff =
    contract.versionDiffs.find((d) => d.id === selectedDiffId) ??
    contract.versionDiffs[0];

  const handleAskCustom = async (e: FormEvent) => {
    e.preventDefault();
    const trimmed = customQuestion.trim();
    if (!trimmed || isAsking) return;

    setAskError(null);
    setLiveAnswer(null);
    setIsAsking(true);

    try {
      const response = await fetch('/api/ask-scenario', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: trimmed,
          contractTitle: contract.title,
          tone,
          clauses: contract.clauses.map((c) => ({
            id: c.id,
            sectionNumber: c.sectionNumber,
            title: c.title,
            risk: c.risk,
            fullText: c.fullText,
          })),
        }),
      });

      const data = (await response.json()) as {
        answer?: string;
        riskImplication?: RiskLevel;
        citedClauseIds?: string[];
        error?: string;
      };

      if (!response.ok) {
        setAskError(
          data.error || 'Unable to analyze this question right now. Please try again.'
        );
        return;
      }

      if (!data.answer) {
        setAskError('No analysis text was returned. Please try again.');
        return;
      }

      setLiveAnswer({
        question: trimmed,
        answer: data.answer,
        riskImplication:
          data.riskImplication === 'high' ||
          data.riskImplication === 'caution' ||
          data.riskImplication === 'safe'
            ? data.riskImplication
            : 'caution',
        citedClauseIds: Array.isArray(data.citedClauseIds) ? data.citedClauseIds : [],
      });
      setCustomQuestion('');
    } catch {
      setAskError('Network error while contacting the analysis server. Please try again.');
    } finally {
      setIsAsking(false);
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
          {/* Guided Q&A Chips + Live Custom Question Input */}
          <div className="lg:col-span-5 space-y-4">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
              <h3 className="text-sm font-semibold text-[#0F172A]">
                Guided Scenario Questions
              </h3>
              <div className="flex flex-col gap-2">
                {contract.scenarios.map((scenario) => {
                  const isActive = !liveAnswer && activeScenario?.id === scenario.id;
                  return (
                    <button
                      key={scenario.id}
                      type="button"
                      onClick={() => {
                        setSelectedScenarioId(scenario.id);
                        setLiveAnswer(null);
                        setAskError(null);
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
                  Ask a custom scenario question
                </label>
                <div className="flex gap-2">
                  <input
                    id="custom-scenario-input"
                    type="text"
                    value={customQuestion}
                    onChange={(e) => setCustomQuestion(e.target.value)}
                    disabled={isAsking}
                    placeholder="e.g. Can they hire my employees?"
                    className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-xs text-[#0F172A] placeholder:text-slate-400 focus:border-[#0F172A] focus:outline-none disabled:opacity-60"
                  />
                  <button
                    type="submit"
                    disabled={isAsking || !customQuestion.trim()}
                    aria-label="Run scenario question"
                    className="px-3 py-2 rounded-lg bg-[#0F172A] text-white hover:bg-[#1E293B] transition-colors shrink-0 disabled:opacity-50"
                  >
                    {isAsking ? (
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    ) : (
                      <Send className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>

          {/* Evidence-Backed Answer Panel */}
          <div className="lg:col-span-7 space-y-4">
            {askError && (
              <div
                role="alert"
                className="rounded-xl border border-red-200 bg-red-50 px-4 py-3.5 flex items-start gap-2.5 text-sm text-red-800"
              >
                <AlertCircle className="h-4.5 w-4.5 text-red-600 shrink-0 mt-0.5" />
                <span>{askError}</span>
              </div>
            )}

            {isAsking ? (
              <div className="rounded-2xl border border-slate-200 bg-white p-8 flex items-center gap-3 text-sm text-slate-600">
                <Loader2 className="h-4.5 w-4.5 animate-spin text-[#0F172A] shrink-0" />
                <span>Checking relevant clauses and drafting a citation-backed answer...</span>
              </div>
            ) : liveAnswer ? (
              <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-100">
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <ShieldCheck className="h-4 w-4 text-emerald-600" />
                    <span>
                      Live citation-backed analysis ·{' '}
                      {tone === 'plain'
                        ? 'Plain English'
                        : tone === 'business'
                        ? 'Business Summary'
                        : 'Legal Analyst'}
                    </span>
                  </div>
                  <span
                    className={`text-xs font-semibold ${
                      liveAnswer.riskImplication === 'high'
                        ? 'text-red-700'
                        : liveAnswer.riskImplication === 'caution'
                        ? 'text-amber-700'
                        : 'text-emerald-700'
                    }`}
                  >
                    {liveAnswer.riskImplication === 'high'
                      ? 'High Exposure Scenario'
                      : liveAnswer.riskImplication === 'caution'
                      ? 'Moderate Caution Scenario'
                      : 'Low Risk Scenario'}
                  </span>
                </div>

                <h3 className="text-lg font-semibold text-[#0F172A]">
                  {liveAnswer.question}
                </h3>

                <p className="text-[15px] leading-relaxed text-slate-700 whitespace-pre-line">
                  {liveAnswer.answer}
                </p>

                <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-2">
                    {liveAnswer.citedClauseIds.map((cid) => {
                      const clause = contract.clauses.find((c) => c.id === cid);
                      if (!clause) return null;
                      return (
                        <button
                          key={cid}
                          type="button"
                          onClick={() => onJumpToClause(cid)}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-slate-50 px-3 py-1.5 text-xs font-medium text-[#0F172A] hover:bg-[#0F172A] hover:text-white hover:border-[#0F172A] transition-colors whitespace-nowrap"
                        >
                          <span className="font-mono">§{clause.sectionNumber}</span>
                          <span>{clause.title}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </button>
                      );
                    })}
                  </div>
                  <button
                    type="button"
                    onClick={() => setLiveAnswer(null)}
                    className="text-xs font-medium text-slate-600 hover:text-[#0F172A] transition-colors whitespace-nowrap"
                  >
                    Back to guided scenarios
                  </button>
                </div>
              </div>
            ) : (
              activeScenario && (
                <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 space-y-5">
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
              )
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
