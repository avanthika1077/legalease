export type ViewState = 'login' | 'upload' | 'workspace' | 'export';

export type WorkspaceTab = 'evidence' | 'radar' | 'obligations' | 'simulator';

export type ExplanationTone = 'plain' | 'business' | 'legal';

export type RiskLevel = 'high' | 'caution' | 'safe';

export type ConfidenceLevel = 'direct_quote' | 'inferred' | 'ambiguous';

export interface JargonTerm {
  term: string;
  contextualMeaning: string;
  plainDefinition: string;
}

export interface RedlineProposal {
  proposedText: string;
  rationale: string;
  emailSubject: string;
  emailBody: string;
  impactSummary: string;
}

export interface ClauseItem {
  id: string;
  sectionNumber: string;
  title: string;
  page: number;
  category: string;
  risk: RiskLevel;
  confidence: ConfidenceLevel;
  confidencePercent: number;
  sourceQuote: string;
  fullText: string;
  summaries: Record<ExplanationTone, string>;
  jargonTerms: JargonTerm[];
  redline?: RedlineProposal;
  isCounterpartyFavored?: boolean;
}

export interface MissingClauseAlert {
  id: string;
  title: string;
  severity: RiskLevel;
  whyItMatters: string;
  recommendedAddition: string;
  emailLine: string;
}

export interface ObligationItem {
  id: string;
  party: 'me' | 'them';
  title: string;
  description: string;
  dueLabel: string;
  isoDate: string;
  sectionNumber: string;
  clauseId: string;
  critical: boolean;
  type: 'payment' | 'deliverable' | 'notice' | 'compliance' | 'renewal';
}

export interface ScenarioItem {
  id: string;
  question: string;
  answers: Record<ExplanationTone, string>;
  riskImplication: RiskLevel;
  citations: {
    clauseId: string;
    sectionNumber: string;
    label: string;
  }[];
  keywords: string[];
}

export interface DiffToken {
  text: string;
  type: 'same' | 'removed' | 'added';
}

export interface VersionDiffItem {
  id: string;
  clauseId: string;
  sectionNumber: string;
  clauseTitle: string;
  meaningShiftTitle: string;
  meaningShiftSeverity: RiskLevel;
  meaningShiftExplanation: string;
  draftDateOriginal: string;
  draftDateRevised: string;
  originalParagraph: string;
  revisedParagraph: string;
  tokens: DiffToken[];
}

export interface ContractDocument {
  id: string;
  shortLabel: string;
  title: string;
  fileName: string;
  fileSize: string;
  pageCount: number;
  uploadedAt: string;
  parties: {
    you: string;
    youRole: string;
    counterparty: string;
    counterpartyRole: string;
  };
  effectiveDate: string;
  termLabel: string;
  governingLaw: string;
  contractValue: string;
  balanceScore: number; // 0 = 100% You favored, 50 = Balanced, 100 = 100% Counterparty favored
  balanceVerdict: string;
  baseGrade: string;
  clauses: ClauseItem[];
  missingClauses: MissingClauseAlert[];
  obligations: ObligationItem[];
  scenarios: ScenarioItem[];
  versionDiffs: VersionDiffItem[];
  preamble: string;
  recitals: string;
  signatureBlock: {
    partyAName: string;
    partyATitle: string;
    partyBName: string;
    partyBTitle: string;
  };
}
