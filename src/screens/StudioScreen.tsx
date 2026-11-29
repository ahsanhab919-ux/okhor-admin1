import React, { useState } from 'react';
import {
  Terminal,
  PlusCircle,
  Home,
  Video,
  Database,
  CreditCard,
  Shield,
  HelpCircle,
  LogOut,
  Bell,
  Settings,
  ShieldCheck,
  Film,
  CloudUpload,
  Languages,
  X,
  Plus,
  Paperclip,
  FileText,
  Table,
  MoreVertical,
  Globe,
  Lock,
  Users,
  Play,
  Menu,
} from 'lucide-react';
import { ContentAsset, ScreenId, TransitionType } from '../types';
import { IMAGES } from '../data/mockData';
import { SafeImage } from '../components/SafeImage';

interface StudioScreenProps {
  onNavigate: (screen: ScreenId, transition?: TransitionType) => void;
  onNotify: (message: string) => void;
  onPublishResearch: (asset: ContentAsset) => void;
}

export const StudioScreen: React.FC<StudioScreenProps> = ({
  onNavigate,
  onNotify,
  onPublishResearch,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [uploadMode, setUploadMode] = useState<'native' | 'youtube'>('native');
  const [youtubeUrl, setYoutubeUrl] = useState('');
  const [selectedVideoName, setSelectedVideoName] = useState<string | null>(null);
  const [titleEn, setTitleEn] = useState('Quantum State Transitions in Graphene Layers');
  const [titleBn, setTitleBn] = useState(
    'গ্রাফিন স্তরে কোয়ান্টাম অবস্থা পরিবর্তন'
  );
  const [abstract, setAbstract] = useState(
    'Experimental analysis of Dirac cone electron mobility and bilayer twist-angle superconductivity under cryogenic magnetic fields.'
  );
  const [tags, setTags] = useState<string[]>(['Physics', 'Quantum Computing']);
  const [newTagInput, setNewTagInput] = useState('');
  const [addingTag, setAddingTag] = useState(false);
  const [paidDownloads, setPaidDownloads] = useState(true);
  const [bundlePrice, setBundlePrice] = useState('49.99');
  const [visibility, setVisibility] = useState<'public' | 'private' | 'org'>('public');
  const [assetsList, setAssetsList] = useState([
    {
      id: 'att-1',
      name: 'Main_Paper_Final.pdf',
      meta: '14.2 MB · Updated 2 mins ago',
      access: 'Paid ($25.00)',
      kind: 'pdf' as const,
    },
    {
      id: 'att-2',
      name: 'Simulation_Data_Set.csv',
      meta: '2.1 GB · Local Copy Only',
      access: 'Free',
      kind: 'csv' as const,
    },
  ]);
  const [previewPlaying, setPreviewPlaying] = useState(false);

  const estimatedEarnings = paidDownloads
    ? Math.max(0, Number(bundlePrice || 0) * 0.85).toFixed(2)
    : '0.00';

  const handleAddTag = () => {
    const clean = newTagInput.trim();
    if (clean && !tags.includes(clean)) {
      setTags((prev) => [...prev, clean]);
    }
    setNewTagInput('');
    setAddingTag(false);
  };

  const handleDiscard = () => {
    setTitleEn('');
    setTitleBn('');
    setAbstract('');
    setSelectedVideoName(null);
    setYoutubeUrl('');
    onNotify('Studio draft cleared');
  };

  const handleReviewAndFinalize = () => {
    const finalTitle = titleEn.trim() || 'Untitled Research Presentation';
    onPublishResearch({
      id: `CNT-${Math.floor(2000 + Math.random() * 900)}`,
      title: finalTitle,
      titleBn: titleBn.trim() || undefined,
      format: 'MP4 Video',
      size: '1.1 GB',
      durationOrPages: '38:20',
      category: 'Science',
      difficulty: 'Advanced',
      status: 'Published',
      author: 'Dr. Farhan R.',
      authorInitials: 'FR',
      authorAvatar: IMAGES.scholarMale,
      modified: 'Just now',
      thumbnail: IMAGES.quantumLab,
      type: 'video',
    });
    onNotify(`Finalized & published "${finalTitle}"`);
    onNavigate('content', 'push');
  };

  const studioSidebar = (
    <>
      <div className="flex items-center gap-3 px-2 mb-4">
        <div className="w-10 h-10 rounded-lg bg-[#4d8eff] flex items-center justify-center shrink-0">
          <Terminal className="w-5 h-5 text-[#00285d]" />
        </div>
        <div>
          <div className="text-lg font-black text-[#adc6ff] tracking-tighter leading-none font-headline">
            Okkhor Scholar
          </div>
          <div className="text-[10px] uppercase tracking-widest text-[#c2c6d6] opacity-75 mt-1">
            Enterprise Creator
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={() => onNavigate('bulk-upload', 'push')}
        className="w-full technical-gradient text-[#00285d] font-bold py-3 rounded-lg flex items-center justify-center gap-2 mb-3 active:scale-95 transition-transform cursor-pointer text-sm"
      >
        <PlusCircle className="w-4 h-4" />
        <span>New Upload</span>
      </button>

      <nav className="flex flex-col gap-1 flex-grow">
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('dashboard', 'none');
          }}
          className="flex items-center gap-3 px-3 py-2.5 text-[#c2c6d6] hover:bg-[#1c2026] hover:text-white transition-all rounded-lg group text-sm font-medium"
        >
          <Home className="w-4 h-4 group-hover:text-[#adc6ff]" />
          <span>Home</span>
        </a>
        <a
          href="#studio"
          onClick={(e) => e.preventDefault()}
          className="flex items-center gap-3 px-3 py-2.5 bg-[#1c2026] text-[#adc6ff] font-bold rounded-lg transition-all text-sm"
        >
          <Video className="w-4 h-4" />
          <span>Content Studio</span>
        </a>
        <a
          href="#vault"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('content', 'push');
          }}
          className="flex items-center gap-3 px-3 py-2.5 text-[#c2c6d6] hover:bg-[#1c2026] hover:text-white transition-all rounded-lg group text-sm font-medium"
        >
          <Database className="w-4 h-4 group-hover:text-[#adc6ff]" />
          <span>Research Vault</span>
        </a>
        <a
          href="#revenue"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('payments', 'none');
          }}
          className="flex items-center gap-3 px-3 py-2.5 text-[#c2c6d6] hover:bg-[#1c2026] hover:text-white transition-all rounded-lg group text-sm font-medium"
        >
          <CreditCard className="w-4 h-4 group-hover:text-[#adc6ff]" />
          <span>Revenue</span>
        </a>
        <a
          href="#permissions"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('users', 'push');
          }}
          className="flex items-center gap-3 px-3 py-2.5 text-[#c2c6d6] hover:bg-[#1c2026] hover:text-white transition-all rounded-lg group text-sm font-medium"
        >
          <Shield className="w-4 h-4 group-hover:text-[#adc6ff]" />
          <span>Permissions</span>
        </a>
        <a
          href="#support"
          onClick={(e) => {
            e.preventDefault();
            onNotify('Scholar Studio support desk notified');
          }}
          className="flex items-center gap-3 px-3 py-2.5 text-[#c2c6d6] hover:bg-[#1c2026] hover:text-white transition-all rounded-lg group text-sm font-medium"
        >
          <HelpCircle className="w-4 h-4 group-hover:text-[#adc6ff]" />
          <span>Support</span>
        </a>
      </nav>

      <div className="mt-auto pt-4 border-t border-[#1c2026]">
        <a
          href="#logout"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('dashboard', 'none');
          }}
          className="flex items-center gap-3 px-3 py-2 text-[#c2c6d6] hover:bg-[#1c2026] rounded-lg text-sm"
        >
          <LogOut className="w-4 h-4" />
          <span>Logout</span>
        </a>
      </div>
    </>
  );

  return (
    <div className="flex min-h-screen bg-[#10141a] text-[#dfe2eb]">
      {/* Studio Sidebar */}
      <aside className="hidden lg:flex bg-[#0a0e14] text-[#adc6ff] font-headline text-sm fixed left-0 top-0 h-screen w-64 flex-col py-6 px-4 gap-4 z-50 border-r border-[#1c2026]">
        {studioSidebar}
      </aside>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="fixed inset-0 bg-black/60" onClick={() => setMobileMenuOpen(false)} />
          <aside className="relative w-64 h-full bg-[#0a0e14] p-4 flex flex-col gap-4 z-10">
            {studioSidebar}
          </aside>
        </div>
      )}

      {/* Main Canvas */}
      <main className="flex-grow lg:ml-64 bg-[#0a0e14] min-h-screen min-w-0">
        {/* Studio TopNavBar */}
        <header className="bg-[#10141a] text-[#adc6ff] font-headline font-semibold tracking-tight sticky top-0 z-40 flex justify-between items-center w-full px-6 py-3 border-b border-[#424754]/20">
          <div className="flex items-center gap-4 sm:gap-8">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-1.5 text-[#c2c6d6] hover:text-white"
              aria-label="Open Studio menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="text-xl font-bold text-[#adc6ff] tracking-tighter whitespace-nowrap">
              Okkhor Scholar OS
            </div>
            <nav className="hidden md:flex gap-6 items-center text-sm">
              <a
                href="#dashboard"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('dashboard', 'none');
                }}
                className="text-[#c2c6d6] hover:text-white transition-colors whitespace-nowrap"
              >
                Dashboard
              </a>
              <a
                href="#studio"
                onClick={(e) => e.preventDefault()}
                className="text-[#adc6ff] border-b-2 border-[#adc6ff] pb-1 whitespace-nowrap"
              >
                Studio
              </a>
              <a
                href="#repository"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('content', 'none');
                }}
                className="text-[#c2c6d6] hover:text-white transition-colors whitespace-nowrap"
              >
                Repository
              </a>
              <a
                href="#monetization"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('payments', 'none');
                }}
                className="text-[#c2c6d6] hover:text-white transition-colors whitespace-nowrap"
              >
                Monetization
              </a>
            </nav>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label="notifications"
              onClick={() => onNavigate('communications', 'push')}
              className="p-2 rounded-full hover:bg-[#31353c] text-[#c2c6d6] hover:text-white transition-colors cursor-pointer"
            >
              <Bell className="w-4 h-4" />
              <span className="sr-only">notifications</span>
            </button>
            <button
              type="button"
              onClick={() => onNotify('Studio encoder preferences: H.265 4K60')}
              className="p-2 rounded-full hover:bg-[#31353c] text-[#c2c6d6] hover:text-white transition-colors cursor-pointer"
              aria-label="Studio settings"
            >
              <Settings className="w-4 h-4" />
            </button>
            <SafeImage
              src={IMAGES.scholarMale}
              alt="Scholar profile avatar"
              fallbackInitials="AS"
              className="w-8 h-8 rounded-full object-cover border-2 border-[#adc6ff]/25"
            />
          </div>
        </header>

        {/* Studio Workspace */}
        <div className="p-6 sm:p-8 max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:justify-between md:items-end gap-4 mb-8">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs mb-2">
                <span className="font-bold text-[#ffb786] uppercase tracking-wider">Secure Vault</span>
                <span className="text-[#8c909f]" aria-hidden="true">·</span>
                <span className="text-[#c2c6d6] flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#adc6ff]" />
                  <span>AES-256 Encryption Active</span>
                </span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white font-headline">
                Publish New Research
              </h1>
            </div>

            <div className="flex gap-3 shrink-0">
              <button
                type="button"
                onClick={handleDiscard}
                className="px-5 py-2.5 rounded-lg bg-[#262a31] text-[#dfe2eb] font-semibold hover:bg-[#31353c] transition-colors border border-[#424754]/20 text-sm cursor-pointer whitespace-nowrap"
              >
                Discard Draft
              </button>
              <button
                type="button"
                onClick={handleReviewAndFinalize}
                className="px-5 py-2.5 rounded-lg bg-[#adc6ff] text-[#00285d] font-bold shadow-lg shadow-[#adc6ff]/15 hover:brightness-105 active:scale-95 transition-all text-sm cursor-pointer whitespace-nowrap"
              >
                Review &amp; Finalize
              </button>
            </div>
          </div>

          <div className="grid grid-cols-12 gap-6">
            {/* Primary Column */}
            <div className="col-span-12 lg:col-span-8 space-y-6">
              {/* Hybrid Media Upload */}
              <section className="bg-[#1c2026] rounded-xl p-6 border border-[#424754]/20">
                <div className="flex flex-wrap justify-between items-center gap-3 mb-6">
                  <h3 className="text-lg font-bold flex items-center gap-2 text-white">
                    <Film className="w-5 h-5 text-[#adc6ff]" />
                    <span>Core Media Asset</span>
                  </h3>
                  <div className="flex bg-[#181c22] p-1 rounded-lg">
                    <button
                      type="button"
                      onClick={() => setUploadMode('native')}
                      className={`px-4 py-1.5 rounded-md text-xs font-bold transition-colors cursor-pointer ${
                        uploadMode === 'native' ? 'bg-[#1c2026] text-[#adc6ff]' : 'text-[#c2c6d6]'
                      }`}
                    >
                      Native Upload
                    </button>
                    <button
                      type="button"
                      onClick={() => setUploadMode('youtube')}
                      className={`px-4 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                        uploadMode === 'youtube' ? 'bg-[#1c2026] text-[#adc6ff] font-bold' : 'text-[#c2c6d6]'
                      }`}
                    >
                      YouTube Link
                    </button>
                  </div>
                </div>

                {uploadMode === 'native' ? (
                  <label className="border-2 border-dashed border-[#424754]/40 rounded-xl p-10 flex flex-col items-center justify-center bg-[#181c22] group cursor-pointer hover:border-[#adc6ff]/50 transition-colors text-center">
                    <input
                      type="file"
                      accept="video/*"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          setSelectedVideoName(file.name);
                          onNotify(`Loaded "${file.name}" into Studio`);
                        }
                      }}
                    />
                    <div className="w-14 h-14 rounded-full bg-[#adc6ff]/10 flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
                      <CloudUpload className="w-7 h-7 text-[#adc6ff]" />
                    </div>
                    <p className="text-white font-semibold mb-1">
                      {selectedVideoName || 'Drag and drop research presentation'}
                    </p>
                    <p className="text-[#c2c6d6] text-sm">MP4, MOV, or WEBM (Max 5GB)</p>
                  </label>
                ) : (
                  <div className="bg-[#181c22] rounded-xl p-6 space-y-3 border border-[#424754]/20">
                    <label className="text-xs font-bold text-[#c2c6d6] uppercase tracking-wider block">
                      YouTube Research Stream URL
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="url"
                        value={youtubeUrl}
                        onChange={(e) => setYoutubeUrl(e.target.value)}
                        placeholder="https://youtube.com/watch?v=..."
                        className="flex-1 bg-[#262a31] rounded-lg px-4 py-2.5 text-sm text-white placeholder:text-[#8c909f] focus:outline-none focus:ring-2 focus:ring-[#adc6ff]/40"
                      />
                      <button
                        type="button"
                        onClick={() => onNotify('YouTube stream metadata synced')}
                        className="px-4 py-2.5 rounded-lg bg-[#4d8eff] text-[#00285d] text-xs font-bold cursor-pointer"
                      >
                        Sync Stream
                      </button>
                    </div>
                  </div>
                )}
              </section>

              {/* Bilingual Metadata Editor */}
              <section className="bg-[#1c2026] rounded-xl p-6 border border-[#424754]/20">
                <h3 className="text-lg font-bold flex items-center gap-2 mb-6 text-white">
                  <Languages className="w-5 h-5 text-[#adc6ff]" />
                  <span>Research Metadata</span>
                </h3>
                <div className="space-y-5">
                  <div className="grid md:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-[#c2c6d6] uppercase tracking-wider block">
                        Research Title (English)
                      </label>
                      <input
                        type="text"
                        value={titleEn}
                        onChange={(e) => setTitleEn(e.target.value)}
                        placeholder="Enter formal English title"
                        className="w-full bg-[#262a31] rounded-lg p-3 text-sm text-white placeholder:text-[#8c909f] focus:outline-none focus:ring-2 focus:ring-[#adc6ff]/40"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-[#c2c6d6] uppercase tracking-wider block">
                        গবেষণার শিরোনাম (Bangla)
                      </label>
                      <input
                        type="text"
                        value={titleBn}
                        onChange={(e) => setTitleBn(e.target.value)}
                        placeholder="বাংলায় গবেষণার নাম লিখুন"
                        className="w-full bg-[#262a31] rounded-lg p-3 text-sm text-white placeholder:text-[#8c909f] focus:outline-none focus:ring-2 focus:ring-[#adc6ff]/40 leading-relaxed"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold text-[#c2c6d6] uppercase tracking-wider block">
                      Abstract / Description
                    </label>
                    <textarea
                      rows={4}
                      value={abstract}
                      onChange={(e) => setAbstract(e.target.value)}
                      placeholder="Briefly explain the impact and scope of this research..."
                      className="w-full bg-[#262a31] rounded-lg p-3 text-sm text-white placeholder:text-[#8c909f] focus:outline-none focus:ring-2 focus:ring-[#adc6ff]/40"
                    />
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    {tags.map((tag) => (
                      <button
                        key={tag}
                        type="button"
                        onClick={() => setTags((prev) => prev.filter((t) => t !== tag))}
                        className="px-3 py-1 rounded-lg bg-[#404a59]/60 text-[#bdc7d9] text-xs font-medium flex items-center gap-1.5 hover:bg-[#404a59] cursor-pointer"
                      >
                        <span>{tag}</span>
                        <X className="w-3 h-3" />
                      </button>
                    ))}
                    {addingTag ? (
                      <div className="flex items-center gap-1.5">
                        <input
                          type="text"
                          value={newTagInput}
                          onChange={(e) => setNewTagInput(e.target.value)}
                          onKeyDown={(e) => e.key === 'Enter' && handleAddTag()}
                          placeholder="Tag name"
                          className="bg-[#262a31] rounded-lg px-2.5 py-1 text-xs text-white w-28 focus:outline-none focus:ring-1 focus:ring-[#adc6ff]"
                          autoFocus
                        />
                        <button
                          type="button"
                          onClick={handleAddTag}
                          className="px-2.5 py-1 rounded-lg bg-[#4d8eff] text-[#00285d] text-xs font-bold cursor-pointer"
                        >
                          Add
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setAddingTag(true)}
                        className="px-3 py-1 rounded-lg border border-[#424754] text-[#8c909f] text-xs font-medium hover:text-[#adc6ff] hover:border-[#adc6ff] transition-colors flex items-center gap-1 cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>Add Tag</span>
                      </button>
                    )}
                  </div>
                </div>
              </section>

              {/* Downloadable Assets */}
              <section className="bg-[#1c2026] rounded-xl p-6 border border-[#424754]/20">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-lg font-bold flex items-center gap-2 text-white">
                    <Paperclip className="w-5 h-5 text-[#adc6ff]" />
                    <span>Downloadable Research Assets</span>
                  </h3>
                  <button
                    type="button"
                    onClick={() => {
                      setAssetsList((prev) => [
                        ...prev,
                        {
                          id: `att-${Date.now()}`,
                          name: `Appendix_Notes_v${prev.length + 1}.pdf`,
                          meta: '3.8 MB · Added just now',
                          access: 'Free',
                          kind: 'pdf',
                        },
                      ]);
                      onNotify('New supplemental asset attached');
                    }}
                    className="text-[#adc6ff] text-sm font-bold hover:underline cursor-pointer"
                  >
                    Add New File
                  </button>
                </div>

                <div className="space-y-3">
                  {assetsList.map((file) => (
                    <div
                      key={file.id}
                      className="flex items-center justify-between p-4 bg-[#181c22] rounded-xl border border-[#424754]/20"
                    >
                      <div className="flex items-center gap-4 min-w-0">
                        <div
                          className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${
                            file.kind === 'pdf' ? 'bg-red-500/10 text-red-400' : 'bg-blue-500/10 text-blue-400'
                          }`}
                        >
                          {file.kind === 'pdf' ? (
                            <FileText className="w-5 h-5" />
                          ) : (
                            <Table className="w-5 h-5" />
                          )}
                        </div>
                        <div className="min-w-0">
                          <p className="font-semibold text-white text-sm truncate">{file.name}</p>
                          <p className="text-xs text-[#c2c6d6] font-mono">{file.meta}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4 shrink-0">
                        <div className="text-right">
                          <p className="text-[10px] text-[#8c909f] uppercase font-bold">Access</p>
                          <p
                            className={`text-sm font-bold font-mono tabular-nums ${
                              file.access === 'Free' ? 'text-[#adc6ff]' : 'text-[#ffb786]'
                            }`}
                          >
                            {file.access}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            setAssetsList((prev) => prev.filter((a) => a.id !== file.id));
                            onNotify(`Removed ${file.name}`);
                          }}
                          className="text-[#8c909f] hover:text-white p-1.5 rounded-lg hover:bg-[#262a31] cursor-pointer"
                          title="Remove attachment"
                        >
                          <MoreVertical className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </div>

            {/* Side Column */}
            <div className="col-span-12 lg:col-span-4 space-y-6">
              {/* Pricing Controls */}
              <section className="bg-[#1c2026] rounded-xl p-6 border border-[#424754]/20">
                <h3 className="text-lg font-bold mb-5 text-white">Pricing &amp; Monetization</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 bg-[#262a31] rounded-lg">
                    <span className="text-sm font-medium text-white">Allow Paid Downloads</span>
                    <button
                      type="button"
                      onClick={() => setPaidDownloads((v) => !v)}
                      aria-label="Toggle paid downloads"
                      className={`w-12 h-6 rounded-full flex items-center px-1 transition-colors cursor-pointer ${
                        paidDownloads ? 'bg-[#adc6ff] justify-end' : 'bg-[#31353c] justify-start'
                      }`}
                    >
                      <span className="w-4 h-4 bg-[#00285d] rounded-full" />
                    </button>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold text-[#c2c6d6] uppercase tracking-wider block">
                      Asset Bundle Price (USD)
                    </label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8c909f] font-bold">$</span>
                      <input
                        type="number"
                        step="0.01"
                        disabled={!paidDownloads}
                        value={bundlePrice}
                        onChange={(e) => setBundlePrice(e.target.value)}
                        className="w-full bg-[#262a31] rounded-lg p-3 pl-8 text-white font-bold font-mono tabular-nums focus:outline-none focus:ring-2 focus:ring-[#adc6ff]/40 disabled:opacity-50"
                      />
                    </div>
                  </div>
                  <p className="text-xs text-[#c2c6d6] leading-relaxed">
                    Estimated earnings:{' '}
                    <span className="text-[#adc6ff] font-mono font-bold tabular-nums">
                      ${estimatedEarnings} per sale
                    </span>{' '}
                    after platform fees and processing.
                  </p>
                </div>
              </section>

              {/* Visibility Settings */}
              <section className="bg-[#1c2026] rounded-xl p-6 border border-[#424754]/20">
                <h3 className="text-lg font-bold mb-5 text-white">Visibility &amp; Access</h3>
                <div className="space-y-3">
                  {[
                    {
                      id: 'public' as const,
                      title: 'Public Peer Review',
                      desc: 'Visible to all authenticated scholars in the repository.',
                      icon: Globe,
                    },
                    {
                      id: 'private' as const,
                      title: 'Private Archive',
                      desc: 'Only accessible via your personal Secure Vault.',
                      icon: Lock,
                    },
                    {
                      id: 'org' as const,
                      title: 'Organization Only',
                      desc: 'Limit access to members of your verified institution.',
                      icon: Users,
                    },
                  ].map((item) => {
                    const Icon = item.icon;
                    const active = visibility === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setVisibility(item.id)}
                        className={`w-full text-left flex items-start gap-4 p-4 rounded-xl transition-colors cursor-pointer border ${
                          active
                            ? 'bg-[#4d8eff]/15 border-[#adc6ff]/40'
                            : 'hover:bg-[#262a31] border-transparent'
                        }`}
                      >
                        <Icon className={`w-5 h-5 mt-0.5 shrink-0 ${active ? 'text-[#adc6ff]' : 'text-[#8c909f]'}`} />
                        <div>
                          <p className={`font-bold text-sm ${active ? 'text-[#adc6ff]' : 'text-white'}`}>
                            {item.title}
                          </p>
                          <p className="text-xs text-[#c2c6d6] mt-0.5">{item.desc}</p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </section>

              {/* Quick Preview Card */}
              <section className="bg-[#262a31] rounded-xl overflow-hidden border border-[#424754]/20">
                <div className="aspect-video w-full bg-[#1c2026] relative">
                  <SafeImage
                    src={IMAGES.quantumLab}
                    alt="Quantum lab preview"
                    fallbackInitials="LAB"
                    className={`w-full h-full object-cover transition-all duration-500 ${
                      previewPlaying ? 'opacity-100 grayscale-0' : 'opacity-70 grayscale'
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => {
                      setPreviewPlaying((p) => !p);
                      onNotify(previewPlaying ? 'Preview paused' : 'Playing repository stream preview');
                    }}
                    aria-label="Play repository preview"
                    className="absolute inset-0 flex items-center justify-center cursor-pointer"
                  >
                    <div className="w-12 h-12 rounded-full bg-black/50 backdrop-blur-md flex items-center justify-center text-white border border-white/20 hover:scale-110 transition-transform">
                      <Play className="w-5 h-5 ml-0.5" />
                    </div>
                  </button>
                  <div className="absolute bottom-2 right-2 px-2 py-1 bg-black/70 backdrop-blur-sm rounded text-[10px] font-bold text-white uppercase tracking-tight">
                    {previewPlaying ? 'Playing' : 'Live Preview'}
                  </div>
                </div>
                <div className="p-4">
                  <p className="text-xs font-bold text-[#adc6ff] mb-1 uppercase tracking-widest">
                    Repository Preview
                  </p>
                  <p className="text-sm font-semibold text-white mb-3 line-clamp-2">
                    {titleEn || 'Quantum State Transitions in Graphene Layers'}
                  </p>
                  <div className="flex items-center gap-2">
                    <div className="flex -space-x-2">
                      <SafeImage
                        src={IMAGES.scholarMale}
                        alt="Collaborator 1"
                        fallbackInitials="AS"
                        className="w-6 h-6 rounded-full border border-[#1c2026] object-cover"
                      />
                      <SafeImage
                        src={IMAGES.scholarFemale}
                        alt="Collaborator 2"
                        fallbackInitials="EV"
                        className="w-6 h-6 rounded-full border border-[#1c2026] object-cover"
                      />
                    </div>
                    <p className="text-[11px] text-[#c2c6d6]">+2 collaborators</p>
                  </div>
                </div>
              </section>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
