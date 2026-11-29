import React, { useState } from 'react';
import {
  Calendar,
  Download,
  Users,
  TrendingUp,
  Library,
  Plus,
  CreditCard,
  Zap,
  Minus,
  UserPlus,
  Video,
  ShieldCheck,
  Check,
  ChevronRight,
  CheckCircle2,
  XCircle,
  Megaphone,
  ShieldBan,
  BarChart3,
} from 'lucide-react';
import { ActivityItem, ApprovalItem, Language, ScreenId, TransitionType } from '../types';
import { IMAGES } from '../data/mockData';
import { SafeImage } from '../components/SafeImage';

interface DashboardScreenProps {
  onNavigate: (screen: ScreenId, transition?: TransitionType) => void;
  onNotify: (message: string) => void;
  language: Language;
  approvals: ApprovalItem[];
  onResolveApproval: (id: string, decision: 'approved' | 'rejected') => void;
  activities: ActivityItem[];
}

const CHART_DATA = {
  '30d': [
    { label: 'Wk 1', growth: 40, consumption: 30 },
    { label: 'Wk 2', growth: 55, consumption: 45 },
    { label: 'Wk 3', growth: 75, consumption: 60 },
    { label: 'Wk 4', growth: 90, consumption: 80, peak: true },
    { label: 'Wk 5', growth: 65, consumption: 50 },
    { label: 'Wk 6', growth: 85, consumption: 75 },
  ],
  '90d': [
    { label: 'Jul', growth: 48, consumption: 38 },
    { label: 'Aug', growth: 62, consumption: 54 },
    { label: 'Sep', growth: 71, consumption: 66 },
    { label: 'Oct', growth: 94, consumption: 84, peak: true },
    { label: 'Nov', growth: 82, consumption: 74 },
    { label: 'Dec', growth: 89, consumption: 81 },
  ],
};

