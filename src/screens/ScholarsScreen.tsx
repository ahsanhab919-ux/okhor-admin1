import React, { useMemo, useState } from 'react';
import {
  ShieldCheck,
  Download,
  UserPlus,
  TrendingUp,
  Clock,
  Search,
  SlidersHorizontal,
  BadgeCheck,
  FolderOpen,
  FileText,
  MoreVertical,
  CreditCard,
  AlertTriangle,
  Check,
  BookOpen,
  Scale,
  X,
} from 'lucide-react';
import { ScholarRecord, UrgentCandidate } from '../types';
import { SafeImage } from '../components/SafeImage';

interface ScholarsScreenProps {
  onNotify: (message: string) => void;
  scholars: ScholarRecord[];
  onVerifyScholar: (id: string) => void;
  onAddScholar: (scholar: ScholarRecord) => void;
  urgentQueue: UrgentCandidate[];
  onResolveUrgent: (id: string, action: 'approved' | 'rejected' | 'info_requested') => void;
}

export const ScholarsScreen: React.FC<ScholarsScreenProps> = ({
  onNotify,
  scholars,
  onVerifyScholar,
  onAddScholar,
  urgentQueue,
  onResolveUrgent,
}) => {
  const [activeTab, setActiveTab] = useState<'all' | 'pending' | 'tenured' | 'pro' | 'audit'>('all');
  const [search, setSearch] = useState('');
  const [discipline, setDiscipline] = useState('All Disciplines');
  const [statusFilter, setStatusFilter] = useState('All Statuses');
  const [inviteOpen, setInviteOpen] = useState(false);
  const [policyOpen, setPolicyOpen] = useState(false);
  const [dossierScholar, setDossierScholar] = useState<ScholarRecord | null>(null);
  const [inviteName, setInviteName] = useState('');
  const [inviteInstitution, setInviteInstitution] = useState('');
  const [inviteDomain, setInviteDomain] = useState('Linguistics & Semiotics');

  const filteredScholars = useMemo(() => {
    return scholars.filter((s) => {
      if (activeTab === 'pending' && s.status !== 'Pending Review') return false;
      if (activeTab === 'tenured' && s.status !== 'Tenured Fellow') return false;
      if (activeTab === 'pro' && !s.isPro) return false;
      if (activeTab === 'audit' && s.status !== 'Audit Flagged') return false;

      if (statusFilter !== 'All Statuses') {
        if (statusFilter === 'Verified Faculty' && s.status !== 'Verified Faculty') return false;
        if (statusFilter === 'Under Fast-track' && s.status !== 'Pending Review') return false;
        if (statusFilter === 'Flagged Audit' && s.status !== 'Audit Flagged') return false;
      }

      if (discipline !== 'All Disciplines') {
        const keyword = discipline.split(' ')[0].toLowerCase();
        if (!s.domains.some((d) => d.toLowerCase().includes(keyword))) return false;
      }

      if (search.trim()) {
        const q = search.toLowerCase();
        return (
          s.name.toLowerCase().includes(q) ||
          s.nameBn.includes(search) ||
          s.orcid.toLowerCase().includes(q) ||
          s.institution.toLowerCase().includes(q)
        );
      }

      return true;
    });
  }, [scholars, activeTab, statusFilter, discipline, search]);

  const activeUrgent = urgentQueue.filter((c) => c.status === 'pending');

  const handleExportRoster = () => {
    const header = 'Name,Bangla Name,ORCID,Institution,Status,Reach\n';
    const rows = filteredScholars
      .map((s) => `"${s.name}","${s.nameBn}",${s.orcid},"${s.institution}","${s.status}","${s.reach}"`)
      .join('\n');
    const blob = new Blob([header + rows], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'okkhor-scholar-roster.csv';
    a.click();
    URL.revokeObjectURL(url);
    onNotify('Scholar roster CSV exported');
  };

  const handleInviteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const name = inviteName.trim() || 'Dr. Nabila Tasnim';
    const initials = name
      .split(' ')
      .map((p) => p[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();
    onAddScholar({
      id: `sch-${Date.now()}`,
      name,
      nameBn: 'নতুন আমন্ত্রিত গবেষক',
      orcid: `0009-000${Math.floor(1 + Math.random() * 8)}-4410-812X`,
      institution: inviteInstitution.trim() || 'Dhaka University',
      chair: 'Invited Research Fellow',
      domains: [inviteDomain.split('&')[0].trim()],
      status: 'Pending Review',
      corpusPrimary: '0 Monographs',
      corpusSecondary: 'Onboarding',
      reach: 'New Entry',
      rating: 'Pending',
      initials,
    });
    setInviteName('');
    setInviteInstitution('');
    setInviteOpen(false);
    onNotify(`Invitation dispatched to ${name}`);
  };

  return (
    <div className="p-6 sm:p-8 pb-16 bg-[#10141a] min-h-full">
      {/* Top Command & Title Header */}
      <section className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8">
        <div className="flex flex-col gap-2 max-w-3xl">
          <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-[#c2c6d6]">
            <span className="font-semibold text-[#adc6ff]">Faculty Governance · অনুষদ প্রশাসন</span>
            <span aria-hidden="true">/</span>
            <span>ORCID Sync Active</span>
          </div>
          <h1 className="font-headline text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight leading-tight">
            Scholar Management &amp; Faculty Oversight
            <span className="block text-lg lg:text-xl font-medium text-[#adc6ff] mt-1 font-headline">
              পণ্ডিত ও গবেষক ব্যবস্থাপনা
            </span>
          </h1>
          <p className="text-sm text-[#c2c6d6] leading-relaxed">
            Verify academic credentials, manage faculty privileges, audit published research, and supervise creator monetization tiers across disciplines.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => setPolicyOpen(true)}
            className="px-4 py-2.5 rounded-xl bg-[#262a31] hover:bg-[#31353c] text-white text-xs font-semibold tracking-wide transition-colors flex items-center gap-2 cursor-pointer"
          >
            <ShieldCheck className="w-4 h-4 text-[#adc6ff]" />
            <span>Verification Policy</span>
          </button>
          <button
            type="button"
            onClick={handleExportRoster}
            className="px-4 py-2.5 rounded-xl bg-[#404a59] hover:bg-[#31353c] text-white text-xs font-semibold tracking-wide transition-colors flex items-center gap-2 cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>Export Roster</span>
          </button>
          <button
            type="button"
            onClick={() => setInviteOpen(true)}
            className="px-5 py-2.5 rounded-xl technical-gradient text-[#00285d] font-headline font-bold text-xs tracking-wide shadow-lg shadow-[#4d8eff]/20 hover:brightness-105 transition-all flex items-center gap-2 cursor-pointer"
          >
            <UserPlus className="w-4 h-4" />
            <span>+ Invite Scholar</span>
          </button>
        </div>
      </section>

      {/* KPI Metric Overview */}
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
        <div className="bg-[#1c2026] p-5 rounded-xl flex flex-col justify-between border border-[#424754]/20">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-[#c2c6d6] uppercase tracking-wider font-mono">
              Total Verified
            </span>
            <span className="flex items-center gap-1 text-xs font-semibold text-emerald-400 font-mono tabular-nums">
              <TrendingUp className="w-3.5 h-3.5" /> +14.2%
            </span>
          </div>
          <div className="my-3">
            <div className="font-headline text-3xl font-extrabold text-white tracking-tight tabular-nums">
              {(3487 + scholars.length).toLocaleString()}
            </div>
            <div className="text-xs text-[#c2c6d6] font-mono mt-0.5">৮২% সিনিয়র ফেলোশিপ প্রাপ্ত</div>
          </div>
          <div className="w-full bg-[#0a0e14] h-1.5 rounded-full overflow-hidden">
            <div className="bg-[#adc6ff] h-full rounded-full w-[78%]" />
          </div>
        </div>

        <div className="bg-[#1c2026] p-5 rounded-xl flex flex-col justify-between border border-[#424754]/20">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-[#c2c6d6] uppercase tracking-wider font-mono">
              Pending Queue
            </span>
            <span className="flex items-center gap-1 text-xs font-semibold text-[#ffb786] font-mono tabular-nums">
              <Clock className="w-3.5 h-3.5" /> {activeUrgent.length + 1} Critical
            </span>
          </div>
          <div className="my-3">
            <div className="font-headline text-3xl font-extrabold text-white tracking-tight tabular-nums">
              {26 + activeUrgent.length}
            </div>
            <div className="text-xs text-[#ffb786] font-mono mt-0.5 tabular-nums">
              Avg turnaround: 18.4 hrs
            </div>
          </div>
          <div className="w-full bg-[#0a0e14] h-1.5 rounded-full overflow-hidden">
            <div className="bg-[#ffb786] h-full rounded-full w-[44%]" />
          </div>
        </div>

        <div className="bg-[#1c2026] p-5 rounded-xl flex flex-col justify-between border border-[#424754]/20">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-[#c2c6d6] uppercase tracking-wider font-mono">
              Active Fellowships
            </span>
            <span className="text-xs font-semibold text-[#adc6ff] font-mono">Online</span>
          </div>
          <div className="my-3">
            <div className="font-headline text-3xl font-extrabold text-white tracking-tight tabular-nums">
              842
            </div>
            <div className="text-xs text-[#c2c6d6] font-mono mt-0.5">
              Publishing monographs &amp; datasets
            </div>
          </div>
          <div className="w-full bg-[#0a0e14] h-1.5 rounded-full overflow-hidden">
            <div className="bg-[#bdc7d9] h-full rounded-full w-[62%]" />
          </div>
        </div>

        <div className="bg-[#1c2026] p-5 rounded-xl flex flex-col justify-between border border-[#424754]/20">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-[#c2c6d6] uppercase tracking-wider font-mono">
              Disbursed MTD
            </span>
            <span className="text-xs font-semibold text-emerald-400 font-mono tabular-nums">
              +18% vs L/M
            </span>
          </div>
          <div className="my-3">
            <div className="font-headline text-3xl font-extrabold text-white tracking-tight tabular-nums">
              $842,104
            </div>
            <div className="text-xs text-[#c2c6d6] font-mono mt-0.5">৳৯.৮৪ কোটি সমপরিমাণ</div>
          </div>
          <div className="w-full bg-[#0a0e14] h-1.5 rounded-full overflow-hidden">
            <div className="bg-[#4d8eff] h-full rounded-full w-[91%]" />
          </div>
        </div>
      </section>

      {/* Main Content Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* LEFT ROSTER */}
        <div className="lg:col-span-8 xl:col-span-9 flex flex-col gap-4">
          {/* Interactive Status Tabs */}
          <div className="bg-[#181c22] p-1.5 rounded-xl flex items-center gap-1 overflow-x-auto">
            {[
              { id: 'all' as const, label: 'All Scholars', count: '3,492' },
              { id: 'pending' as const, label: 'Pending Verification', count: '28' },
              { id: 'tenured' as const, label: 'Tenured / Fellows', count: '840' },
              { id: 'pro' as const, label: 'Pro / Monetized', count: '1,210' },
              { id: 'audit' as const, label: 'Under Audit', count: '6', danger: true },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors flex items-center gap-2 cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-[#1c2026] text-[#adc6ff] shadow-sm'
                    : tab.danger
                    ? 'text-[#ffb4ab] hover:bg-[#93000a]/20'
                    : 'text-[#c2c6d6] hover:text-white hover:bg-[#1c2026]'
                }`}
              >
                <span>{tab.label}</span>
                <span className="text-[11px] font-mono opacity-80 tabular-nums">{tab.count}</span>
              </button>
            ))}
          </div>

          {/* Search & Filters */}
          <div className="bg-[#1c2026] p-3 rounded-xl flex flex-col md:flex-row items-center gap-3 border border-[#424754]/20">
            <div className="relative w-full md:flex-1">
              <Search className="w-4 h-4 text-[#8c909f] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by scholar name, transliteration, institutional ID, or DOI..."
                className="w-full bg-[#181c22] text-white placeholder:text-[#8c909f] text-xs rounded-lg pl-9 pr-4 py-2.5 focus:outline-none focus:ring-1 focus:ring-[#adc6ff]"
              />
            </div>

            <div className="flex items-center gap-2 w-full md:w-auto">
              <select
                value={discipline}
                onChange={(e) => setDiscipline(e.target.value)}
                className="bg-[#181c22] text-[#c2c6d6] text-xs rounded-lg px-3 py-2.5 focus:outline-none focus:ring-1 focus:ring-[#adc6ff] flex-1 md:flex-none"
              >
                <option>All Disciplines</option>
                <option>Paleography &amp; Epigraphy</option>
                <option>Neural Lexicography</option>
                <option>Comparative Grammar</option>
                <option>Vedic Manuscripts</option>
                <option>Cross-lingual Sync</option>
              </select>

              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="bg-[#181c22] text-[#c2c6d6] text-xs rounded-lg px-3 py-2.5 focus:outline-none focus:ring-1 focus:ring-[#adc6ff] flex-1 md:flex-none"
              >
                <option>All Statuses</option>
                <option>Verified Faculty</option>
                <option>Under Fast-track</option>
                <option>Flagged Audit</option>
              </select>

              <button
                type="button"
                onClick={() => {
                  setDiscipline('All Disciplines');
                  setStatusFilter('All Statuses');
                  setSearch('');
                  setActiveTab('all');
                }}
                title="Reset filters"
                className="p-2.5 bg-[#181c22] hover:bg-[#262a31] rounded-lg text-[#c2c6d6] transition-colors cursor-pointer"
              >
                <SlidersHorizontal className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Scholar Table */}
          <div className="bg-[#1c2026] rounded-xl overflow-hidden border border-[#424754]/20">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#181c22] text-[#c2c6d6] font-mono uppercase tracking-wider text-[11px]">
                  <tr>
                    <th className="py-3.5 px-4 font-semibold">Scholar &amp; Identity</th>
                    <th className="py-3.5 px-4 font-semibold">Institution &amp; Chair</th>
                    <th className="py-3.5 px-4 font-semibold">Field / Domain</th>
                    <th className="py-3.5 px-4 font-semibold">Status</th>
                    <th className="py-3.5 px-4 font-semibold">Corpus Output</th>
                    <th className="py-3.5 px-4 font-semibold">Reach</th>
                    <th className="py-3.5 px-4 font-semibold text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#181c22]">
                  {filteredScholars.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="py-10 text-center text-[#8c909f]">
                        No scholars found matching the selected filters.
                      </td>
                    </tr>
                  ) : (
                    filteredScholars.map((s) => (
                      <tr
                        key={s.id}
                        className={`hover:bg-[#262a31]/60 transition-colors group ${
                          s.status === 'Audit Flagged' ? 'bg-[#93000a]/10' : ''
                        }`}
                      >
                        <td className="py-4 px-4">
                          <div className="flex items-center gap-3">
                            <SafeImage
                              src={s.avatar}
                              alt={s.name}
                              fallbackInitials={s.initials}
                              className="w-10 h-10 rounded-full object-cover shrink-0 bg-[#262a31]"
                            />
                            <div className="flex flex-col min-w-0">
                              <div className="font-headline font-bold text-white group-hover:text-[#adc6ff] transition-colors flex items-center gap-1.5">
                                <span>{s.name}</span>
                                {(s.status === 'Verified Faculty' || s.status === 'Tenured Fellow') && (
                                  <BadgeCheck className="w-4 h-4 text-[#adc6ff] shrink-0" />
                                )}
                              </div>
                              <div className="text-[11px] text-[#adc6ff]/80 font-medium">{s.nameBn}</div>
                              <span className="text-[10px] text-[#8c909f] font-mono tabular-nums">
                                ORCID: {s.orcid}
                              </span>
                            </div>
                          </div>
                        </td>

                        <td className="py-4 px-4 max-w-[185px]">
                          <div className="font-medium text-white truncate">{s.institution}</div>
                          <div className="text-[11px] text-[#c2c6d6] truncate">{s.chair}</div>
                        </td>

                        <td className="py-4 px-4">
                          <div className="text-[11px] text-[#bdc7d9] leading-relaxed">
                            {s.domains.join(' · ')}
                          </div>
                        </td>

                        <td className="py-4 px-4">
                          <span
                            className={`text-[11px] font-semibold ${
                              s.status === 'Verified Faculty'
                                ? 'text-emerald-400'
                                : s.status === 'Pending Review'
                                ? 'text-[#ffb786]'
                                : s.status === 'Audit Flagged'
                                ? 'text-rose-300'
                                : 'text-[#adc6ff]'
                            }`}
                          >
                            {s.status}
                          </span>
                        </td>

                        <td className="py-4 px-4 font-mono tabular-nums">
                          <div
                            className={`font-semibold ${
                              s.status === 'Audit Flagged' ? 'text-rose-300' : 'text-white'
                            }`}
                          >
                            {s.corpusPrimary}
                          </div>
                          <div className="text-[11px] text-[#c2c6d6]">{s.corpusSecondary}</div>
                        </td>

                        <td className="py-4 px-4 font-mono tabular-nums">
                          <div className="text-white font-semibold">{s.reach}</div>
                          <div
                            className={`text-[11px] ${
                              s.status === 'Audit Flagged' ? 'text-rose-400' : 'text-emerald-400'
                            }`}
                          >
                            {s.rating}
                          </div>
                        </td>

                        <td className="py-4 px-4 text-right">
                          <div className="flex items-center justify-end gap-1.5">
                            {s.status === 'Pending Review' ? (
                              <button
                                type="button"
                                onClick={() => onVerifyScholar(s.id)}
                                className="px-2.5 py-1.5 rounded-lg bg-[#4d8eff] text-[#00285d] font-bold hover:opacity-90 transition-opacity text-[11px] cursor-pointer whitespace-nowrap"
                              >
                                Verify Now
                              </button>
                            ) : s.status === 'Audit Flagged' ? (
                              <button
                                type="button"
                                onClick={() => setDossierScholar(s)}
                                className="px-2.5 py-1.5 rounded-lg bg-[#31353c] hover:bg-rose-950 text-rose-200 font-semibold transition-colors text-[11px] cursor-pointer whitespace-nowrap"
                              >
                                Review Flag
                              </button>
                            ) : (
                              <>
                                <button
                                  type="button"
                                  onClick={() => setDossierScholar(s)}
                                  title="View Dossier"
                                  className="p-1.5 rounded-lg bg-[#181c22] hover:bg-[#31353c] text-[#c2c6d6] hover:text-white transition-colors cursor-pointer"
                                >
                                  <FolderOpen className="w-4 h-4" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => onNotify(`Opened monograph audit for ${s.name}`)}
                                  title="Audit Monographs"
                                  className="p-1.5 rounded-lg bg-[#181c22] hover:bg-[#31353c] text-[#c2c6d6] hover:text-white transition-colors cursor-pointer"
                                >
                                  <FileText className="w-4 h-4" />
                                </button>
                              </>
                            )}
                            <button
                              type="button"
                              onClick={() => setDossierScholar(s)}
                              aria-label={`Inspect ${s.name}`}
                              className="p-1.5 rounded-lg bg-[#181c22] hover:bg-[#31353c] text-[#c2c6d6] hover:text-white transition-colors cursor-pointer"
                            >
                              <MoreVertical className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            <div className="px-5 py-4 bg-[#181c22] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
              <div className="text-[#c2c6d6] font-mono tabular-nums">
                Showing <span className="text-white font-semibold">1</span> to{' '}
                <span className="text-white font-semibold">{filteredScholars.length}</span> of{' '}
                <span className="text-white font-semibold">3,492</span> Scholars (মোট ৩,৪৯২ জন পণ্ডিত)
              </div>
              <div className="text-[#8c909f] font-mono">Page 1 of 350</div>
            </div>
          </div>

          {/* Batch Management Bar */}
          <div className="p-4 rounded-xl bg-[#181c22] flex flex-wrap items-center justify-between gap-3 border border-[#424754]/20">
            <div className="flex items-center gap-2">
              <Scale className="w-4 h-4 text-[#adc6ff]" />
              <span className="text-xs text-white font-medium">
                Automatic Credential Verification Pipeline Active
              </span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-[11px] text-[#c2c6d6] font-mono">Last full audit run: 26 mins ago</span>
              <button
                type="button"
                onClick={() => onNotify('Batch integrity check completed: 99.8% ORCID hashes verified')}
                className="px-3 py-1.5 rounded-lg bg-[#262a31] hover:bg-[#31353c] text-[#adc6ff] font-mono text-xs transition-colors cursor-pointer"
              >
                Run Batch Integrity
              </button>
            </div>
          </div>
        </div>

        {/* RIGHT AUDIT & ANALYTICS COLUMN */}
        <div className="lg:col-span-4 xl:col-span-3 flex flex-col gap-6">
          {/* Urgent Verifications */}
          <div className="bg-[#1c2026] rounded-xl p-5 flex flex-col gap-4 border border-[#424754]/20">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-[#ffb786]" />
                <h2 className="font-headline font-bold text-sm text-white">Urgent Verifications</h2>
              </div>
              <span className="text-[10px] font-mono font-bold text-[#ffb786] uppercase tabular-nums">
                {activeUrgent.length} Critical
              </span>
            </div>
            <p className="text-xs text-[#c2c6d6] -mt-2">
              Pending institutional credential review from tier-1 faculty applicants.
            </p>

            {activeUrgent.length === 0 ? (
              <div className="p-6 text-center text-xs text-[#8c909f] bg-[#181c22] rounded-xl">
                Urgent verification queue cleared.
              </div>
            ) : (
              activeUrgent.map((cand) => (
                <div key={cand.id} className="bg-[#181c22] p-4 rounded-xl flex flex-col gap-3">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-full bg-[#262a31] flex items-center justify-center font-bold text-xs text-[#adc6ff]">
                        {cand.initials}
                      </div>
                      <div>
                        <div className="font-headline font-bold text-xs text-white">{cand.name}</div>
                        <div className="text-[10px] text-[#c2c6d6]">{cand.affiliation}</div>
                      </div>
                    </div>
                    <span className="text-[10px] font-mono text-[#8c909f]">{cand.timeAgo}</span>
                  </div>

                  <div className="bg-[#0a0e14] p-2.5 rounded-lg flex flex-col gap-1.5 font-mono text-[10px] text-[#c2c6d6]">
                    {cand.checks.map((chk) => (
                      <div
                        key={chk.text}
                        className={`flex items-center gap-1.5 ${
                          chk.tone === 'success'
                            ? 'text-emerald-400'
                            : chk.tone === 'warning'
                            ? 'text-[#ffb786]'
                            : 'text-white'
                        }`}
                      >
                        {chk.icon === 'check' || chk.icon === 'verified' ? (
                          <Check className="w-3 h-3 shrink-0" />
                        ) : chk.icon === 'warning' ? (
                          <AlertTriangle className="w-3 h-3 shrink-0" />
                        ) : (
                          <BookOpen className="w-3 h-3 shrink-0 text-[#adc6ff]" />
                        )}
                        <span>{chk.text}</span>
                      </div>
                    ))}
                  </div>

                  <div className="grid grid-cols-2 gap-2 mt-1">
                    <button
                      type="button"
                      onClick={() => onResolveUrgent(cand.id, 'approved')}
                      className="py-1.5 px-3 rounded-lg bg-[#4d8eff] text-[#00285d] font-headline font-bold text-[11px] hover:opacity-90 transition-opacity cursor-pointer"
                    >
                      Approve Faculty
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        onResolveUrgent(
                          cand.id,
                          cand.id === 'urg-1' ? 'info_requested' : 'rejected'
                        )
                      }
                      className="py-1.5 px-3 rounded-lg bg-[#262a31] hover:bg-[#31353c] text-white text-[11px] transition-colors cursor-pointer"
                    >
                      {cand.id === 'urg-1' ? 'Request Info' : 'Reject'}
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Discipline Distribution */}
          <div className="bg-[#1c2026] rounded-xl p-5 flex flex-col gap-4 border border-[#424754]/20">
            <div className="flex items-center justify-between">
              <h2 className="font-headline font-bold text-sm text-white">Discipline Distribution</h2>
              <span className="text-[11px] font-mono text-[#c2c6d6] tabular-nums">3,492 Active</span>
            </div>

            <div className="flex flex-col gap-3">
              {[
                { label: 'Linguistics & Semiotics', val: '34% (1,187)', pct: '34%', color: 'bg-[#adc6ff]' },
                { label: 'Computational AI & ML', val: '28% (978)', pct: '28%', color: 'bg-[#4d8eff]' },
                { label: 'Paleography & Epigraphy', val: '22% (768)', pct: '22%', color: 'bg-[#ffb786]' },
                { label: 'Quantum & Natural Sciences', val: '16% (559)', pct: '16%', color: 'bg-[#bdc7d9]' },
              ].map((d) => (
                <div key={d.label} className="flex flex-col gap-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-white font-medium">{d.label}</span>
                    <span className="font-mono text-[#adc6ff] font-bold tabular-nums">{d.val}</span>
                  </div>
                  <div className="w-full bg-[#181c22] h-2 rounded-full overflow-hidden">
                    <div className={`${d.color} h-full rounded-full`} style={{ width: d.pct }} />
                  </div>
                </div>
              ))}
            </div>

            <div className="p-3 rounded-lg bg-[#181c22] flex items-center justify-between text-xs">
              <span className="text-[#c2c6d6] font-mono">Multidisciplinary Fellows</span>
              <span className="text-white font-bold tabular-nums">312 Scholars</span>
            </div>
          </div>

          {/* Academic Integrity Monitor */}
          <div className="bg-[#1c2026] rounded-xl p-5 flex flex-col gap-3 border border-[#424754]/20">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <CreditCard className="w-4 h-4 text-emerald-400" />
                <h2 className="font-headline font-bold text-sm text-white">Academic Integrity</h2>
              </div>
              <span className="text-xs font-mono font-bold text-emerald-400 tabular-nums">99.2% Clear</span>
            </div>
            <p className="text-xs text-[#c2c6d6] leading-relaxed">
              Cross-institutional citation verification and automated plagiarism guards active across all active monographs.
            </p>
          </div>
        </div>
      </div>

      {/* Invite Scholar Modal */}
      {inviteOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <form
            onSubmit={handleInviteSubmit}
            className="bg-[#1c2026] border border-[#424754]/40 rounded-xl max-w-md w-full p-6 space-y-4"
          >
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-bold text-white font-headline">Invite Faculty Scholar</h3>
              <button
                type="button"
                onClick={() => setInviteOpen(false)}
                className="p-1 text-[#8c909f] hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-3 text-sm">
              <div>
                <label className="text-xs font-bold text-[#c2c6d6] uppercase block mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  value={inviteName}
                  onChange={(e) => setInviteName(e.target.value)}
                  placeholder="e.g. Dr. Nabila Tasnim"
                  className="w-full bg-[#262a31] rounded-lg px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-[#adc6ff]/40"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-[#c2c6d6] uppercase block mb-1">Institution</label>
                <input
                  type="text"
                  required
                  value={inviteInstitution}
                  onChange={(e) => setInviteInstitution(e.target.value)}
                  placeholder="e.g. Dhaka University"
                  className="w-full bg-[#262a31] rounded-lg px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-[#adc6ff]/40"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-[#c2c6d6] uppercase block mb-1">Discipline</label>
                <select
                  value={inviteDomain}
                  onChange={(e) => setInviteDomain(e.target.value)}
                  className="w-full bg-[#262a31] rounded-lg px-3 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-[#adc6ff]/40"
                >
                  <option>Linguistics &amp; Semiotics</option>
                  <option>Paleography &amp; Epigraphy</option>
                  <option>Computational AI &amp; ML</option>
                  <option>Quantum &amp; Natural Sciences</option>
                </select>
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setInviteOpen(false)}
                className="px-4 py-2 rounded-lg bg-[#262a31] text-xs font-semibold text-white"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-lg technical-gradient text-[#00285d] text-xs font-bold"
              >
                Send Invitation
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Verification Policy Modal */}
      {policyOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <div className="bg-[#1c2026] border border-[#424754]/40 rounded-xl max-w-md w-full p-6 space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-bold text-white font-headline">Faculty Verification Policy</h3>
              <button
                type="button"
                onClick={() => setPolicyOpen(false)}
                className="p-1 text-[#8c909f] hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <ul className="space-y-2.5 text-xs text-[#c2c6d6] list-disc pl-5 leading-relaxed">
              <li>Verified ORCID iD with minimum 3 peer-reviewed publications or institutional appointment.</li>
              <li>Validated university domain email or UGC Bangladesh / international accreditation proof.</li>
              <li>Automated citation anomaly screening before monetization tier activation.</li>
            </ul>
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setPolicyOpen(false)}
                className="px-4 py-2 rounded-lg technical-gradient text-[#00285d] text-xs font-bold"
              >
                Understood
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Scholar Dossier Modal */}
      {dossierScholar && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <div className="bg-[#1c2026] border border-[#424754]/40 rounded-xl max-w-md w-full p-6 space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-bold text-white font-headline">{dossierScholar.name}</h3>
              <button
                type="button"
                onClick={() => setDossierScholar(null)}
                className="p-1 text-[#8c909f] hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="bg-[#181c22] p-4 rounded-xl space-y-2 text-xs">
              <p className="text-[#adc6ff] font-medium">{dossierScholar.nameBn}</p>
              <p className="text-[#c2c6d6]">Institution: {dossierScholar.institution}</p>
              <p className="text-[#c2c6d6]">Chair: {dossierScholar.chair}</p>
              <p className="text-[#8c909f] font-mono">ORCID: {dossierScholar.orcid}</p>
              <p className="text-white font-mono pt-1">
                {dossierScholar.corpusPrimary} · {dossierScholar.reach}
              </p>
            </div>
            <div className="flex justify-end gap-2">
              {dossierScholar.status !== 'Verified Faculty' && (
                <button
                  type="button"
                  onClick={() => {
                    onVerifyScholar(dossierScholar.id);
                    setDossierScholar(null);
                  }}
                  className="px-4 py-2 rounded-lg technical-gradient text-[#00285d] text-xs font-bold"
                >
                  Approve &amp; Verify
                </button>
              )}
              <button
                type="button"
                onClick={() => setDossierScholar(null)}
                className="px-4 py-2 rounded-lg bg-[#262a31] text-xs font-semibold text-white"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
