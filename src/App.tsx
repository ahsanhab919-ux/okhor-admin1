import React, { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';
import {
  ActivityItem,
  ApprovalItem,
  AuditLogEntry,
  BatchFileItem,
  BroadcastRecord,
  ContentAsset,
  Language,
  LearnerUser,
  ScholarRecord,
  ScreenId,
  TransactionRecord,
  TransitionType,
  UrgentCandidate,
} from './types';
import {
  INITIAL_ACTIVITY,
  INITIAL_APPROVALS,
  INITIAL_AUDIT_LOGS,
  INITIAL_BATCH_FILES,
  INITIAL_BROADCASTS,
  INITIAL_CONTENT_ASSETS,
  INITIAL_SCHOLARS,
  INITIAL_TRANSACTIONS,
  INITIAL_URGENT_CANDIDATES,
  INITIAL_USERS,
  IMAGES,
} from './data/mockData';
import { AdminShell } from './components/AdminShell';
import { DashboardScreen } from './screens/DashboardScreen';
import { BulkUploadScreen } from './screens/BulkUploadScreen';
import { PipelineScreen } from './screens/PipelineScreen';
import { ContentScreen } from './screens/ContentScreen';
import { StudioScreen } from './screens/StudioScreen';
import { AnalyticsScreen } from './screens/AnalyticsScreen';
import { PaymentsScreen } from './screens/PaymentsScreen';
import { CommunicationsScreen } from './screens/CommunicationsScreen';
import { UsersScreen } from './screens/UsersScreen';
import { ScholarsScreen } from './screens/ScholarsScreen';

export function App() {
  const [activeScreen, setActiveScreen] = useState<ScreenId>('dashboard');
  const [transitionType, setTransitionType] = useState<TransitionType>('none');
  const [language, setLanguage] = useState<Language>('EN');
  const [toast, setToast] = useState<string | null>(null);

  // Shared Domain State across all 10 screens
  const [approvals, setApprovals] = useState<ApprovalItem[]>(INITIAL_APPROVALS);
  const [activities, setActivities] = useState<ActivityItem[]>(INITIAL_ACTIVITY);
  const [contentAssets, setContentAssets] = useState<ContentAsset[]>(INITIAL_CONTENT_ASSETS);
  const [batchFiles, setBatchFiles] = useState<BatchFileItem[]>(INITIAL_BATCH_FILES);
  const [scholars, setScholars] = useState<ScholarRecord[]>(INITIAL_SCHOLARS);
  const [urgentQueue, setUrgentQueue] = useState<UrgentCandidate[]>(INITIAL_URGENT_CANDIDATES);
  const [users, setUsers] = useState<LearnerUser[]>(INITIAL_USERS);
  const [auditLogs, setAuditLogs] = useState<AuditLogEntry[]>(INITIAL_AUDIT_LOGS);
  const [transactions, setTransactions] = useState<TransactionRecord[]>(INITIAL_TRANSACTIONS);
  const [broadcasts, setBroadcasts] = useState<BroadcastRecord[]>(INITIAL_BROADCASTS);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 3200);
    return () => clearTimeout(timer);
  }, [toast]);

  const notify = useCallback((message: string) => {
    setToast(message);
  }, []);

  const navigate = useCallback((screen: ScreenId, transition: TransitionType = 'none') => {
    setTransitionType(transition);
    setActiveScreen(screen);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  const handleResolveApproval = (id: string, decision: 'approved' | 'rejected') => {
    const target = approvals.find((a) => a.id === id);
    setApprovals((prev) =>
      prev.map((a) => (a.id === id ? { ...a, status: decision } : a))
    );
    if (target) {
      setActivities((prev) => [
        {
          id: `act-${Date.now()}`,
          actor: target.title,
          action: decision === 'approved' ? 'was approved by Admin.' : 'was declined by Admin.',
          time: 'Just now',
          department: 'Admin Approval',
          icon: 'verified_user',
          verified: decision === 'approved',
        },
        ...prev,
      ]);
      notify(`${decision === 'approved' ? 'Approved' : 'Rejected'}: ${target.title}`);
    }
  };

  const handleUpdateAssetStatus = (id: string, status: ContentAsset['status']) => {
    setContentAssets((prev) => prev.map((item) => (item.id === id ? { ...item, status } : item)));
  };

  const handlePublishBatch = () => {
    const readyItems = batchFiles.filter((f) => f.status === 'Ready');
    if (readyItems.length > 0) {
      const mappedAssets: ContentAsset[] = readyItems.map((file, idx) => ({
        id: `CNT-${Math.floor(3000 + Math.random() * 900) + idx}`,
        title: file.fileName.replace(/\.[^/.]+$/, '').replace(/_/g, ' '),
        format:
          file.type === 'Video'
            ? 'MP4 Video'
            : file.type === 'Document'
            ? 'PDF Document'
            : 'Note Asset',
        size: file.size,
        category: 'Science',
        difficulty: 'Intermediate',
        status: 'Published',
        author: 'Admin Batch',
        authorInitials: 'AB',
        authorAvatar: IMAGES.adminProfile,
        modified: 'Just now',
        type: file.type === 'Video' ? 'video' : file.type === 'Document' ? 'document' : 'note',
      }));
      setContentAssets((prev) => [...mappedAssets, ...prev]);
      notify(`Published ${mappedAssets.length} batch asset(s) to Content Library`);
    } else {
      notify('Opened Content Library for review');
    }
  };

  const handleVerifyScholar = (id: string) => {
    const scholar = scholars.find((s) => s.id === id);
    setScholars((prev) =>
      prev.map((s) => (s.id === id ? { ...s, status: 'Verified Faculty', isPro: true } : s))
    );
    if (scholar) {
      notify(`Verified faculty status for ${scholar.name}`);
    }
  };

  const handleResolveUrgent = (
    id: string,
    action: 'approved' | 'rejected' | 'info_requested'
  ) => {
    const cand = urgentQueue.find((c) => c.id === id);
    setUrgentQueue((prev) => prev.map((c) => (c.id === id ? { ...c, status: action } : c)));
    if (action === 'approved' && cand) {
      setScholars((prev) =>
        prev.map((s) =>
          s.name === cand.name ? { ...s, status: 'Verified Faculty', isPro: true } : s
        )
      );
      notify(`Approved faculty application for ${cand.name}`);
    } else if (cand) {
      notify(
        action === 'info_requested'
          ? `Requested additional credentials from ${cand.name}`
          : `Declined application for ${cand.name}`
      );
    }
  };

  const handleToggleSuspend = (id: string) => {
    const target = users.find((u) => u.id === id);
    setUsers((prev) =>
      prev.map((u) =>
        u.id === id
          ? { ...u, status: u.status === 'Suspended' ? 'Active' : 'Suspended' }
          : u
      )
    );
    if (target) {
      notify(
        target.status === 'Suspended'
          ? `Reactivated learner ${target.name}`
          : `Suspended learner ${target.name}`
      );
    }
  };

  const handleToggleIpLock = (id: string) => {
    setAuditLogs((prev) =>
      prev.map((a) => (a.id === id ? { ...a, locked: !a.locked } : a))
    );
    notify('Security IP lock status updated');
  };

  const motionProps =
    transitionType === 'slide_up'
      ? {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          exit: { opacity: 0, y: -10 },
          transition: { duration: 0.2, ease: [0.16, 1, 0.3, 1] as const },
        }
      : transitionType === 'push'
      ? {
          initial: { opacity: 0, x: 18 },
          animate: { opacity: 1, x: 0 },
          exit: { opacity: 0, x: -12 },
          transition: { duration: 0.18, ease: [0.16, 1, 0.3, 1] as const },
        }
      : {
          initial: { opacity: 0.96 },
          animate: { opacity: 1 },
          exit: { opacity: 0.96 },
          transition: { duration: 0.12 },
        };

  const renderScreen = () => {
    switch (activeScreen) {
      case 'dashboard':
        return (
          <DashboardScreen
            onNavigate={navigate}
            onNotify={notify}
            language={language}
            approvals={approvals}
            onResolveApproval={handleResolveApproval}
            activities={activities}
          />
        );
      case 'bulk-upload':
        return (
          <BulkUploadScreen
            onNavigate={navigate}
            onNotify={notify}
            batchFiles={batchFiles}
            onAddBatchFiles={(files) => setBatchFiles((prev) => [...files, ...prev])}
            onUpdateTargetField={(id, field) =>
              setBatchFiles((prev) =>
                prev.map((f) => (f.id === id ? { ...f, targetField: field } : f))
              )
            }
            onAutoMapAll={() => {
              setBatchFiles((prev) => prev.map((f) => ({ ...f, status: 'Ready' })));
              notify('All batch fields auto-mapped and validated');
            }}
            onDiscardBatch={() => {
              setBatchFiles([]);
              notify('Current upload batch discarded');
            }}
            onPublishBatch={handlePublishBatch}
          />
        );
      case 'pipeline':
        return <PipelineScreen onNavigate={navigate} onNotify={notify} />;
      case 'content':
        return (
          <ContentScreen
            onNavigate={navigate}
            onNotify={notify}
            assets={contentAssets}
            onUpdateAssetStatus={handleUpdateAssetStatus}
          />
        );
      case 'analytics':
        return <AnalyticsScreen onNotify={notify} />;
      case 'payments':
        return (
          <PaymentsScreen
            onNavigate={navigate}
            onNotify={notify}
            transactions={transactions}
            onAddTransaction={(txn) => setTransactions((prev) => [txn, ...prev])}
          />
        );
      case 'communications':
        return (
          <CommunicationsScreen
            onNotify={notify}
            broadcasts={broadcasts}
            onPublishBroadcast={(b) => setBroadcasts((prev) => [b, ...prev])}
          />
        );
      case 'users':
        return (
          <UsersScreen
            onNotify={notify}
            users={users}
            onToggleSuspend={handleToggleSuspend}
            onUpdateRole={(id, role) =>
              setUsers((prev) => prev.map((u) => (u.id === id ? { ...u, role } : u)))
            }
            auditLogs={auditLogs}
            onToggleIpLock={handleToggleIpLock}
          />
        );
      case 'scholars':
        return (
          <ScholarsScreen
            onNotify={notify}
            scholars={scholars}
            onVerifyScholar={handleVerifyScholar}
            onAddScholar={(s) => setScholars((prev) => [s, ...prev])}
            urgentQueue={urgentQueue}
            onResolveUrgent={handleResolveUrgent}
          />
        );
      default:
        return null;
    }
  };

  return (
    <>
      {activeScreen === 'studio' ? (
        <AnimatePresence mode="wait">
          <motion.div key="studio" {...motionProps}>
            <StudioScreen
              onNavigate={navigate}
              onNotify={notify}
              onPublishResearch={(asset) => setContentAssets((prev) => [asset, ...prev])}
            />
          </motion.div>
        </AnimatePresence>
      ) : (
        <AdminShell
          activeScreen={activeScreen}
          onNavigate={navigate}
          language={language}
          onToggleLanguage={() => {
            setLanguage((l) => (l === 'EN' ? 'BN' : 'EN'));
            notify(`Interface switched to ${language === 'EN' ? 'Bangla (BN)' : 'English (EN)'}`);
          }}
          onNotify={notify}
          unreadNotifications={approvals.filter((a) => a.status === 'pending').length}
        >
          <AnimatePresence mode="wait">
            <motion.div key={activeScreen} {...motionProps} className="min-h-full">
              {renderScreen()}
            </motion.div>
          </AnimatePresence>
        </AdminShell>
      )}

      {/* Global Toast Feedback */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.18 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[60] bg-[#1c2026] border border-[#adc6ff]/40 text-white px-4 py-3 rounded-xl shadow-2xl flex items-center gap-3 max-w-md"
          >
            <CheckCircle2 className="w-4 h-4 text-[#adc6ff] shrink-0" />
            <span className="text-xs font-semibold">{toast}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default App;
