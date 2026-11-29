export type ScreenId =
  | 'dashboard'
  | 'content'
  | 'bulk-upload'
  | 'pipeline'
  | 'studio'
  | 'scholars'
  | 'users'
  | 'analytics'
  | 'payments'
  | 'communications';

export type TransitionType = 'none' | 'push' | 'slide_up';

export type Language = 'EN' | 'BN';

export interface ApprovalItem {
  id: string;
  title: string;
  requester: string;
  priority: 'critical' | 'normal' | 'low';
  dotColor: 'tertiary' | 'primary' | 'secondary';
  status: 'pending' | 'approved' | 'rejected';
}

export interface ActivityItem {
  id: string;
  actor: string;
  action: string;
  time: string;
  department: string;
  icon: 'person_add' | 'video_library' | 'verified_user';
  verified?: boolean;
}

export interface ContentAsset {
  id: string;
  title: string;
  titleBn?: string;
  format: 'MP4 Video' | 'PDF Document' | 'Note Asset';
  size: string;
  durationOrPages?: string;
  category: 'Science' | 'Tech' | 'Business' | 'Humanities';
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced' | 'General';
  status: 'Published' | 'Draft' | 'Pending Review' | 'Archived';
  author: string;
  authorInitials: string;
  authorAvatar?: string;
  modified: string;
  thumbnail?: string;
  type: 'video' | 'document' | 'note';
}

export interface BatchFileItem {
  id: string;
  fileName: string;
  type: 'Video' | 'Document' | 'Image';
  targetField: string;
  aiTags: string[];
  status: 'Ready' | 'Mapping...';
  size: string;
}

export interface ScholarRecord {
  id: string;
  name: string;
  nameBn: string;
  orcid: string;
  institution: string;
  chair: string;
  domains: string[];
  status: 'Verified Faculty' | 'Pending Review' | 'Tenured Fellow' | 'Audit Flagged';
  corpusPrimary: string;
  corpusSecondary: string;
  reach: string;
  rating: string;
  avatar?: string;
  initials: string;
  isPro?: boolean;
}

export interface UrgentCandidate {
  id: string;
  initials: string;
  name: string;
  affiliation: string;
  timeAgo: string;
  checks: { icon: 'task' | 'check' | 'warning' | 'menu_book' | 'verified'; text: string; tone: 'neutral' | 'success' | 'warning' }[];
  status: 'pending' | 'approved' | 'rejected' | 'info_requested';
}

export interface LearnerUser {
  id: string;
  name: string;
  initials: string;
  avatar?: string;
  emailMasked: string;
  status: 'Active' | 'Idle' | 'Suspended';
  plan: 'Premium' | 'Free';
  role: 'Learner' | 'Mentor' | 'Moderator';
}

export interface AuditLogEntry {
  id: string;
  timeLabel: string;
  user: string;
  device: 'MacOS' | 'iOS' | 'Linux' | 'Windows';
  ip: string;
  outcome: 'Success' | 'Info' | 'Failed';
  failCount?: number;
  locked?: boolean;
}

export interface TransactionRecord {
  id: string;
  recipient: string;
  initials: string;
  avatar?: string;
  accountMasked: string;
  accountFull: string;
  method: string;
  amount: number;
  securityStatus: 'SECURE' | 'ENCRYPTED' | 'PROCESSING';
  complianceNote?: string;
  timestamp: string;
}

export interface BroadcastRecord {
  id: string;
  title: string;
  subtitle: string;
  date: string;
  time: string;
  audience: 'Global' | 'Scholars' | 'Subscribers' | 'All Active Users' | 'Scholars Only' | 'Premium Subscribers' | 'Inactive (30+ days)';
  channel: 'In-App' | 'Email';
  openRate: number;
  deliveredText: string;
  icon: 'campaign' | 'star' | 'drafts';
}
