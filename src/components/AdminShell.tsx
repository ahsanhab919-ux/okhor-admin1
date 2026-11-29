import React, { useMemo, useState } from 'react';
import {
  LayoutDashboard,
  FileText,
  UploadCloud,
  GitBranch,
  Film,
  GraduationCap,
  Users,
  BookOpen,
  BarChart3,
  CreditCard,
  Settings,
  HelpCircle,
  LogOut,
  PlusCircle,
  Search,
  Globe,
  Bell,
  Menu,
  X,
  Check,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { Language, ScreenId, TransitionType } from '../types';
import { IMAGES } from '../data/mockData';
import { SafeImage } from './SafeImage';

interface AdminShellProps {
  activeScreen: ScreenId;
  onNavigate: (screen: ScreenId, transition?: TransitionType) => void;
  language: Language;
  onToggleLanguage: () => void;
  onNotify: (message: string) => void;
  unreadNotifications?: number;
  children: React.ReactNode;
}

type ModalType = 'curriculum' | 'settings' | 'support' | 'signout' | null;

const QUICK_SEARCH_ROUTES: { screen: ScreenId; label: string; keywords: string }[] = [
  { screen: 'dashboard', label: 'Dashboard Overview', keywords: 'kpi overview activity approvals' },
  { screen: 'content', label: 'Content Library', keywords: 'quantum microeconomics cybersecurity draft published' },
  { screen: 'bulk-upload', label: 'Bulk Upload & Ingestion', keywords: 'csv batch upload video pdf' },
  { screen: 'pipeline', label: 'AI Content Pipeline', keywords: 'notes script quiz ancient scripts' },
  { screen: 'studio', label: 'Content Creator Studio', keywords: 'scholar os video studio research publish' },
  { screen: 'scholars', label: 'Scholar Management', keywords: 'faculty orcid arnab sen arshad khan elena vance' },
  { screen: 'users', label: 'User Management', keywords: 'learners audit log james stewart sarah ahmed' },
  { screen: 'analytics', label: 'Analytics & Insights', keywords: 'retention churn conversion cohorts latency' },
  { screen: 'payments', label: 'Payments & Revenue', keywords: 'payouts swift transactions masking' },
  { screen: 'communications', label: 'Communications & Broadcasts', keywords: 'notifications announcements broadcast' },
];

export const AdminShell: React.FC<AdminShellProps> = ({
  activeScreen,
  onNavigate,
  language,
  onToggleLanguage,
  onNotify,
  unreadNotifications = 2,
  children,
}) => {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const [activeModal, setActiveModal] = useState<ModalType>(null);
  const [autoTranslateDefault, setAutoTranslateDefault] = useState(true);
  const [strictMasking, setStrictMasking] = useState(true);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return QUICK_SEARCH_ROUTES.filter(
      (item) => item.label.toLowerCase().includes(q) || item.keywords.includes(q)
    ).slice(0, 5);
  }, [searchQuery]);

  const navItems: {
    id: string;
    label: string;
    labelBn: string;
    screen?: ScreenId;
    dataPath: string;
    icon: React.FC<{ className?: string }>;
    modal?: ModalType;
  }[] = [
    { id: 'dashboard', label: 'Dashboard', labelBn: 'ড্যাশবোর্ড', screen: 'dashboard', dataPath: 'dashboard', icon: LayoutDashboard },
    { id: 'content', label: 'Content', labelBn: 'কন্টেন্ট', screen: 'content', dataPath: 'content', icon: FileText },
    { id: 'bulk-upload', label: 'Bulk Upload', labelBn: 'বাল্ক আপলোড', screen: 'bulk-upload', dataPath: 'bulk-upload', icon: UploadCloud },
    { id: 'pipeline', label: 'Pipeline', labelBn: 'পাইপলাইন', screen: 'pipeline', dataPath: 'pipeline', icon: GitBranch },
    { id: 'video-studio', label: 'Video Studio', labelBn: 'ভিডিও স্টুডিও', screen: 'studio', dataPath: 'video-studio', icon: Film },
    { id: 'scholars', label: 'Scholars', labelBn: 'গবেষকবৃন্দ', screen: 'scholars', dataPath: 'scholars', icon: GraduationCap },
    { id: 'users', label: 'Users', labelBn: 'ব্যবহারকারী', screen: 'users', dataPath: 'users', icon: Users },
    { id: 'curriculum', label: 'Curriculum', labelBn: 'পাঠ্যক্রম', dataPath: 'curriculum', icon: BookOpen, modal: 'curriculum' },
    { id: 'analytics', label: 'Analytics', labelBn: 'বিশ্লেষণ', screen: 'analytics', dataPath: 'analytics', icon: BarChart3 },
    { id: 'payments', label: 'Payments', labelBn: 'পেমেন্ট', screen: 'payments', dataPath: 'payments', icon: CreditCard },
    { id: 'communications', label: 'Communications', labelBn: 'যোগাযোগ', screen: 'communications', dataPath: 'communications', icon: Bell },
    { id: 'settings', label: 'Settings', labelBn: 'সেটিংস', dataPath: 'settings', icon: Settings, modal: 'settings' },
  ];

  const handleNavClick = (item: (typeof navItems)[number], e: React.MouseEvent) => {
    e.preventDefault();
    setMobileNavOpen(false);
    if (item.screen) {
      onNavigate(item.screen, 'none');
    } else if (item.modal) {
      setActiveModal(item.modal);
    }
  };

  const sidebarContent = (
    <>
      <div className="px-6 mb-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg technical-gradient flex items-center justify-center shadow-lg shadow-[#4d8eff]/20 shrink-0">
            <BookOpen className="w-5 h-5 text-[#00285d]" />
          </div>
          <div>
            <h1 className="text-lg font-extrabold text-white leading-tight font-headline">
              Okkhor Admin
            </h1>
            <p className="text-[10px] text-[#c2c6d6]/70 tracking-widest uppercase font-semibold">
              {language === 'BN' ? 'অক্ষর এআই কোর' : 'Enterprise Management'}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setMobileNavOpen(false)}
          className="lg:hidden p-1.5 text-[#c2c6d6] hover:text-white rounded-lg"
          aria-label="Close navigation"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <nav className="flex-1 space-y-1 px-2 overflow-y-auto custom-scrollbar">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = item.screen === activeScreen;
          return (
            <a
              key={item.id}
              href={`#${item.dataPath}`}
              data-path={item.dataPath}
              aria-current={isActive ? 'page' : undefined}
              onClick={(e) => handleNavClick(item, e)}
              className={`flex items-center gap-3 px-4 py-2.5 rounded-lg transition-all duration-200 group text-sm font-semibold whitespace-nowrap ${
                isActive
                  ? 'bg-[#1c2026] text-[#3B82F6]'
                  : 'text-[#c2c6d6] hover:bg-[#1c2026]/60 hover:text-white'
              }`}
            >
              <Icon
                className={`w-[18px] h-[18px] shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 ${
                  isActive ? 'text-[#3B82F6]' : 'text-[#8c909f] group-hover:text-white'
                }`}
              />
              <span>{language === 'BN' ? item.labelBn : item.label}</span>
            </a>
          );
        })}
      </nav>

      <div className="px-4 pt-4 pb-2 space-y-1 mt-auto border-t border-[#1c2026]">
        <button
          type="button"
          onClick={() => {
            setMobileNavOpen(false);
            onNavigate('pipeline', 'slide_up');
          }}
          className="w-full flex items-center justify-center gap-2 py-2.5 mb-3 technical-gradient text-[#00285d] rounded-lg font-bold text-sm shadow-lg shadow-[#4d8eff]/15 hover:brightness-105 active:scale-95 transition-all cursor-pointer whitespace-nowrap"
        >
          <PlusCircle className="w-4 h-4" />
          <span>New Pipeline</span>
        </button>
        <a
          href="#support"
          onClick={(e) => {
            e.preventDefault();
            setMobileNavOpen(false);
            setActiveModal('support');
          }}
          className="flex items-center gap-3 px-4 py-2 text-[#c2c6d6] hover:text-white rounded-lg hover:bg-[#1c2026]/40 transition-colors text-xs font-medium"
        >
          <HelpCircle className="w-4 h-4" />
          <span>Support</span>
        </a>
        <a
          href="#signout"
          onClick={(e) => {
            e.preventDefault();
            setMobileNavOpen(false);
            setActiveModal('signout');
          }}
          className="flex items-center gap-3 px-4 py-2 text-[#c2c6d6] hover:text-[#ffb4ab] rounded-lg hover:bg-[#93000a]/20 transition-colors text-xs font-medium"
        >
          <LogOut className="w-4 h-4" />
          <span>Sign Out</span>
        </a>
      </div>
    </>
  );

  return (
    <div className="min-h-screen bg-[#0a0e14] text-[#dfe2eb] flex">
      {/* Desktop Fixed Sidebar */}
      <aside className="hidden lg:flex h-screen w-64 fixed left-0 top-0 bg-[#0a0e14] border-r border-[#1c2026] shadow-2xl shadow-black/50 z-50 flex-col py-4">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer Sidebar */}
      {mobileNavOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setMobileNavOpen(false)}
          />
          <aside className="relative w-64 max-w-[80vw] h-full bg-[#0a0e14] border-r border-[#1c2026] flex flex-col py-4 z-10">
            {sidebarContent}
          </aside>
        </div>
      )}

      {/* Main Content Wrapper */}
      <div className="flex-1 lg:ml-64 min-h-screen flex flex-col bg-[#10141a] min-w-0">
        {/* Sticky TopAppBar */}
        <header className="w-full h-16 sticky top-0 z-40 flex items-center justify-between px-4 sm:px-8 bg-[#10141a]/95 backdrop-blur-md border-b border-[#424754]/20 gap-4">
          <div className="flex items-center gap-4 sm:gap-6 min-w-0">
            <button
              type="button"
              onClick={() => setMobileNavOpen(true)}
              className="lg:hidden p-2 text-[#c2c6d6] hover:bg-[#31353c] rounded-lg"
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5" />
            </button>

            <div className="relative">
              <Search className="w-4 h-4 text-[#8c909f] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setSearchFocused(true)}
                onBlur={() => setTimeout(() => setSearchFocused(false), 180)}
                placeholder="Search platform analytics, scholars..."
                className="bg-[#262a31] border border-transparent focus:border-[#adc6ff]/40 rounded-full pl-9 pr-4 py-1.5 w-48 sm:w-64 md:w-72 text-sm text-[#dfe2eb] placeholder:text-[#8c909f] focus:outline-none focus:ring-2 focus:ring-[#adc6ff]/20 transition-all"
              />
              {searchFocused && searchResults.length > 0 && (
                <div className="absolute left-0 mt-2 w-72 bg-[#1c2026] border border-[#424754]/40 rounded-xl shadow-2xl overflow-hidden z-50">
                  <div className="px-3 py-2 text-[10px] font-bold uppercase tracking-wider text-[#8c909f] border-b border-[#424754]/20">
                    Quick Jump
                  </div>
                  {searchResults.map((res) => (
                    <button
                      key={res.screen}
                      type="button"
                      onMouseDown={() => {
                        onNavigate(res.screen, 'push');
                        setSearchQuery('');
                      }}
                      className="w-full text-left px-4 py-2.5 text-sm text-[#dfe2eb] hover:bg-[#262a31] flex items-center justify-between transition-colors"
                    >
                      <span>{res.label}</span>
                      <span className="text-[11px] font-mono text-[#adc6ff]">Open</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
              <a
                href="#dashboard"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('dashboard', 'none');
                }}
                className={`pb-1 transition-colors whitespace-nowrap shrink-0 ${
                  activeScreen === 'dashboard'
                    ? 'text-[#3B82F6] border-b-2 border-[#3B82F6]'
                    : 'text-[#c2c6d6] hover:text-white'
                }`}
              >
                Dashboard
              </a>
              <a
                href="#analytics"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('analytics', 'none');
                }}
                className={`pb-1 transition-colors whitespace-nowrap shrink-0 ${
                  activeScreen === 'analytics'
                    ? 'text-[#3B82F6] border-b-2 border-[#3B82F6]'
                    : 'text-[#c2c6d6] hover:text-white'
                }`}
              >
                Analytics
              </a>
            </nav>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onToggleLanguage}
              title="Toggle English / Bangla UI"
              className="px-2.5 py-1.5 text-xs font-semibold text-[#c2c6d6] hover:bg-[#31353c] rounded-full transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <Globe className="w-4 h-4 text-[#adc6ff]" />
              <span>{language}</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('communications', 'push')}
              aria-label="notifications"
              className={`relative p-2 rounded-full transition-colors cursor-pointer ${
                activeScreen === 'communications'
                  ? 'bg-[#31353c] text-[#adc6ff]'
                  : 'text-[#c2c6d6] hover:bg-[#31353c]'
              }`}
            >
              <Bell className="w-[18px] h-[18px]" />
              <span className="sr-only">notifications</span>
              {unreadNotifications > 0 && (
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#ffb786] rounded-full ring-2 ring-[#10141a]" />
              )}
            </button>

            <div className="h-7 w-px bg-[#424754]/30 hidden sm:block" />

            <button
              type="button"
              onClick={() => setActiveModal('settings')}
              className="flex items-center gap-2.5 text-left rounded-full hover:bg-[#1c2026] py-1 px-1.5 transition-colors cursor-pointer"
            >
              <div className="hidden sm:block text-right">
                <p className="text-white text-xs font-bold leading-tight">Dr. Farhan R.</p>
                <p className="text-[10px] text-[#8c909f]">Super Admin</p>
              </div>
              <SafeImage
                src={IMAGES.adminProfile}
                alt="Admin profile"
                fallbackInitials="FR"
                className="w-9 h-9 rounded-full object-cover border-2 border-[#4d8eff]/40"
              />
            </button>
          </div>
        </header>

        {/* Main Viewport */}
        <main className="flex-1 bg-[#0a0e14] min-w-0">{children}</main>
      </div>

      {/* Curriculum / Settings / Support / Sign Out Modals */}
      {activeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <div className="bg-[#1c2026] border border-[#424754]/40 rounded-xl max-w-lg w-full p-6 shadow-2xl space-y-5">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-extrabold text-white font-headline">
                {activeModal === 'curriculum' && 'Curriculum Architecture'}
                {activeModal === 'settings' && 'Enterprise Admin Settings'}
                {activeModal === 'support' && 'Okkhor Support & Documentation'}
                {activeModal === 'signout' && 'End Admin Session'}
              </h3>
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                className="p-1.5 rounded-lg hover:bg-[#31353c] text-[#8c909f] hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {activeModal === 'curriculum' && (
              <div className="space-y-3 text-sm">
                <p className="text-[#c2c6d6]">
                  Active academic tracks mapped across HSC, Undergraduate, and Postgraduate Bengali/English corpora.
                </p>
                <div className="space-y-2">
                  {[
                    { name: 'Class X Science & Physics', modules: '42 Modules', completion: '94%' },
                    { name: 'Indic Epigraphy & Paleography', modules: '18 Modules', completion: '88%' },
                    { name: 'Computational Bangla NLP', modules: '26 Modules', completion: '76%' },
                  ].map((track) => (
                    <div
                      key={track.name}
                      className="flex items-center justify-between p-3 bg-[#181c22] rounded-lg border border-[#424754]/20"
                    >
                      <div>
                        <p className="font-semibold text-white">{track.name}</p>
                        <p className="text-xs text-[#8c909f] font-mono tabular-nums">{track.modules}</p>
                      </div>
                      <span className="text-xs font-mono font-bold text-[#adc6ff] tabular-nums">
                        {track.completion} Ready
                      </span>
                    </div>
                  ))}
                </div>
                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setActiveModal(null);
                      onNavigate('content', 'push');
                    }}
                    className="px-4 py-2 rounded-lg technical-gradient text-[#00285d] font-bold text-xs"
                  >
                    Open Content Library
                  </button>
                </div>
              </div>
            )}

            {activeModal === 'settings' && (
              <div className="space-y-4 text-sm">
                <div className="flex items-center justify-between p-3 bg-[#181c22] rounded-lg">
                  <div>
                    <p className="font-semibold text-white">Bilingual Auto-Translation</p>
                    <p className="text-xs text-[#8c909f]">Sync English abstracts with Bangla corpus automatically</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setAutoTranslateDefault((v) => !v)}
                    className={`w-11 h-6 rounded-full px-1 flex items-center transition-colors ${
                      autoTranslateDefault ? 'bg-[#4d8eff] justify-end' : 'bg-[#31353c] justify-start'
                    }`}
                  >
                    <span className="w-4 h-4 rounded-full bg-white" />
                  </button>
                </div>

                <div className="flex items-center justify-between p-3 bg-[#181c22] rounded-lg">
                  <div>
                    <p className="font-semibold text-white">PCI-DSS Banking PII Masking</p>
                    <p className="text-xs text-[#8c909f]">Mask scholar IBAN/SWIFT numbers by default</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setStrictMasking((v) => !v)}
                    className={`w-11 h-6 rounded-full px-1 flex items-center transition-colors ${
                      strictMasking ? 'bg-[#4d8eff] justify-end' : 'bg-[#31353c] justify-start'
                    }`}
                  >
                    <span className="w-4 h-4 rounded-full bg-white" />
                  </button>
                </div>

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setActiveModal(null)}
                    className="px-4 py-2 rounded-lg bg-[#262a31] text-white text-xs font-semibold"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveModal(null);
                      onNotify('Platform configuration preferences saved');
                    }}
                    className="px-4 py-2 rounded-lg technical-gradient text-[#00285d] text-xs font-bold flex items-center gap-1.5"
                  >
                    <Check className="w-3.5 h-3.5" />
                    Save Settings
                  </button>
                </div>
              </div>
            )}

            {activeModal === 'support' && (
              <div className="space-y-4 text-sm">
                <div className="p-4 bg-[#181c22] rounded-lg border border-[#424754]/20 flex items-start gap-3">
                  <ShieldCheck className="w-5 h-5 text-[#adc6ff] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-white">Enterprise SLA Priority Desk</p>
                    <p className="text-xs text-[#c2c6d6] mt-1">
                      All scholar verification escalations and payout overrides are logged to the immutable compliance ledger.
                    </p>
                  </div>
                </div>
                <div className="p-4 bg-[#181c22] rounded-lg border border-[#424754]/20 flex items-start gap-3">
                  <Sparkles className="w-5 h-5 text-[#ffb786] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-white">AI Orchestration Guides</p>
                    <p className="text-xs text-[#c2c6d6] mt-1">
                      Need help configuring bulk CSV field mapping or bilingual pipeline prompts? Launch a guided pipeline run anytime.
                    </p>
                  </div>
                </div>
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => {
                      setActiveModal(null);
                      onNotify('Support ticket #OK-9921 created for your session');
                    }}
                    className="px-4 py-2 rounded-lg technical-gradient text-[#00285d] text-xs font-bold"
                  >
                    Open Priority Ticket
                  </button>
                </div>
              </div>
            )}

            {activeModal === 'signout' && (
              <div className="space-y-4 text-sm">
                <p className="text-[#c2c6d6]">
                  Are you sure you want to lock the current Super Admin workspace? Unsaved drafts remain cached locally.
                </p>
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setActiveModal(null)}
                    className="px-4 py-2 rounded-lg bg-[#262a31] text-white text-xs font-semibold"
                  >
                    Stay Signed In
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveModal(null);
                      onNavigate('dashboard', 'none');
                      onNotify('Session refreshed for Dr. Farhan R.');
                    }}
                    className="px-4 py-2 rounded-lg bg-[#93000a] text-[#ffdad6] text-xs font-bold"
                  >
                    Lock &amp; Refresh Session
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