export const DashboardScreen: React.FC<DashboardScreenProps> = ({
  onNavigate,
  onNotify,
  language,
  approvals,
  onResolveApproval,
  activities,
}) => {
  const [range, setRange] = useState<'30d' | '90d'>('30d');
  const [hoveredBar, setHoveredBar] = useState<number | null>(null);

  const pendingApprovals = approvals.filter((a) => a.status === 'pending');
  const bars = CHART_DATA[range];

  const handleExportSummary = () => {
    const summary = [
      'Okkhor Enterprise Overview Report',
      `Range: ${range === '30d' ? 'Last 30 Days' : 'Last 90 Days'}`,
      'Total Users: 1.2M+ (+12.5%)',
      'Active Learners: 458,290 (+8.2%)',
      'Total Content: 24,812 (+1.4k)',
      'Revenue: $142.5K (+18%)',
      'Engagement: 74.2%',
    ].join('\n');
    const blob = new Blob([summary], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `okkhor-overview-${range}.txt`;
    a.click();
    URL.revokeObjectURL(url);
    onNotify('System Overview report exported');
  };

  return (
    <div className="p-6 sm:p-8 space-y-8 bg-[#0a0e14]">
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-end gap-4">
        <div className="space-y-1">
          <h2 className="text-3xl font-extrabold tracking-tight text-white font-headline text-balance">
            {language === 'BN' ? 'সিস্টেম ওভারভিউ' : 'System Overview'}
          </h2>
          <p className="text-[#c2c6d6] text-sm">
            Real-time platform performance and management metrics.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => setRange((r) => (r === '30d' ? '90d' : '30d'))}
            className="px-4 py-2 bg-[#262a31] hover:bg-[#31353c] transition-colors rounded-lg text-sm font-semibold flex items-center gap-2 border border-[#424754]/20 text-white cursor-pointer whitespace-nowrap"
          >
            <Calendar className="w-4 h-4 text-[#adc6ff]" />
            <span>{range === '30d' ? 'Last 30 Days' : 'Last 90 Days'}</span>
          </button>
          <button
            type="button"
            onClick={handleExportSummary}
            className="px-4 py-2 technical-gradient text-[#00285d] rounded-lg text-sm font-bold flex items-center gap-2 shadow-lg shadow-[#4d8eff]/20 hover:brightness-105 active:scale-95 transition-all cursor-pointer whitespace-nowrap"
          >
            <Download className="w-4 h-4" />
            <span>Export PDF</span>
          </button>
        </div>
      </div>

      {/* KPI Cards Bento Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
        <div className="bg-[#1c2026] p-6 rounded-xl relative overflow-hidden group border border-[#424754]/15">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-[#adc6ff]/10 rounded-lg text-[#adc6ff]">
              <Users className="w-5 h-5" />
            </div>
            <span className="text-emerald-400 text-xs font-bold flex items-center gap-1 font-mono tabular-nums">
              +12.5% <TrendingUp className="w-3.5 h-3.5" />
            </span>
          </div>
          <p className="text-[#c2c6d6] text-xs font-medium uppercase tracking-wider mb-1">Total Users</p>
          <p className="text-2xl font-headline font-bold text-white tabular-nums">1.2M+</p>
        </div>

        <div className="bg-[#1c2026] p-6 rounded-xl relative overflow-hidden group border border-[#424754]/15">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-[#ffb786]/10 rounded-lg text-[#ffb786]">
              <TrendingUp className="w-5 h-5" />
            </div>
            <span className="text-emerald-400 text-xs font-bold flex items-center gap-1 font-mono tabular-nums">
              +8.2% <TrendingUp className="w-3.5 h-3.5" />
            </span>
          </div>
          <p className="text-[#c2c6d6] text-xs font-medium uppercase tracking-wider mb-1">Active Learners</p>
          <p className="text-2xl font-headline font-bold text-white tabular-nums">
            {range === '30d' ? '458,290' : '492,110'}
          </p>
        </div>

        <div className="bg-[#1c2026] p-6 rounded-xl relative overflow-hidden group border border-[#424754]/15">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-[#adc6ff]/10 rounded-lg text-[#adc6ff]">
              <Library className="w-5 h-5" />
            </div>
            <span className="text-emerald-400 text-xs font-bold flex items-center gap-1 font-mono tabular-nums">
              +1.4k <Plus className="w-3.5 h-3.5" />
            </span>
          </div>
          <p className="text-[#c2c6d6] text-xs font-medium uppercase tracking-wider mb-1">Total Content</p>
          <p className="text-2xl font-headline font-bold text-white tabular-nums">24,812</p>
        </div>

        <div className="bg-[#1c2026] p-6 rounded-xl relative overflow-hidden group border border-[#424754]/15">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-emerald-500/10 rounded-lg text-emerald-400">
              <CreditCard className="w-5 h-5" />
            </div>
            <span className="text-emerald-400 text-xs font-bold flex items-center gap-1 font-mono tabular-nums">
              +18% <TrendingUp className="w-3.5 h-3.5" />
            </span>
          </div>
          <p className="text-[#c2c6d6] text-xs font-medium uppercase tracking-wider mb-1">Revenue</p>
          <p className="text-2xl font-headline font-bold text-white tabular-nums">
            {range === '30d' ? '$142.5K' : '$418.9K'}
          </p>
        </div>

        <div className="bg-[#1c2026] p-6 rounded-xl relative overflow-hidden group border border-[#424754]/15">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-[#4d8eff]/15 rounded-lg text-[#adc6ff]">
              <Zap className="w-5 h-5" />
            </div>
            <span className="text-[#c2c6d6] text-xs font-bold flex items-center gap-1">
              Stable <Minus className="w-3.5 h-3.5" />
            </span>
          </div>
          <p className="text-[#c2c6d6] text-xs font-medium uppercase tracking-wider mb-1">Engagement</p>
          <p className="text-2xl font-headline font-bold text-white tabular-nums">74.2%</p>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="grid grid-cols-12 gap-6 lg:gap-8">
        {/* Trend Chart & Activity */}
        <div className="col-span-12 lg:col-span-8 space-y-8">
          <div className="bg-[#1c2026] rounded-xl p-6 border border-[#424754]/15">
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 mb-8">
              <div>
                <h3 className="text-lg font-headline font-bold text-white">
                  Growth vs. Consumption Trend
                </h3>
                <p className="text-xs text-[#8c909f] mt-0.5">
                  {hoveredBar !== null
                    ? `${bars[hoveredBar].label}: ${bars[hoveredBar].growth}% User Growth · ${bars[hoveredBar].consumption}% Consumption`
                    : 'Hover any interval to inspect exact period telemetry'}
                </p>
              </div>
              <div className="flex items-center gap-4 text-xs">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-[#adc6ff]" />
                  <span className="text-[#c2c6d6]">User Growth</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-[#ffb786]" />
                  <span className="text-[#c2c6d6]">Content Consumption</span>
                </div>
              </div>
            </div>

            <div className="h-64 flex items-end justify-between gap-3 pt-4">
              {bars.map((bar, idx) => (
                <div
                  key={bar.label}
                  onMouseEnter={() => setHoveredBar(idx)}
                  onMouseLeave={() => setHoveredBar(null)}
                  className="flex flex-col flex-1 h-full justify-end gap-2 group cursor-pointer"
                >
                  <div className="flex-1 flex items-end gap-1.5">
                    <div
                      className={`w-full rounded-t transition-all duration-200 ${
                        bar.peak || hoveredBar === idx
                          ? 'bg-[#adc6ff]'
                          : 'bg-[#adc6ff]/25 group-hover:bg-[#adc6ff]/45'
                      }`}
                      style={{ height: `${bar.growth}%` }}
                    />
                    <div
                      className={`w-full rounded-t transition-all duration-200 ${
                        bar.peak || hoveredBar === idx
                          ? 'bg-[#ffb786]'
                          : 'bg-[#ffb786]/25 group-hover:bg-[#ffb786]/45'
                      }`}
                      style={{ height: `${bar.consumption}%` }}
                    />
                  </div>
                  <span className="text-[11px] font-mono text-[#8c909f] text-center tabular-nums">
                    {bar.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Activity Feed */}
          <div className="bg-[#1c2026] rounded-xl p-6 border border-[#424754]/15">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-headline font-bold text-white">Recent Activity</h3>
              <button
                type="button"
                onClick={() => onNavigate('users', 'push')}
                className="text-[#adc6ff] text-xs font-semibold hover:underline cursor-pointer"
              >
                View All Log
              </button>
            </div>
            <div className="space-y-5">
              {activities.map((item, index) => (
                <div key={item.id} className="flex gap-4">
                  <div className="relative shrink-0">
                    <div className="w-10 h-10 rounded-full bg-[#31353c] flex items-center justify-center">
                      {item.icon === 'person_add' && <UserPlus className="w-4 h-4 text-[#adc6ff]" />}
                      {item.icon === 'video_library' && <Video className="w-4 h-4 text-[#ffb786]" />}
                      {item.icon === 'verified_user' && <ShieldCheck className="w-4 h-4 text-emerald-400" />}
                    </div>
                    {item.verified && (
                      <div className="absolute -bottom-0.5 -right-0.5 w-4 h-4 bg-[#adc6ff] rounded-full border-2 border-[#1c2026] flex items-center justify-center">
                        <Check className="w-2.5 h-2.5 text-[#00285d]" />
                      </div>
                    )}
                  </div>
                  <div
                    className={`flex-grow pb-4 ${
                      index < activities.length - 1 ? 'border-b border-[#424754]/20' : ''
                    }`}
                  >
                    <p className="text-sm text-white font-medium">
                      {item.actor}{' '}
                      <span className="text-[#c2c6d6] font-normal">{item.action}</span>
                    </p>
                    <p className="text-[11px] text-[#8c909f] mt-1 font-mono">
                      {item.time} · {item.department}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Side Panels */}
        <div className="col-span-12 lg:col-span-4 space-y-8">
          {/* Content Status Donut */}
          <div className="bg-[#1c2026] rounded-xl p-6 border border-[#424754]/15">
            <h3 className="text-lg font-headline font-bold text-white mb-6">Content Status</h3>
            <div className="flex items-center justify-center mb-6">
              <div
                className="w-40 h-40 rounded-full flex items-center justify-center relative"
                style={{
                  background: 'conic-gradient(#ffb786 0deg 65deg, #4d8eff 65deg 360deg)',
                }}
              >
                <div className="w-28 h-28 rounded-full bg-[#1c2026] flex flex-col items-center justify-center">
                  <p className="text-2xl font-bold text-white tabular-nums font-headline">84%</p>
                  <p className="text-[10px] text-[#c2c6d6] uppercase tracking-wider">Ready</p>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => onNavigate('content', 'push')}
                className="p-3 bg-[#262a31] hover:bg-[#31353c] transition-colors rounded-lg border border-[#424754]/20 text-left cursor-pointer"
              >
                <div className="flex items-center gap-2 mb-1 text-[10px] text-[#c2c6d6] font-bold uppercase tracking-wider">
                  <span className="w-2 h-2 rounded-full bg-[#adc6ff]" />
                  <span>Published</span>
                </div>
                <p className="text-lg font-headline font-bold text-white tabular-nums">12.4k</p>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('content', 'push')}
                className="p-3 bg-[#262a31] hover:bg-[#31353c] transition-colors rounded-lg border border-[#424754]/20 text-left cursor-pointer"
              >
                <div className="flex items-center gap-2 mb-1 text-[10px] text-[#c2c6d6] font-bold uppercase tracking-wider">
                  <span className="w-2 h-2 rounded-full bg-[#ffb786]" />
                  <span>Review</span>
                </div>
                <p className="text-lg font-headline font-bold text-white tabular-nums">2.8k</p>
              </button>
            </div>
          </div>

          {/* Scholar Verification Queue */}
          <div className="bg-[#1c2026] rounded-xl p-6 border border-[#424754]/15">
            <h3 className="text-lg font-headline font-bold text-white mb-5">Scholar Verification</h3>
            <div className="space-y-3">
              {[
                { name: 'Prof. Rahman Khalil', role: 'Linguistics Specialist', img: IMAGES.scholarMale, initials: 'RK' },
                { name: 'Sarah T. Jesmin', role: 'Pedagogy Expert', img: IMAGES.scholarFemale, initials: 'SJ' },
                { name: 'Zayed Abdullah', role: 'Physics Doctorate', img: IMAGES.adminProfile, initials: 'ZA' },
              ].map((scholar) => (
                <button
                  key={scholar.name}
                  type="button"
                  onClick={() => onNavigate('scholars', 'push')}
                  className="w-full flex items-center gap-4 p-2.5 hover:bg-[#31353c] transition-colors rounded-lg group text-left cursor-pointer"
                >
                  <SafeImage
                    src={scholar.img}
                    alt={scholar.name}
                    fallbackInitials={scholar.initials}
                    className="w-10 h-10 rounded-full object-cover grayscale group-hover:grayscale-0 transition-all shrink-0"
                  />
                  <div className="flex-grow min-w-0">
                    <p className="text-sm font-bold text-white truncate">{scholar.name}</p>
                    <p className="text-xs text-[#c2c6d6] truncate">{scholar.role}</p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-[#8c909f] group-hover:text-white shrink-0" />
                </button>
              ))}
              <button
                type="button"
                onClick={() => onNavigate('scholars', 'push')}
                className="w-full py-2.5 mt-2 border border-[#424754]/40 rounded-lg text-xs font-bold text-[#c2c6d6] hover:bg-[#31353c] hover:text-white transition-all cursor-pointer"
              >
                View All Queue
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Lower Action Area */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Pending Approvals */}
        <div className="bg-[#1c2026] rounded-xl overflow-hidden border border-[#424754]/20">
          <div className="bg-[#262a31] px-6 py-4 flex justify-between items-center">
            <h3 className="text-sm font-headline font-extrabold uppercase tracking-widest text-white">
              Pending Approvals
            </h3>
            <span className="bg-[#df7412] px-2.5 py-0.5 rounded text-[10px] font-black text-[#461f00] tabular-nums">
              {pendingApprovals.length} CRITICAL
            </span>
          </div>
          <div className="divide-y divide-[#424754]/20">
            {pendingApprovals.length === 0 ? (
              <div className="p-8 text-center text-sm text-[#8c909f]">
                All critical approvals have been resolved.
              </div>
            ) : (
              pendingApprovals.map((item) => (
                <div
                  key={item.id}
                  className="px-6 py-4 flex items-center justify-between hover:bg-[#31353c]/40 transition-colors"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <div
                      className={`w-2 h-2 rounded-full shrink-0 ${
                        item.dotColor === 'tertiary'
                          ? 'bg-[#ffb786]'
                          : item.dotColor === 'primary'
                          ? 'bg-[#adc6ff]'
                          : 'bg-[#bdc7d9]'
                      }`}
                    />
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-white truncate">{item.title}</p>
                      <p className="text-xs text-[#c2c6d6] truncate">{item.requester}</p>
                    </div>
                  </div>
                  <div className="flex gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => onResolveApproval(item.id, 'approved')}
                      aria-label={`Approve ${item.title}`}
                      className="p-2 hover:bg-emerald-500/15 text-emerald-400 rounded-lg transition-all active:scale-90 cursor-pointer"
                    >
                      <CheckCircle2 className="w-5 h-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onResolveApproval(item.id, 'rejected')}
                      aria-label={`Reject ${item.title}`}
                      className="p-2 hover:bg-[#ffb4ab]/15 text-[#ffb4ab] rounded-lg transition-all active:scale-90 cursor-pointer"
                    >
                      <XCircle className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Quick Actions Bento */}
        <div className="grid grid-cols-2 gap-4">
          <button
            type="button"
            onClick={() => onNavigate('scholars', 'push')}
            className="bg-[#1c2026] hover:bg-[#adc6ff]/10 transition-all rounded-xl p-6 flex flex-col items-center justify-center gap-3 border border-[#424754]/20 group cursor-pointer"
          >
            <UserPlus className="w-7 h-7 text-[#adc6ff] group-hover:scale-110 transition-transform" />
            <span className="text-sm font-bold text-white">Invite Scholar</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('communications', 'push')}
            className="bg-[#1c2026] hover:bg-[#ffb786]/10 transition-all rounded-xl p-6 flex flex-col items-center justify-center gap-3 border border-[#424754]/20 group cursor-pointer"
          >
            <Megaphone className="w-7 h-7 text-[#ffb786] group-hover:scale-110 transition-transform" />
            <span className="text-sm font-bold text-white">Publish Ad</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('users', 'push')}
            className="bg-[#1c2026] hover:bg-[#adc6ff]/10 transition-all rounded-xl p-6 flex flex-col items-center justify-center gap-3 border border-[#424754]/20 group cursor-pointer"
          >
            <ShieldBan className="w-7 h-7 text-[#adc6ff] group-hover:scale-110 transition-transform" />
            <span className="text-sm font-bold text-white">Global Bans</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('analytics', 'push')}
            className="bg-[#262a31] hover:bg-[#31353c] rounded-xl p-6 flex flex-col items-center justify-center gap-3 border border-[#424754]/30 group relative overflow-hidden cursor-pointer"
          >
            <BarChart3 className="w-7 h-7 text-white group-hover:scale-110 transition-transform" />
            <span className="text-sm font-bold text-white">Deep Analytics</span>
          </button>
        </div>
      </div>

      <footer className="py-6 text-center border-t border-[#424754]/20 mt-8">
        <p className="text-[11px] text-[#8c909f] font-semibold tracking-wider">
          Okkhor Enterprise Administration · All operations encrypted and audited
        </p>
      </footer>
    </div>
  );
};
