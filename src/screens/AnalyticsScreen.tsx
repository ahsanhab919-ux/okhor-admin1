import React, { useState } from 'react';
import {
  Download,
  TrendingUp,
  CheckCircle2,
  Clock,
  ShieldCheck,
  Plus,
  X,
} from 'lucide-react';

interface AnalyticsScreenProps {
  onNotify: (message: string) => void;
}

const RETENTION_DATA = {
  '30d': [100, 88, 76, 70, 66, 64, 62, 61, 60, 59],
  '90d': [100, 91, 82, 77, 73, 70, 68, 66, 65, 64],
};

export const AnalyticsScreen: React.FC<AnalyticsScreenProps> = ({ onNotify }) => {
  const [period, setPeriod] = useState<'30d' | '90d'>('30d');
  const [contentFilter, setContentFilter] = useState('All Content');
  const [reportModalOpen, setReportModalOpen] = useState(false);
  const [reportName, setReportName] = useState('Q4 Retention & Drop-off Audit');

  const retentionBars = RETENTION_DATA[period];
  const multiplier = contentFilter === 'Video Tutorials' ? 1.08 : contentFilter === 'Live Streams' ? 0.92 : 1;

  const handleExport = () => {
    const csv = [
      'Metric,Value,Period,Segment',
      `W4 Retention,${period === '30d' ? '64.2%' : '68.4%'},${period},${contentFilter}`,
      `Avg Watch Time,42m 12s,${period},${contentFilter}`,
      `Completion Rate,78.4%,${period},${contentFilter}`,
      `Paid Enrollment,2400,${period},${contentFilter}`,
    ].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `okkhor-analytics-${period}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    onNotify('Analytics intelligence report exported');
  };

  return (
    <div className="p-6 sm:p-8 space-y-8 bg-[#0a0e14] min-h-full">
      {/* Filter Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-[#181c22] p-5 rounded-xl border border-[#424754]/20">
        <div>
          <h2 className="text-2xl font-bold font-headline text-white tracking-tight">
            Intelligence Canvas
          </h2>
          <p className="text-sm text-[#c2c6d6]">
            Real-time engagement and conversion mapping.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex bg-[#31353c] p-1 rounded-lg">
            <button
              type="button"
              onClick={() => setPeriod('30d')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                period === '30d' ? 'bg-[#1c2026] text-[#adc6ff] shadow' : 'text-[#c2c6d6] hover:text-white'
              }`}
            >
              Last 30 Days
            </button>
            <button
              type="button"
              onClick={() => setPeriod('90d')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                period === '90d' ? 'bg-[#1c2026] text-[#adc6ff] shadow' : 'text-[#c2c6d6] hover:text-white'
              }`}
            >
              Last 90 Days
            </button>
          </div>

          <select
            value={contentFilter}
            onChange={(e) => setContentFilter(e.target.value)}
            className="bg-[#31353c] border-none text-xs font-semibold text-white rounded-lg px-4 py-2 focus:outline-none focus:ring-1 focus:ring-[#adc6ff]"
          >
            <option>All Content</option>
            <option>Video Tutorials</option>
            <option>Live Streams</option>
            <option>Interactive Lab</option>
          </select>

          <button
            type="button"
            onClick={handleExport}
            className="technical-gradient text-[#00285d] px-4 py-2 rounded-lg text-sm font-bold shadow-lg flex items-center gap-2 cursor-pointer hover:brightness-105"
          >
            <Download className="w-4 h-4" />
            <span>Export</span>
          </button>
        </div>
      </div>

      {/* Top Row: Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Retention Curve */}
        <div className="bg-[#1c2026] p-6 rounded-xl border border-[#424754]/20">
          <div className="flex items-center justify-between mb-8">
            <div>
              <p className="text-xs font-bold text-[#c2c6d6] uppercase tracking-widest mb-1">
                User Retention
              </p>
              <h3 className="text-xl font-headline font-bold text-white">Churn Analysis</h3>
            </div>
            <div className="text-right">
              <span className="text-2xl font-headline font-black text-[#adc6ff] font-mono tabular-nums">
                {period === '30d' ? '64.2%' : '68.4%'}
              </span>
              <p className="text-[11px] text-[#adc6ff]/80">W4 Retention</p>
            </div>
          </div>

          <div className="h-48 flex items-end gap-1.5">
            {retentionBars.map((val, idx) => (
              <div
                key={idx}
                title={`Interval ${idx + 1}: ${Math.min(100, Math.round(val * multiplier))}%`}
                className={`flex-1 rounded-t-sm transition-all cursor-pointer ${
                  idx === 5
                    ? 'bg-[#adc6ff]/45 hover:bg-[#adc6ff]/70'
                    : 'bg-[#adc6ff]/20 hover:bg-[#adc6ff]/45'
                }`}
                style={{ height: `${Math.min(100, Math.round(val * multiplier))}%` }}
              />
            ))}
          </div>

          <div className="flex justify-between mt-4 text-[11px] text-[#c2c6d6] font-mono">
            <span>Day 0</span>
            <span>Day 7</span>
            <span>Day 14</span>
            <span>{period === '30d' ? 'Day 30' : 'Day 90'}</span>
          </div>
        </div>

        {/* Conversion Funnel */}
        <div className="bg-[#1c2026] p-6 rounded-xl border border-[#424754]/20">
          <div className="flex items-center justify-between mb-8">
            <div>
              <p className="text-xs font-bold text-[#c2c6d6] uppercase tracking-widest mb-1">
                Acquisition
              </p>
              <h3 className="text-xl font-headline font-bold text-white">Conversion Funnel</h3>
            </div>
            <span className="text-xs font-bold text-[#ffb786] font-mono tabular-nums">+12% vs LY</span>
          </div>

          <div className="space-y-4">
            {[
              { label: 'Landing Page', count: '124.5k', width: '100%', accent: false },
              { label: 'Course Preview', count: '48.2k', width: '40%', accent: false },
              { label: 'Registration', count: '12.1k', width: '15%', accent: false },
              { label: 'Paid Enrollment', count: '2.4k', width: '6%', accent: true },
            ].map((stage) => (
              <div key={stage.label}>
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="text-[#c2c6d6]">{stage.label}</span>
                  <span className="text-white font-bold font-mono tabular-nums">{stage.count}</span>
                </div>
                <div className="h-3 bg-[#31353c] rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full ${
                      stage.accent
                        ? 'bg-gradient-to-r from-[#ffb786] to-[#df7412]'
                        : 'bg-gradient-to-r from-[#adc6ff] to-[#4d8eff]'
                    }`}
                    style={{ width: stage.width }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Middle Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-[#1c2026] p-5 rounded-xl flex flex-col justify-between border border-[#424754]/20">
          <div>
            <Clock className="w-5 h-5 text-[#adc6ff] mb-3" />
            <p className="text-xs text-[#c2c6d6] font-medium">Avg. Watch Time</p>
            <h4 className="text-2xl font-headline font-black text-white tabular-nums mt-1">
              {period === '30d' ? '42m 12s' : '46m 05s'}
            </h4>
          </div>
          <div className="mt-4 flex items-center gap-1.5 text-xs text-[#ffb786]">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>8% higher than average</span>
          </div>
        </div>

        <div className="bg-[#1c2026] p-5 rounded-xl flex flex-col justify-between border border-[#424754]/20">
          <div>
            <CheckCircle2 className="w-5 h-5 text-[#adc6ff] mb-3" />
            <p className="text-xs text-[#c2c6d6] font-medium">Completion Rate</p>
            <h4 className="text-2xl font-headline font-black text-white tabular-nums mt-1">
              {period === '30d' ? '78.4%' : '81.1%'}
            </h4>
          </div>
          <div className="mt-4 flex items-center gap-1.5 text-xs text-[#adc6ff]">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Optimal performance</span>
          </div>
        </div>

        <div className="bg-[#1c2026] p-5 rounded-xl flex flex-col justify-between lg:col-span-2 border border-[#424754]/20">
          <div className="flex justify-between items-start mb-4">
            <div>
              <p className="text-xs text-[#c2c6d6] font-medium">Drop-off Moments</p>
              <h4 className="text-sm font-headline font-bold text-white mt-0.5">
                Intro to Neural Networks
              </h4>
            </div>
            <span className="text-xs font-bold text-[#ffb4ab] font-mono tabular-nums">
              High Exit @ 12:40
            </span>
          </div>
          <div className="h-12 bg-[#31353c] rounded-lg flex items-center px-4 gap-4">
            <div className="flex-1 h-1.5 bg-[#424754]/40 rounded-full relative">
              <div className="absolute left-0 top-0 h-full bg-[#adc6ff] w-[65%] rounded-full" />
              <div className="absolute left-[65%] -top-1 h-3.5 w-3.5 bg-[#ffb4ab] border-2 border-[#10141a] rounded-full" />
            </div>
            <span className="text-[11px] font-bold text-[#c2c6d6] font-mono tabular-nums">
              Total: 45:00
            </span>
          </div>
        </div>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-[#1c2026] p-6 rounded-xl flex flex-col border border-[#424754]/20">
          <h3 className="text-sm font-headline font-bold text-white mb-6 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#adc6ff]" />
            <span>Platform Vitality</span>
          </h3>
          <div className="space-y-5 flex-1 text-xs">
            <div className="flex items-center justify-between">
              <span className="font-medium text-[#dfe2eb]">Server Uptime</span>
              <span className="font-bold text-emerald-400 font-mono tabular-nums">99.98%</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="font-medium text-[#dfe2eb]">API Latency</span>
              <span className="font-bold text-white font-mono tabular-nums">124ms</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="font-medium text-[#dfe2eb]">Error Rate</span>
              <span className="font-bold text-[#ffb786] font-mono tabular-nums">0.04%</span>
            </div>
          </div>
          <div className="mt-8 p-3.5 bg-[#262a31] rounded-lg border border-[#424754]/20">
            <div className="flex justify-between items-center text-[10px] uppercase tracking-wider font-bold text-[#c2c6d6] mb-2">
              <span>Resource Load</span>
              <span className="font-mono tabular-nums">62% / 85% Cap</span>
            </div>
            <div className="h-1.5 bg-[#31353c] rounded-full overflow-hidden">
              <div className="h-full bg-[#adc6ff] w-[62%]" />
            </div>
          </div>
        </div>

        <div className="lg:col-span-2 bg-[#1c2026] rounded-xl overflow-hidden flex flex-col border border-[#424754]/20">
          <div className="p-6 border-b border-[#424754]/20 flex justify-between items-center">
            <h3 className="text-sm font-headline font-bold text-white">Weekly Enrollment Cohorts</h3>
            <div className="flex gap-4 text-[11px] font-bold text-[#c2c6d6]">
              <span>New</span>
              <span aria-hidden="true">·</span>
              <span className="text-[#adc6ff]">Retained</span>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="bg-[#262a31] text-[#c2c6d6]">
                  <th className="px-6 py-4 font-bold uppercase tracking-wider text-[10px]">Cohort Date</th>
                  <th className="px-6 py-4 font-bold uppercase tracking-wider text-[10px]">Size</th>
                  <th className="px-6 py-4 font-bold uppercase tracking-wider text-[10px]">Week 1</th>
                  <th className="px-6 py-4 font-bold uppercase tracking-wider text-[10px]">Week 2</th>
                  <th className="px-6 py-4 font-bold uppercase tracking-wider text-[10px]">Week 4</th>
                  <th className="px-6 py-4 font-bold uppercase tracking-wider text-[10px]">Week 8</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#424754]/15 font-mono tabular-nums">
                {[
                  { date: 'Oct 23 - Oct 29', size: '4,210', w1: '88%', w2: '72%', w4: '64%', w8: '52%' },
                  { date: 'Oct 16 - Oct 22', size: '3,850', w1: '84%', w2: '68%', w4: '58%', w8: '45%' },
                  { date: 'Oct 09 - Oct 15', size: '5,120', w1: '92%', w2: '78%', w4: '71%', w8: '62%' },
                ].map((row) => (
                  <tr key={row.date} className="hover:bg-[#31353c]/50 transition-colors">
                    <td className="px-6 py-4 font-sans font-bold text-white">{row.date}</td>
                    <td className="px-6 py-4 text-[#c2c6d6]">{row.size}</td>
                    <td className="px-6 py-4 bg-[#adc6ff]/30 text-white font-bold">{row.w1}</td>
                    <td className="px-6 py-4 bg-[#adc6ff]/25 text-white font-bold">{row.w2}</td>
                    <td className="px-6 py-4 bg-[#adc6ff]/20 text-white font-bold">{row.w4}</td>
                    <td className="px-6 py-4 bg-[#adc6ff]/15 text-white font-bold">{row.w8}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* FAB for Custom Report */}
      <button
        type="button"
        onClick={() => setReportModalOpen(true)}
        aria-label="Create custom analytics report"
        className="fixed bottom-8 right-8 h-14 w-14 rounded-full technical-gradient text-[#00285d] shadow-2xl flex items-center justify-center hover:scale-105 active:scale-95 transition-all z-40 cursor-pointer"
      >
        <Plus className="w-6 h-6" />
      </button>

      {reportModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <div className="bg-[#1c2026] border border-[#424754]/40 rounded-xl max-w-md w-full p-6 space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-bold text-white font-headline">Create Custom Report</h3>
              <button
                type="button"
                onClick={() => setReportModalOpen(false)}
                className="p-1 text-[#8c909f] hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-[#c2c6d6] uppercase tracking-wider block">
                Report Title
              </label>
              <input
                type="text"
                value={reportName}
                onChange={(e) => setReportName(e.target.value)}
                className="w-full bg-[#262a31] rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#adc6ff]/40"
              />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setReportModalOpen(false)}
                className="px-4 py-2 rounded-lg bg-[#262a31] text-xs font-semibold text-white"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  setReportModalOpen(false);
                  handleExport();
                  onNotify(`Generated "${reportName}"`);
                }}
                className="px-4 py-2 rounded-lg technical-gradient text-[#00285d] text-xs font-bold"
              >
                Generate &amp; Download
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
