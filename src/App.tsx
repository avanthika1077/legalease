import { useCallback, useRef, useState } from 'react';
import { DEFAULT_CONTRACT } from './data/contracts';
import type {
  ClauseItem,
  ContractDocument,
  ExplanationTone,
  ViewState,
  WorkspaceTab,
} from './types/contract';
import { LoginView } from './components/LoginView';
import { UploadView } from './components/UploadView';
import { WorkspaceView } from './components/WorkspaceView';
import { ExportSummaryView } from './components/ExportSummaryView';
import { RedlineModal } from './components/RedlineModal';
import { PrivacyPolicyModal } from './components/PrivacyPolicyModal';
import { Toast, type ToastMessage } from './components/Toast';

export default function App() {
  const [view, setView] = useState<ViewState>('login');
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [contract, setContract] = useState<ContractDocument>(DEFAULT_CONTRACT);
  const [activeTab, setActiveTab] = useState<WorkspaceTab>('evidence');
  const [tone, setTone] = useState<ExplanationTone>('plain');
  const [selectedClauseId, setSelectedClauseId] = useState<string | null>(
    DEFAULT_CONTRACT.clauses[2]?.id ?? DEFAULT_CONTRACT.clauses[0]?.id ?? null
  );
  const [acceptedRedlineIds, setAcceptedRedlineIds] = useState<string[]>([]);
  const [redlineModalClause, setRedlineModalClause] = useState<ClauseItem | null>(null);
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [toast, setToast] = useState<ToastMessage | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const notify = useCallback(
    (message: string, toneKind: 'success' | 'info' | 'warning' = 'success') => {
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
      setToast({ id: Date.now(), message, tone: toneKind });
      toastTimerRef.current = window.setTimeout(() => {
        setToast(null);
      }, 3200);
    },
    []
  );

  const handleAuthenticate = (email: string) => {
    setUserEmail(email);
    setView('upload');
    notify(`Signed in as ${email}.`, 'success');
  };

  const handleTryDemo = () => {
    setUserEmail('Demo Session');
    setView('upload');
    notify('Entered private live demo session.', 'info');
  };

  const handleSignOut = () => {
    setUserEmail(null);
    setAcceptedRedlineIds([]);
    setRedlineModalClause(null);
    setView('login');
  };

  const handleAnalysisComplete = useCallback(
    (doc: ContractDocument) => {
      setContract(doc);
      const firstRisky = doc.clauses.find((c) => c.risk === 'high') ?? doc.clauses[0];
      setSelectedClauseId(firstRisky?.id ?? null);
      setAcceptedRedlineIds([]);
      setActiveTab('evidence');
      setView('workspace');
      notify(`Analysis complete — ${doc.clauses.length} clauses indexed.`, 'success');
    },
    [notify]
  );

  const handleToggleAcceptRedline = (clauseId: string) => {
    setAcceptedRedlineIds((prev) => {
      const exists = prev.includes(clauseId);
      if (exists) {
        notify('Removed redline from export bundle.', 'info');
        return prev.filter((id) => id !== clauseId);
      }
      notify('Redline saved to export bundle.', 'success');
      return [...prev, clauseId];
    });
  };

  const handlePermanentDelete = () => {
    setAcceptedRedlineIds([]);
    setRedlineModalClause(null);
    setSelectedClauseId(null);
    setContract(DEFAULT_CONTRACT);
    setActiveTab('evidence');
    setView('upload');
    notify('Document and drafted redlines permanently deleted from session.', 'warning');
  };

  return (
    <>
      {view === 'login' && (
        <LoginView
          onAuthenticate={handleAuthenticate}
          onTryDemo={handleTryDemo}
        />
      )}

      {view === 'upload' && (
        <UploadView
          userEmail={userEmail}
          onSignOut={handleSignOut}
          onAnalysisComplete={handleAnalysisComplete}
        />
      )}

      {view === 'workspace' && (
        <WorkspaceView
          contract={contract}
          activeTab={activeTab}
          onChangeTab={setActiveTab}
          tone={tone}
          onChangeTone={setTone}
          selectedClauseId={selectedClauseId}
          onSelectClause={setSelectedClauseId}
          acceptedRedlineIds={acceptedRedlineIds}
          onOpenRedline={setRedlineModalClause}
          onFinalizeExport={() => setView('export')}
          onBackToUpload={() => setView('upload')}
          onNotify={notify}
        />
      )}

      {view === 'export' && (
        <ExportSummaryView
          contract={contract}
          acceptedRedlineIds={acceptedRedlineIds}
          onReturnToWorkspace={() => setView('workspace')}
          onAnalyzeAnother={() => setView('upload')}
          onPermanentDelete={handlePermanentDelete}
          onOpenPrivacy={() => setPrivacyOpen(true)}
          onNotify={notify}
        />
      )}

      <RedlineModal
        clause={redlineModalClause}
        isAccepted={
          redlineModalClause ? acceptedRedlineIds.includes(redlineModalClause.id) : false
        }
        onClose={() => setRedlineModalClause(null)}
        onToggleAccept={handleToggleAcceptRedline}
        onNotify={notify}
      />

      <PrivacyPolicyModal
        isOpen={privacyOpen}
        onClose={() => setPrivacyOpen(false)}
      />

      <Toast toast={toast} onDismiss={() => setToast(null)} />
    </>
  );
}
