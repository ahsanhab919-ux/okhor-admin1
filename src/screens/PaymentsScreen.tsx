import React, { useMemo, useState } from 'react';
import {
  Download,
  BarChart3,
  CreditCard,
  TrendingUp,
  GraduationCap,
  Clock,
  GitBranch,
  CheckCircle2,
  Search,
  Filter,
  ShieldCheck,
  Receipt,
  ShieldAlert,
  Send,
  X,
  Eye,
  EyeOff,
} from 'lucide-react';
import { ScreenId, TransactionRecord, TransitionType } from '../types';
import { SafeImage } from '../components/SafeImage';

interface PaymentsScreenProps {
  onNavigate: (screen: ScreenId, transition?: TransitionType) => void;
  onNotify: (message: string) => void;
  transactions: TransactionRecord[];
  onAddTransaction: (txn: TransactionRecord) => void;
}

export const PaymentsScreen: React.FC<PaymentsScreenProps> = ({
  onNavigate,
  onNotify,
  transactions,
  onAddTransaction,
}) => {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'ALL' | 'SECURE' | 'ENCRYPTED' | 'PROCESSING'>('ALL');
  const [unmaskPII, setUnmaskPII] = useState(false);
  const [selectedReceipt, setSelectedReceipt] = useState<TransactionRecord | null>(null);
  const [payoutModalOpen, setPayoutModalOpen] = useState(false);
  const [recipientName, setRecipientName] = useState('');
  const [payoutAmount, setPayoutAmount] = useState('1450.00');
  const [payoutMethod, setPayoutMethod] = useState('SWIFT');

  const filtered = useMemo(() => {
    return transactions.filter((t) => {
      if (statusFilter !== 'ALL' && t.securityStatus !== statusFilter) return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        return t.id.toLowerCase().includes(q) || t.recipient.toLowerCase().includes(q);
      }
      return true;
    });
  }, [transactions, statusFilter, search]);

  const handleDownloadCsv = () => {
    const header = 'Transaction ID,Recipient,Method,Amount USD,Status,Timestamp\n';
    const rows = filtered
      .map((t) => `${t.id},"${t.recipient}",${t.method},${t.amount.toFixed(2)},${t.securityStatus},"${t.timestamp}"`)
      .join('\n');
    const blob = new Blob([header + rows], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'okkhor-payments-ledger.csv';
    a.click();
    URL.revokeObjectURL(url);
    onNotify('Transactions CSV exported');
  };

  const handleCreatePayout = (e: React.FormEvent) => {
    e.preventDefault();
    const name = recipientName.trim() || 'Prof. Tariq Hasan';
    const amt = Math.max(1, Number(payoutAmount || 500));
    const initials = name
      .split(' ')
      .map((w) => w[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();
    onAddTransaction({
      id: `TXN-${Math.floor(1000 + Math.random() * 8999)}-${Math.floor(1000 + Math.random() * 8999)}`,
      recipient: name,
      initials,
      accountMasked: `**** **** 5510 (${payoutMethod})`,
      accountFull: `OKK-9910-4421-5510 (${payoutMethod})`,
      method: payoutMethod,
      amount: amt,
      securityStatus: 'PROCESSING',
      timestamp: 'Just now',
    });
    setRecipientName('');
    setPayoutModalOpen(false);
    onNotify(`Initiated $${amt.toFixed(2)} payout to ${name}`);
  };

  return (
    <div className="bg-[#10141a] p-6 sm:p-8 min-h-full pb-24">
      {/* Top Header */}
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
        <div>
          <h2 className="text-3xl font-extrabold font-headline tracking-tight text-white">
            Payments &amp; Revenue
          </h2>
          <p className="text-[#c2c6d6] text-sm mt-1">
            Manage global transactions and scholar settlements
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleDownloadCsv}
            className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#1c2026] hover:bg-[#262a31] transition-all text-[#dfe2eb] text-sm font-semibold border border-[#424754]/25 cursor-pointer whitespace-nowrap"
          >
            <Download className="w-4 h-4" />
            <span>Download CSV</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('analytics', 'push')}
            className="flex items-center gap-2 px-6 py-2.5 rounded-lg technical-gradient text-[#00285d] text-sm font-bold shadow-lg shadow-[#4d8eff]/20 hover:brightness-105 active:scale-95 transition-all cursor-pointer whitespace-nowrap"
          >
            <BarChart3 className="w-4 h-4" />
            <span>Generate Report</span>
          </button>
        </div>
      </header>

      {/* Bento Metric Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-[#181c22] p-6 rounded-xl border border-[#424754]/20">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs font-bold text-[#c2c6d6] uppercase tracking-widest mb-1">
                Total Revenue
              </p>
              <h3 className="text-3xl font-black font-headline text-white tabular-nums">
                $1,284,592.00
              </h3>
              <div className="flex items-center gap-2 mt-4 text-xs">
                <span className="flex items-center font-bold text-[#adc6ff] font-mono tabular-nums">
                  <TrendingUp className="w-3.5 h-3.5 mr-1" />
                  +12.4%
                </span>
                <span className="text-[#c2c6d6]">vs last month</span>
              </div>
            </div>
            <div className="w-10 h-10 rounded-lg bg-[#31353c] flex items-center justify-center text-[#adc6ff]">
              <CreditCard className="w-5 h-5" />
            </div>
          </div>
        </div>

        <div className="bg-[#181c22] p-6 rounded-xl border border-[#424754]/20">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs font-bold text-[#c2c6d6] uppercase tracking-widest mb-1">
                Scholar Payouts
              </p>
              <h3 className="text-3xl font-black font-headline text-white tabular-nums">
                $842,104.50
              </h3>
              <div className="flex items-center gap-1.5 mt-4 text-xs text-[#c2c6d6]">
                <Clock className="w-3.5 h-3.5 text-[#ffb786]" />
                <span>Next payout in 4 days</span>
              </div>
            </div>
            <div className="w-10 h-10 rounded-lg bg-[#31353c] flex items-center justify-center text-[#ffb786]">
              <GraduationCap className="w-5 h-5" />
            </div>
          </div>
        </div>

        <div className="bg-[#181c22] p-6 rounded-xl border border-[#424754]/20">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs font-bold text-[#c2c6d6] uppercase tracking-widest mb-1">
                Okkhor Commissions
              </p>
              <h3 className="text-3xl font-black font-headline text-white tabular-nums">
                $442,487.50
              </h3>
              <div className="flex items-center gap-1.5 mt-4 text-xs text-[#c2c6d6]">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#adc6ff]" />
                <span>35% Platform Margin</span>
              </div>
            </div>
            <div className="w-10 h-10 rounded-lg bg-[#31353c] flex items-center justify-center text-[#bdc7d9]">
              <GitBranch className="w-5 h-5" />
            </div>
          </div>
        </div>
      </div>

      {/* Transactions Table */}
      <section className="bg-[#1c2026] rounded-xl overflow-hidden shadow-xl border border-[#424754]/20">
        <div className="p-6 border-b border-[#424754]/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <h4 className="text-lg font-bold font-headline text-white">Recent Transactions</h4>
            <span className="text-xs font-mono text-[#8c909f]">· Live Feed</span>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="relative">
              <Search className="w-4 h-4 text-[#8c909f] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by ID or scholar..."
                className="bg-[#262a31] border-none rounded-lg pl-9 pr-4 py-2 text-xs w-56 sm:w-64 focus:outline-none focus:ring-1 focus:ring-[#adc6ff] text-white placeholder:text-[#8c909f]"
              />
            </div>

            <div className="flex items-center gap-1 bg-[#262a31] p-1 rounded-lg">
              <Filter className="w-3.5 h-3.5 text-[#8c909f] ml-2 mr-1" />
              {(['ALL', 'SECURE', 'ENCRYPTED', 'PROCESSING'] as const).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setStatusFilter(s)}
                  className={`px-2.5 py-1 rounded text-[11px] font-bold cursor-pointer ${
                    statusFilter === s ? 'bg-[#1c2026] text-[#adc6ff]' : 'text-[#c2c6d6]'
                  }`}
                >
                  {s === 'ALL' ? 'All' : s}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#181c22]">
                <th className="px-6 py-4 text-[11px] font-black text-[#c2c6d6] uppercase tracking-wider">Transaction ID</th>
                <th className="px-6 py-4 text-[11px] font-black text-[#c2c6d6] uppercase tracking-wider">Recipient / Method</th>
                <th className="px-6 py-4 text-[11px] font-black text-[#c2c6d6] uppercase tracking-wider">Amount</th>
                <th className="px-6 py-4 text-[11px] font-black text-[#c2c6d6] uppercase tracking-wider">Security Status</th>
                <th className="px-6 py-4 text-[11px] font-black text-[#c2c6d6] uppercase tracking-wider">Date</th>
                <th className="px-6 py-4 text-[11px] font-black text-[#c2c6d6] uppercase tracking-wider text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#424754]/15">
              {filtered.map((txn) => (
                <tr key={txn.id} className="hover:bg-[#262a31]/50 transition-colors">
                  <td className="px-6 py-4">
                    <span className="font-mono text-xs text-[#adc6ff] font-medium tabular-nums">
                      {txn.id}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      {txn.avatar ? (
                        <SafeImage
                          src={txn.avatar}
                          alt={txn.recipient}
                          fallbackInitials={txn.initials}
                          className="w-8 h-8 rounded-full object-cover shrink-0"
                        />
                      ) : (
                        <div className="w-8 h-8 rounded-full bg-[#31353c] flex items-center justify-center text-xs font-bold text-white shrink-0">
                          {txn.initials}
                        </div>
                      )}
                      <div>
                        <p className="text-xs font-bold text-white leading-tight">{txn.recipient}</p>
                        <p className="text-[11px] text-[#c2c6d6] font-mono tabular-nums mt-0.5">
                          {unmaskPII ? txn.accountFull : txn.accountMasked}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-xs font-bold text-white font-mono tabular-nums">
                      ${txn.amount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 text-xs">
                      <span
                        className={`flex items-center gap-1 font-bold ${
                          txn.securityStatus === 'PROCESSING' ? 'text-[#ffb786]' : 'text-[#adc6ff]'
                        }`}
                      >
                        <ShieldCheck className="w-3.5 h-3.5" />
                        <span>{txn.securityStatus}</span>
                      </span>
                      {txn.complianceNote && (
                        <span className="text-[11px] text-[#8c909f] font-mono">· {txn.complianceNote}</span>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-xs text-[#c2c6d6] font-mono tabular-nums">{txn.timestamp}</span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button
                      type="button"
                      onClick={() => setSelectedReceipt(txn)}
                      aria-label={`View receipt for ${txn.id}`}
                      className="p-2 rounded-lg hover:bg-[#31353c] text-[#c2c6d6] hover:text-white transition-all cursor-pointer"
                    >
                      <Receipt className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="p-4 bg-[#181c22]/60 border-t border-[#424754]/20 flex items-center justify-between text-xs">
          <p className="text-[#c2c6d6] font-mono tabular-nums">
            Showing {filtered.length} of 1,284 transactions
          </p>
          <span className="font-bold text-white font-mono tabular-nums">Page 1 of 128</span>
        </div>
      </section>

      {/* Fraud Prevention & Dynamic Masking Notice */}
      <div className="mt-8 flex flex-col lg:flex-row lg:items-center gap-6 p-5 bg-[#181c22] rounded-xl border border-[#ffb786]/30">
        <ShieldAlert className="w-7 h-7 text-[#ffb786] shrink-0" />
        <div className="flex-1">
          <h5 className="text-xs font-bold text-white uppercase tracking-wider">
            Dynamic Data Masking Active
          </h5>
          <p className="text-xs text-[#c2c6d6] leading-relaxed mt-1">
            Financial data and banking PII are masked by default. Administrator override required for full account number exposure.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-5">
          <button
            type="button"
            onClick={() => {
              setUnmaskPII((v) => !v);
              onNotify(unmaskPII ? 'Banking PII masked' : 'Admin override: Full banking numbers revealed');
            }}
            className="px-3.5 py-2 rounded-lg bg-[#262a31] hover:bg-[#31353c] text-xs font-bold text-[#adc6ff] flex items-center gap-1.5 cursor-pointer"
          >
            {unmaskPII ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
            <span>{unmaskPII ? 'Mask PII' : 'Reveal PII'}</span>
          </button>
          <div className="flex flex-col items-end">
            <span className="text-[10px] font-bold text-[#8c909f] uppercase">PCI Level</span>
            <span className="text-xs font-bold text-white">Tier 1 Certified</span>
          </div>
          <div className="flex flex-col items-end">
            <span className="text-[10px] font-bold text-[#8c909f] uppercase">Encryption</span>
            <span className="text-xs font-bold text-white font-mono">AES-256 GCM</span>
          </div>
        </div>
      </div>

      {/* FAB for New Payout */}
      <button
        type="button"
        onClick={() => setPayoutModalOpen(true)}
        aria-label="New Payout"
        className="fixed bottom-8 right-8 w-14 h-14 technical-gradient text-[#00285d] rounded-full shadow-2xl shadow-[#4d8eff]/40 flex items-center justify-center hover:scale-105 active:scale-95 transition-all z-40 group cursor-pointer"
      >
        <Send className="w-6 h-6" />
      </button>

      {/* Receipt Modal */}
      {selectedReceipt && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <div className="bg-[#1c2026] border border-[#424754]/40 rounded-xl max-w-md w-full p-6 space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-bold text-white font-headline">Settlement Receipt</h3>
              <button
                type="button"
                onClick={() => setSelectedReceipt(null)}
                className="p-1 text-[#8c909f] hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="bg-[#181c22] p-4 rounded-lg space-y-2.5 text-xs font-mono">
              <div className="flex justify-between">
                <span className="text-[#8c909f]">Reference</span>
                <span className="text-[#adc6ff]">{selectedReceipt.id}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#8c909f]">Recipient</span>
                <span className="text-white font-sans font-semibold">{selectedReceipt.recipient}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#8c909f]">Account</span>
                <span className="text-white">{unmaskPII ? selectedReceipt.accountFull : selectedReceipt.accountMasked}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#8c909f]">Amount</span>
                <span className="text-white font-bold tabular-nums">${selectedReceipt.amount.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#8c909f]">Status</span>
                <span className="text-[#ffb786]">{selectedReceipt.securityStatus}</span>
              </div>
            </div>
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setSelectedReceipt(null)}
                className="px-4 py-2 rounded-lg technical-gradient text-[#00285d] text-xs font-bold"
              >
                Close Receipt
              </button>
            </div>
          </div>
        </div>
      )}

      {/* New Payout Modal */}
      {payoutModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <form
            onSubmit={handleCreatePayout}
            className="bg-[#1c2026] border border-[#424754]/40 rounded-xl max-w-md w-full p-6 space-y-4"
          >
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-bold text-white font-headline">Initiate Scholar Payout</h3>
              <button
                type="button"
                onClick={() => setPayoutModalOpen(false)}
                className="p-1 text-[#8c909f] hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-3 text-sm">
              <div>
                <label className="text-xs font-bold text-[#c2c6d6] uppercase tracking-wider block mb-1.5">
                  Scholar Recipient
                </label>
                <input
                  type="text"
                  required
                  value={recipientName}
                  onChange={(e) => setRecipientName(e.target.value)}
                  placeholder="e.g. Dr. Arnab Sen"
                  className="w-full bg-[#262a31] rounded-lg px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-[#adc6ff]/40"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-[#c2c6d6] uppercase tracking-wider block mb-1.5">
                    Amount (USD)
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    min="1"
                    required
                    value={payoutAmount}
                    onChange={(e) => setPayoutAmount(e.target.value)}
                    className="w-full bg-[#262a31] rounded-lg px-4 py-2.5 text-white font-mono tabular-nums focus:outline-none focus:ring-2 focus:ring-[#adc6ff]/40"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-[#c2c6d6] uppercase tracking-wider block mb-1.5">
                    Rail
                  </label>
                  <select
                    value={payoutMethod}
                    onChange={(e) => setPayoutMethod(e.target.value)}
                    className="w-full bg-[#262a31] rounded-lg px-3 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-[#adc6ff]/40"
                  >
                    <option value="SWIFT">SWIFT</option>
                    <option value="PayPal">PayPal</option>
                    <option value="Wire">Wire</option>
                  </select>
                </div>
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setPayoutModalOpen(false)}
                className="px-4 py-2 rounded-lg bg-[#262a31] text-xs font-semibold text-white"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-lg technical-gradient text-[#00285d] text-xs font-bold"
              >
                Dispatch Settlement
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
