import React, { useMemo, useState } from 'react';
import {
  Plus,
  CheckCircle2,
  Search,
  Film,
  FileText,
  StickyNote,
  MoreVertical,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { ContentAsset, ScreenId, TransitionType } from '../types';
import { SafeImage } from '../components/SafeImage';

interface ContentScreenProps {
  onNavigate: (screen: ScreenId, transition?: TransitionType) => void;
  onNotify: (message: string) => void;
  assets: ContentAsset[];
  onUpdateAssetStatus: (id: string, status: ContentAsset['status']) => void;
}

const TABS: ContentAsset['status'][] = ['Published', 'Draft', 'Pending Review', 'Archived'];
const CATEGORIES: ContentAsset['category'][] = ['Science', 'Tech', 'Business', 'Humanities'];

export const ContentScreen: React.FC<ContentScreenProps> = ({
  onNavigate,
  onNotify,
  assets,
  onUpdateAssetStatus,
}) => {
  const [activeTab, setActiveTab] = useState<ContentAsset['status'] | 'All'>('All');
  const [search, setSearch] = useState('');
  const [difficulty, setDifficulty] = useState('All');
  const [subject, setSubject] = useState('All');
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    return assets.filter((item) => {
      if (activeTab !== 'All' && item.status !== activeTab) return false;
      if (difficulty !== 'All' && item.difficulty !== difficulty) return false;
      if (subject !== 'All' && item.category !== subject) return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        if (
          !item.title.toLowerCase().includes(q) &&
          !item.id.toLowerCase().includes(q) &&
          !item.author.toLowerCase().includes(q)
        ) {
          return false;
        }
      }
      return true;
    });
  }, [assets, activeTab, difficulty, subject, search]);

  const publishedCount = assets.filter((a) => a.status === 'Published').length + 889;
  const reviewCount = assets.filter((a) => a.status === 'Pending Review').length + 41;
  const totalCount = assets.length + 1278;

  return (
    <div className="p-6 sm:p-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-6">
        <div>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-headline text-white tracking-tight">
            Content Library
          </h2>
          <p className="text-[#c2c6d6] mt-2 max-w-md text-sm">
            Manage and curate educational resources across all disciplines and difficulty levels.
          </p>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('bulk-upload', 'push')}
          className="technical-gradient text-[#00285d] px-6 py-3 rounded-xl font-bold flex items-center gap-2 shadow-xl shadow-[#4d8eff]/20 hover:brightness-105 active:scale-95 transition-all cursor-pointer text-sm whitespace-nowrap shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Create New Content</span>
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-[#1c2026] rounded-xl p-5 flex flex-col justify-between h-32 border border-[#424754]/20">
          <span className="text-[#c2c6d6] text-xs font-bold uppercase tracking-widest">Total Assets</span>
          <div className="flex items-end justify-between">
            <span className="text-3xl font-black text-white font-headline tabular-nums">
              {totalCount.toLocaleString()}
            </span>
            <span className="text-[#adc6ff] text-xs font-bold font-mono tabular-nums">+12%</span>
          </div>
        </div>

        <div className="bg-[#1c2026] rounded-xl p-5 flex flex-col justify-between h-32 border border-[#424754]/20">
          <span className="text-[#c2c6d6] text-xs font-bold uppercase tracking-widest">In Review</span>
          <div className="flex items-end justify-between">
            <span className="text-3xl font-black text-white font-headline tabular-nums">{reviewCount}</span>
            <span className="text-[#ffb786] text-xs font-bold">Needs Action</span>
          </div>
        </div>

        <div className="bg-[#1c2026] rounded-xl p-5 flex flex-col justify-between h-32 border border-[#424754]/20">
          <span className="text-[#c2c6d6] text-xs font-bold uppercase tracking-widest">Live Content</span>
          <div className="flex items-end justify-between">
            <span className="text-3xl font-black text-white font-headline tabular-nums">{publishedCount}</span>
            <CheckCircle2 className="w-5 h-5 text-emerald-400" />
          </div>
        </div>

        <div className="bg-[#1c2026] rounded-xl p-5 flex flex-col justify-between h-32 border border-[#424754]/20">
          <span className="text-[#c2c6d6] text-xs font-bold uppercase tracking-widest">Storage Used</span>
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-bold font-mono tabular-nums">
              <span className="text-white">72%</span>
              <span className="text-[#c2c6d6]">1.4 TB / 2.0 TB</span>
            </div>
            <div className="w-full bg-[#31353c] rounded-full h-1.5 overflow-hidden">
              <div className="bg-[#adc6ff] h-full w-[72%] rounded-full" />
            </div>
          </div>
        </div>
      </div>

      {/* Filters & Tabs */}
      <div className="bg-[#181c22] rounded-xl p-6 mb-8 border border-[#424754]/20">
        <div className="flex flex-col lg:flex-row gap-5 items-start lg:items-center">
          <div className="flex flex-wrap bg-[#0a0e14] p-1 rounded-xl gap-1">
            <button
              type="button"
              onClick={() => setActiveTab('All')}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                activeTab === 'All' ? 'bg-[#1c2026] text-[#adc6ff]' : 'text-[#c2c6d6] hover:text-white'
              }`}
            >
              All
            </button>
            {TABS.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                  activeTab === tab ? 'bg-[#1c2026] text-[#adc6ff]' : 'text-[#c2c6d6] hover:text-white'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="flex-1 w-full flex flex-wrap items-center gap-3">
            <div className="relative flex-1 min-w-[220px]">
              <Search className="w-4 h-4 text-[#8c909f] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Filter by title, author, or ID..."
                className="w-full bg-[#262a31] border border-[#424754]/30 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white placeholder:text-[#8c909f] focus:outline-none focus:ring-2 focus:ring-[#adc6ff]/30"
              />
            </div>

            <select
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value)}
              className="bg-[#262a31] border border-[#424754]/30 rounded-xl px-4 py-2.5 text-sm font-semibold text-white focus:outline-none focus:ring-2 focus:ring-[#adc6ff]/30"
            >
              <option value="All">Difficulty: All</option>
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
              <option value="General">General</option>
            </select>

            <select
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="bg-[#262a31] border border-[#424754]/30 rounded-xl px-4 py-2.5 text-sm font-semibold text-white focus:outline-none focus:ring-2 focus:ring-[#adc6ff]/30"
            >
              <option value="All">Subject: All</option>
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Category Filter Buttons */}
        <div className="flex flex-wrap items-center gap-2 mt-5">
          <span className="text-xs font-bold text-[#8c909f] uppercase tracking-wider mr-1">
            Categories:
          </span>
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSubject((prev) => (prev === cat ? 'All' : cat))}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                subject === cat
                  ? 'bg-[#4d8eff] text-[#00285d]'
                  : 'bg-[#262a31] text-[#bdc7d9] hover:bg-[#31353c]'
              }`}
            >
              {cat}
            </button>
          ))}
          {(activeTab !== 'All' || difficulty !== 'All' || subject !== 'All' || search) && (
            <button
              type="button"
              onClick={() => {
                setActiveTab('All');
                setDifficulty('All');
                setSubject('All');
                setSearch('');
              }}
              className="px-3 py-1.5 text-xs font-semibold text-[#adc6ff] hover:underline cursor-pointer"
            >
              Reset filters
            </button>
          )}
        </div>
      </div>

      {/* Content Table */}
      <div className="bg-[#1c2026] rounded-xl overflow-hidden border border-[#424754]/20 shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#262a31] border-b border-[#424754]/20">
                <th className="px-6 py-4 text-xs font-bold text-[#c2c6d6] uppercase tracking-wider">Asset Details</th>
                <th className="px-6 py-4 text-xs font-bold text-[#c2c6d6] uppercase tracking-wider">Category</th>
                <th className="px-6 py-4 text-xs font-bold text-[#c2c6d6] uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-xs font-bold text-[#c2c6d6] uppercase tracking-wider">Author</th>
                <th className="px-6 py-4 text-xs font-bold text-[#c2c6d6] uppercase tracking-wider">Modified</th>
                <th className="px-6 py-4 text-xs font-bold text-[#c2c6d6] uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#424754]/15">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-sm text-[#8c909f]">
                    No content assets match your current filters.
                  </td>
                </tr>
              ) : (
                filtered.map((item) => (
                  <tr key={item.id} className="hover:bg-[#262a31]/60 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-4">
                        {item.thumbnail ? (
                          <div className="w-12 h-12 rounded-lg bg-[#31353c] overflow-hidden relative shrink-0">
                            <SafeImage
                              src={item.thumbnail}
                              alt={item.title}
                              fallbackInitials={item.authorInitials}
                              className="w-full h-full object-cover opacity-85"
                            />
                            <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                              <Film className="w-4 h-4 text-white" />
                            </div>
                          </div>
                        ) : (
                          <div className="w-12 h-12 rounded-lg bg-[#31353c] flex items-center justify-center shrink-0">
                            {item.type === 'document' ? (
                              <FileText className="w-5 h-5 text-[#ffb786]" />
                            ) : (
                              <StickyNote className="w-5 h-5 text-[#c2c6d6]" />
                            )}
                          </div>
                        )}
                        <div className="min-w-0">
                          <h4 className="font-bold text-white group-hover:text-[#adc6ff] transition-colors text-sm truncate">
                            {item.title}
                          </h4>
                          <p className="text-xs text-[#c2c6d6] mt-0.5 font-mono tabular-nums">
                            {item.format} · {item.size}
                            {item.durationOrPages ? ` · ${item.durationOrPages}` : ''}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-6 py-4">
                      <div className="flex flex-col">
                        <span className="text-sm font-semibold text-white">{item.category}</span>
                        <span className="text-[11px] text-[#8c909f] font-medium">{item.difficulty}</span>
                      </div>
                    </td>

                    <td className="px-6 py-4">
                      <span
                        className={`text-xs font-bold uppercase tracking-wider ${
                          item.status === 'Published'
                            ? 'text-[#adc6ff]'
                            : item.status === 'Pending Review'
                            ? 'text-[#ffb786]'
                            : item.status === 'Archived'
                            ? 'text-[#ffb4ab]'
                            : 'text-[#8c909f]'
                        }`}
                      >
                        {item.status}
                      </span>
                    </td>

                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        {item.authorAvatar ? (
                          <SafeImage
                            src={item.authorAvatar}
                            alt={item.author}
                            fallbackInitials={item.authorInitials}
                            className="w-6 h-6 rounded-full object-cover shrink-0"
                          />
                        ) : (
                          <div className="w-6 h-6 rounded-full bg-[#31353c] flex items-center justify-center text-[10px] font-bold text-white shrink-0">
                            {item.authorInitials}
                          </div>
                        )}
                        <span className="text-sm font-medium text-[#c2c6d6]">{item.author}</span>
                      </div>
                    </td>

                    <td className="px-6 py-4 text-sm text-[#c2c6d6] font-mono tabular-nums">
                      {item.modified}
                    </td>

                    <td className="px-6 py-4 text-right relative">
                      <button
                        type="button"
                        onClick={() => setOpenMenuId((cur) => (cur === item.id ? null : item.id))}
                        className="p-1.5 rounded-lg text-[#c2c6d6] hover:text-white hover:bg-[#31353c] transition-colors cursor-pointer"
                        aria-label={`Actions for ${item.title}`}
                      >
                        <MoreVertical className="w-4 h-4" />
                      </button>

                      {openMenuId === item.id && (
                        <div className="absolute right-6 top-12 w-44 bg-[#262a31] border border-[#424754]/40 rounded-lg shadow-2xl z-30 py-1 text-left">
                          <button
                            type="button"
                            onClick={() => {
                              setOpenMenuId(null);
                              onNavigate('studio', 'push');
                            }}
                            className="w-full px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#31353c]"
                          >
                            Edit in Studio
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              onUpdateAssetStatus(item.id, 'Published');
                              setOpenMenuId(null);
                              onNotify(`Published "${item.title}"`);
                            }}
                            className="w-full px-3.5 py-2 text-xs font-semibold text-[#adc6ff] hover:bg-[#31353c]"
                          >
                            Mark Published
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              onUpdateAssetStatus(item.id, 'Archived');
                              setOpenMenuId(null);
                              onNotify(`Archived "${item.title}"`);
                            }}
                            className="w-full px-3.5 py-2 text-xs font-semibold text-[#ffb4ab] hover:bg-[#31353c]"
                          >
                            Archive Asset
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="px-6 py-4 bg-[#262a31] flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs font-bold text-[#c2c6d6] uppercase tracking-wider font-mono tabular-nums">
            Showing 1-{filtered.length} of {totalCount.toLocaleString()} results
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="w-9 h-9 flex items-center justify-center rounded-lg bg-[#1c2026] hover:bg-[#353940] text-[#c2c6d6] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            {[1, 2, 3].map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => setPage(n)}
                className={`w-9 h-9 flex items-center justify-center rounded-lg font-bold text-xs cursor-pointer tabular-nums ${
                  page === n
                    ? 'bg-[#adc6ff] text-[#00285d]'
                    : 'bg-[#1c2026] hover:bg-[#353940] text-[#c2c6d6]'
                }`}
              >
                {n}
              </button>
            ))}
            <span className="text-[#8c909f] px-1">...</span>
            <button
              type="button"
              onClick={() => setPage(128)}
              className="w-10 h-9 flex items-center justify-center rounded-lg bg-[#1c2026] hover:bg-[#353940] text-[#c2c6d6] font-bold text-xs cursor-pointer tabular-nums"
            >
              128
            </button>
            <button
              type="button"
              onClick={() => setPage((p) => p + 1)}
              className="w-9 h-9 flex items-center justify-center rounded-lg bg-[#1c2026] hover:bg-[#353940] text-[#c2c6d6] transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
