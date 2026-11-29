import React, { useMemo, useState } from 'react';
import {
  TrendingUp,
  Eye,
  ShieldAlert,
  Star,
  Laptop,
  Smartphone,
  Globe,
  ChevronLeft,
  ChevronRight,
  X,
} from 'lucide-react';
import { AuditLogEntry, LearnerUser } from '../types';
import { SafeImage } from '../components/SafeImage';

interface UsersScreenProps {
  onNotify: (message: string) => void;
  users: LearnerUser[];
  onToggleSuspend: (id: string) => void;
  onUpdateRole: (id: string, role: LearnerUser['role']) => void;
  auditLogs: AuditLogEntry[];
  onToggleIpLock: (id: string) => void;
}

export const UsersScreen: React.FC<UsersScreenProps> = ({
  onNotify,
  users,
  onToggleSuspend,
  onUpdateRole,
  auditLogs,
  onToggleIpLock,
}) => {
  const [planFilter, setPlanFilter] = useState<'All' | 'Premium' | 'Free'>('All');
  const [search, setSearch] = useState('');
  const [editingUser, setEditingUser] = useState<LearnerUser | null>(null);
  const [historyOpen, setHistoryOpen] = useState(false);

  const filteredUsers = useMemo(() => {
    return users.filter((u) => {
      if (planFilter !== 'All' && u.plan !== planFilter) return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        return u.name.toLowerCase().includes(q) || u.emailMasked.toLowerCase().includes(q);
      }
      return true;
    });
  }, [users, planFilter, search]);

  const suspendedCount = users.filter((u) => u.status === 'Suspended').length + 41;

  return (
    <div className="flex flex-col xl:flex-row min-h-[calc(100vh-4rem)] bg-[#181c22]">
      {/* User Table Canvas */}
      <section className="flex-1 p-6 sm:p-8 overflow-y-auto custom-scrollbar">
        <div className="max-w-6xl mx-auto space-y-8">
          {/* Header Actions & Filters */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <h2 className="text-3xl font-extrabold font-headline text-white tracking-tight">
                User Management
              </h2>
              <p className="text-[#c2c6d6] text-sm mt-1">
                Manage all learners, track activity, and control access permissions.
              </p>
            </div>

            <div className="flex items-center gap-2 bg-[#1c2026] rounded-xl p-1">
              {(['All', 'Premium', 'Free'] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setPlanFilter(tab)}
                  className={`px-4 py-2 rounded-lg text-sm font-bold transition-colors cursor-pointer whitespace-nowrap ${
                    planFilter === tab
                      ? 'bg-[#4d8eff] text-[#00285d]'
                      : 'text-[#c2c6d6] hover:text-white'
                  }`}
                >
                  {tab === 'All' ? 'All Users' : tab}
                </button>
              ))}
            </div>
          </div>

          {/* Statistics Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="bg-[#1c2026] p-6 rounded-xl border border-[#424754]/20">
              <p className="text-xs font-bold text-[#c2c6d6] uppercase tracking-wider mb-2">
                Total Learners
              </p>
              <h3 className="text-2xl font-black text-white tabular-nums font-headline">12,482</h3>
              <div className="flex items-center gap-1 text-emerald-400 mt-2 text-xs font-bold">
                <TrendingUp className="w-3.5 h-3.5" />
                <span>12% growth</span>
              </div>
            </div>

            <div className="bg-[#1c2026] p-6 rounded-xl border border-[#424754]/20">
              <p className="text-xs font-bold text-[#c2c6d6] uppercase tracking-wider mb-2">
                Active Now
              </p>
              <h3 className="text-2xl font-black text-white tabular-nums font-headline">1,204</h3>
              <div className="flex items-center gap-1 text-[#adc6ff] mt-2 text-xs font-bold">
                <Eye className="w-3.5 h-3.5" />
                <span>Live Traffic</span>
              </div>
            </div>

            <div className="bg-[#1c2026] p-6 rounded-xl border border-[#424754]/20">
              <p className="text-xs font-bold text-[#c2c6d6] uppercase tracking-wider mb-2">
                Suspended
              </p>
              <h3 className="text-2xl font-black text-white tabular-nums font-headline">
                {suspendedCount}
              </h3>
              <div className="flex items-center gap-1 text-[#ffb4ab] mt-2 text-xs font-bold">
                <ShieldAlert className="w-3.5 h-3.5" />
                <span>Manual Review</span>
              </div>
            </div>

            <div className="bg-[#1c2026] p-6 rounded-xl border border-[#424754]/20">
              <p className="text-xs font-bold text-[#c2c6d6] uppercase tracking-wider mb-2">
                Premium Conversion
              </p>
              <h3 className="text-2xl font-black text-white tabular-nums font-headline">18.4%</h3>
              <div className="flex items-center gap-1 text-[#ffb786] mt-2 text-xs font-bold">
                <Star className="w-3.5 h-3.5" />
                <span>Target: 20%</span>
              </div>
            </div>
          </div>

          {/* Search Input */}
          <div>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Filter learners by name or masked email..."
              className="w-full sm:w-80 bg-[#1c2026] border border-[#424754]/30 rounded-lg px-4 py-2.5 text-sm text-white placeholder:text-[#8c909f] focus:outline-none focus:ring-2 focus:ring-[#adc6ff]/40"
            />
          </div>

          {/* User Table */}
          <div className="bg-[#1c2026] rounded-xl overflow-hidden shadow-xl border border-[#424754]/20">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#262a31] border-b border-[#424754]/20">
                    <th className="px-6 py-4 text-xs font-bold text-[#c2c6d6] uppercase tracking-wider">Learner</th>
                    <th className="px-6 py-4 text-xs font-bold text-[#c2c6d6] uppercase tracking-wider">Status</th>
                    <th className="px-6 py-4 text-xs font-bold text-[#c2c6d6] uppercase tracking-wider">Plan · Role</th>
                    <th className="px-6 py-4 text-xs font-bold text-[#c2c6d6] uppercase tracking-wider text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#424754]/15">
                  {filteredUsers.map((user) => (
                    <tr key={user.id} className="hover:bg-[#262a31]/60 transition-colors group">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-4">
                          {user.avatar ? (
                            <SafeImage
                              src={user.avatar}
                              alt={user.name}
                              fallbackInitials={user.initials}
                              className="w-10 h-10 rounded-full object-cover shrink-0"
                            />
                          ) : (
                            <div className="w-10 h-10 rounded-full bg-[#31353c] flex items-center justify-center text-[#adc6ff] font-black text-xs shrink-0">
                              {user.initials}
                            </div>
                          )}
                          <div>
                            <p className="text-sm font-bold text-white leading-none">{user.name}</p>
                            <p className="text-xs text-[#c2c6d6] mt-1 font-mono tracking-tight">
                              {user.emailMasked}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="px-6 py-4">
                        <span
                          className={`text-xs font-semibold ${
                            user.status === 'Active'
                              ? 'text-emerald-400'
                              : user.status === 'Suspended'
                              ? 'text-[#ffb4ab]'
                              : 'text-[#c2c6d6]'
                          }`}
                        >
                          {user.status}
                        </span>
                      </td>

                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2 text-xs font-mono">
                          <span
                            className={`font-bold uppercase ${
                              user.plan === 'Premium' ? 'text-[#adc6ff]' : 'text-[#c2c6d6]'
                            }`}
                          >
                            {user.plan}
                          </span>
                          <span className="text-[#8c909f]">·</span>
                          <span className="text-[#dfe2eb]">{user.role}</span>
                        </div>
                      </td>

                      <td className="px-6 py-4 text-right">
                        <div className="flex justify-end gap-2">
                          {user.status === 'Suspended' ? (
                            <button
                              type="button"
                              onClick={() => onToggleSuspend(user.id)}
                              className="px-3 py-1.5 text-xs font-bold bg-emerald-900 text-emerald-100 hover:bg-emerald-800 rounded-lg transition-colors cursor-pointer"
                            >
                              Reactivate
                            </button>
                          ) : null}
                          <button
                            type="button"
                            onClick={() => setEditingUser(user)}
                            className="px-3 py-1.5 text-xs font-bold bg-[#404a59] text-white hover:bg-[#31353c] rounded-lg transition-colors cursor-pointer"
                          >
                            Edit Role
                          </button>
                          {user.status !== 'Suspended' ? (
                            <button
                              type="button"
                              onClick={() => onToggleSuspend(user.id)}
                              className="px-3 py-1.5 text-xs font-bold bg-[#93000a] text-[#ffdad6] hover:bg-red-900 rounded-lg transition-colors cursor-pointer"
                            >
                              Suspend
                            </button>
                          ) : null}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="bg-[#262a31] px-6 py-4 flex items-center justify-between">
              <span className="text-xs text-[#c2c6d6] font-medium font-mono tabular-nums">
                Showing {filteredUsers.length} of 12,482 learners
              </span>
              <div className="flex gap-1">
                <button
                  type="button"
                  className="w-8 h-8 flex items-center justify-center rounded-lg bg-[#1c2026] hover:bg-[#31353c] text-[#c2c6d6]"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  className="w-8 h-8 flex items-center justify-center rounded-lg bg-[#4d8eff] text-[#00285d] font-bold text-xs tabular-nums"
                >
                  1
                </button>
                <button
                  type="button"
                  className="w-8 h-8 flex items-center justify-center rounded-lg bg-[#1c2026] hover:bg-[#31353c] text-[#c2c6d6]"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Activity Audit Log Side Panel */}
      <aside className="w-full xl:w-80 bg-[#1c2026] border-t xl:border-t-0 xl:border-l border-[#424754]/20 flex flex-col shrink-0">
        <div className="p-6 border-b border-[#424754]/20">
          <h3 className="text-lg font-bold font-headline text-white">Login Audit Log</h3>
          <p className="text-[11px] text-[#c2c6d6] font-semibold uppercase tracking-wider mt-1">
            Real-time security feed
          </p>
        </div>

        <div className="flex-1 overflow-y-auto custom-scrollbar p-6 space-y-6">
          {auditLogs.map((entry) => (
            <div key={entry.id} className="space-y-1.5 pb-4 border-b border-[#424754]/15 last:border-0">
              <p
                className={`text-[10px] font-bold uppercase font-mono ${
                  entry.outcome === 'Success'
                    ? 'text-[#adc6ff]'
                    : entry.outcome === 'Failed'
                    ? 'text-[#ffb4ab]'
                    : 'text-[#8c909f]'
                }`}
              >
                {entry.timeLabel}
              </p>
              <p className="text-sm font-semibold text-white">{entry.user}</p>
              <div className="flex items-center gap-2 text-[11px] text-[#c2c6d6] font-mono tabular-nums">
                {entry.device === 'iOS' ? (
                  <Smartphone className="w-3.5 h-3.5" />
                ) : entry.device === 'Linux' ? (
                  <Globe className="w-3.5 h-3.5" />
                ) : (
                  <Laptop className="w-3.5 h-3.5" />
                )}
                <span>
                  {entry.device} · IP: {entry.ip}
                </span>
              </div>
              {entry.outcome === 'Success' && (
                <div className="pt-1">
                  <span className="text-[10px] font-bold uppercase text-emerald-400">Success</span>
                </div>
              )}
              {entry.outcome === 'Failed' && (
                <div className="pt-1 flex items-center gap-3 text-[10px] font-bold">
                  <span className="text-[#ffb4ab] uppercase">
                    Failed ({entry.failCount}x)
                  </span>
                  <button
                    type="button"
                    onClick={() => onToggleIpLock(entry.id)}
                    className="text-[#ffb4ab] underline cursor-pointer"
                  >
                    {entry.locked ? 'IP Locked' : 'Lock IP'}
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="p-6 bg-[#262a31]/60 border-t border-[#424754]/20">
          <button
            type="button"
            onClick={() => setHistoryOpen(true)}
            className="w-full py-2.5 bg-[#1c2026] text-white text-xs font-bold rounded-lg hover:bg-[#31353c] transition-all border border-[#424754]/30 cursor-pointer"
          >
            View Full History
          </button>
        </div>
      </aside>

      {/* Edit Role Modal */}
      {editingUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <div className="bg-[#1c2026] border border-[#424754]/40 rounded-xl max-w-sm w-full p-6 space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-base font-bold text-white font-headline">
                Edit Role · {editingUser.name}
              </h3>
              <button
                type="button"
                onClick={() => setEditingUser(null)}
                className="p-1 text-[#8c909f] hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-2">
              {(['Learner', 'Mentor', 'Moderator'] as const).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => {
                    onUpdateRole(editingUser.id, r);
                    setEditingUser(null);
                    onNotify(`Updated ${editingUser.name} role to ${r}`);
                  }}
                  className={`w-full text-left px-4 py-3 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                    editingUser.role === r
                      ? 'bg-[#4d8eff] text-[#00285d]'
                      : 'bg-[#262a31] text-white hover:bg-[#31353c]'
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Full History Modal */}
      {historyOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <div className="bg-[#1c2026] border border-[#424754]/40 rounded-xl max-w-lg w-full p-6 space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-bold text-white font-headline">Extended Security Audit Log</h3>
              <button
                type="button"
                onClick={() => setHistoryOpen(false)}
                className="p-1 text-[#8c909f] hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-2 max-h-72 overflow-y-auto custom-scrollbar">
              {auditLogs.map((a) => (
                <div key={a.id} className="p-3 bg-[#181c22] rounded-lg flex justify-between text-xs font-mono">
                  <div>
                    <p className="text-white font-sans font-semibold">{a.user}</p>
                    <p className="text-[#8c909f]">{a.device} · {a.ip}</p>
                  </div>
                  <span className="text-[#adc6ff]">{a.timeLabel}</span>
                </div>
              ))}
            </div>
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setHistoryOpen(false)}
                className="px-4 py-2 rounded-lg technical-gradient text-[#00285d] text-xs font-bold"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
