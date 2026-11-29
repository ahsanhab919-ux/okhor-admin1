import React, { useState } from 'react';
import {
  Edit3,
  Bold,
  Italic,
  Link as LinkIcon,
  Image as ImageIcon,
  Smartphone,
  Mail,
  Users,
  Eye,
  Sparkles,
  Send,
  History,
  Megaphone,
  Star,
  FileText,
} from 'lucide-react';
import { BroadcastRecord } from '../types';

interface CommunicationsScreenProps {
  onNotify: (message: string) => void;
  broadcasts: BroadcastRecord[];
  onPublishBroadcast: (broadcast: BroadcastRecord) => void;
}

const SEGMENT_REACH: Record<string, string> = {
  'All Active Users': '12,482 Users',
  'Scholars Only': '3,492 Scholars',
  'Premium Subscribers': '2,296 Subscribers',
  'Inactive (30+ days)': '1,840 Users',
};

export const CommunicationsScreen: React.FC<CommunicationsScreenProps> = ({
  onNotify,
  broadcasts,
  onPublishBroadcast,
}) => {
  const [title, setTitle] = useState('New Curriculum Updates for 2024');
  const [body, setBody] = useState(
    'The latest updates for the 2024 scholarship cycle are now live. Check out the revised modules.'
  );
  const [segment, setSegment] = useState<BroadcastRecord['audience']>('All Active Users');
  const [channel, setChannel] = useState<'In-App' | 'Email'>('In-App');
  const [showAllHistory, setShowAllHistory] = useState(false);

  const reachText = SEGMENT_REACH[segment] || '12,482 Users';

  const applyFormat = (token: string) => {
    setBody((prev) => `${prev}${prev ? ' ' : ''}${token}`);
  };

  const handlePublish = (mode: 'now' | 'schedule') => {
    const cleanTitle = title.trim() || 'Platform Announcement';
    const cleanBody = body.trim() || 'New update published in Okkhor Admin.';
    onPublishBroadcast({
      id: `brd-${Date.now()}`,
      title: cleanTitle,
      subtitle: cleanBody.slice(0, 64),
      date: mode === 'schedule' ? 'Scheduled · Tomorrow' : 'Just now',
      time: mode === 'schedule' ? '02:00 PM' : 'Instant',
      audience: segment,
      channel,
      openRate: mode === 'schedule' ? 0 : 91,
      deliveredText: mode === 'schedule' ? 'Queued' : '11.4k/12.4k',
      icon: channel === 'In-App' ? 'campaign' : 'drafts',
    });
    onNotify(
      mode === 'schedule'
        ? `Scheduled "${cleanTitle}" for 2:00 PM delivery`
        : `Broadcast "${cleanTitle}" dispatched via ${channel}`
    );
  };

  return (
    <div className="p-6 sm:p-8 bg-[#0a0e14] min-h-full">
      <div className="max-w-6xl mx-auto flex flex-col gap-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-end gap-4">
          <div>
            <h2 className="text-3xl font-extrabold font-headline tracking-tight text-white">
              Broadcast Center
            </h2>
            <p className="text-[#c2c6d6] mt-1 text-sm">
              Design, target, and distribute announcements across the Okkhor ecosystem.
            </p>
          </div>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => onNotify('Broadcast draft saved locally')}
              className="px-5 py-2.5 rounded-xl border border-[#424754]/40 text-white font-semibold text-sm hover:bg-[#262a31] transition-all active:scale-95 cursor-pointer"
            >
              Save Draft
            </button>
            <button
              type="button"
              onClick={() => handlePublish('schedule')}
              className="px-5 py-2.5 rounded-xl technical-gradient text-[#00285d] font-bold text-sm shadow-xl shadow-[#4d8eff]/20 active:scale-95 transition-all cursor-pointer"
            >
              Schedule Delivery
            </button>
          </div>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-12 gap-6">
          {/* Composer Panel */}
          <div className="col-span-12 lg:col-span-7 space-y-6">
            <div className="bg-[#1c2026] rounded-xl p-6 border border-[#424754]/20">
              <div className="flex items-center gap-2 mb-6">
                <Edit3 className="w-5 h-5 text-[#adc6ff]" />
                <h3 className="font-bold text-lg font-headline text-white">Message Composer</h3>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-[#8c909f] uppercase tracking-wider mb-2">
                    Announcement Title
                  </label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g. New Curriculum Updates for 2024"
                    className="w-full bg-[#262a31] border border-[#424754]/20 rounded-lg px-4 py-3 text-white text-sm focus:outline-none focus:ring-2 focus:ring-[#adc6ff]/40"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#8c909f] uppercase tracking-wider mb-2">
                    Message Body
                  </label>
                  <div className="bg-[#262a31] border border-[#424754]/20 rounded-lg overflow-hidden">
                    <div className="flex gap-1.5 p-2 bg-[#31353c] border-b border-[#424754]/20">
                      <button
                        type="button"
                        onClick={() => applyFormat('**bold text**')}
                        aria-label="Bold"
                        className="p-1.5 hover:bg-[#1c2026] rounded transition-colors text-[#dfe2eb] cursor-pointer"
                      >
                        <Bold className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => applyFormat('*italic text*')}
                        aria-label="Italic"
                        className="p-1.5 hover:bg-[#1c2026] rounded transition-colors text-[#dfe2eb] cursor-pointer"
                      >
                        <Italic className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => applyFormat('[View Module](https://okkhor.edu)')}
                        aria-label="Insert Link"
                        className="p-1.5 hover:bg-[#1c2026] rounded transition-colors text-[#dfe2eb] cursor-pointer"
                      >
                        <LinkIcon className="w-4 h-4" />
                      </button>
                      <div className="w-px h-4 bg-[#424754]/40 self-center mx-1" />
                      <button
                        type="button"
                        onClick={() => onNotify('Banner image attachment ready')}
                        aria-label="Attach Image"
                        className="p-1.5 hover:bg-[#1c2026] rounded transition-colors text-[#dfe2eb] cursor-pointer"
                      >
                        <ImageIcon className="w-4 h-4" />
                      </button>
                    </div>
                    <textarea
                      rows={5}
                      value={body}
                      onChange={(e) => setBody(e.target.value)}
                      placeholder="Write your message here..."
                      className="w-full bg-transparent border-none focus:outline-none text-[#dfe2eb] p-4 resize-none text-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#8c909f] uppercase tracking-wider mb-2">
                      Target Segment
                    </label>
                    <select
                      value={segment}
                      onChange={(e) => setSegment(e.target.value as BroadcastRecord['audience'])}
                      className="w-full bg-[#262a31] border border-[#424754]/20 rounded-lg px-4 py-3 text-white text-sm focus:outline-none focus:ring-2 focus:ring-[#adc6ff]/40"
                    >
                      <option value="All Active Users">All Active Users</option>
                      <option value="Scholars Only">Scholars Only</option>
                      <option value="Premium Subscribers">Premium Subscribers</option>
                      <option value="Inactive (30+ days)">Inactive (30+ days)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#8c909f] uppercase tracking-wider mb-2">
                      Delivery Channel
                    </label>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => setChannel('In-App')}
                        className={`flex-1 py-3 rounded-lg flex items-center justify-center gap-2 text-xs font-bold cursor-pointer border transition-colors ${
                          channel === 'In-App'
                            ? 'bg-[#adc6ff]/15 border-[#adc6ff]/40 text-[#adc6ff]'
                            : 'bg-[#262a31] border-[#424754]/20 text-[#c2c6d6]'
                        }`}
                      >
                        <Smartphone className="w-4 h-4" />
                        <span>In-App</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setChannel('Email')}
                        className={`flex-1 py-3 rounded-lg flex items-center justify-center gap-2 text-xs font-bold cursor-pointer border transition-colors ${
                          channel === 'Email'
                            ? 'bg-[#adc6ff]/15 border-[#adc6ff]/40 text-[#adc6ff]'
                            : 'bg-[#262a31] border-[#424754]/20 text-[#c2c6d6]'
                        }`}
                      >
                        <Mail className="w-4 h-4" />
                        <span>Email</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Target Insights */}
            <div className="bg-[#181c22] border border-[#424754]/20 rounded-xl p-5 flex items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-[#ffb786]/10 flex items-center justify-center shrink-0">
                  <Users className="w-5 h-5 text-[#ffb786]" />
                </div>
                <div>
                  <p className="text-xs text-[#c2c6d6] font-medium">Estimated Reach</p>
                  <p className="text-xl font-bold text-white font-headline tabular-nums">{reachText}</p>
                </div>
              </div>
              <div className="text-right">
                <span className="text-xs font-bold text-[#ffb786] font-mono">
                  Optimal Time: 2:00 PM
                </span>
              </div>
            </div>
          </div>

          {/* Live Preview & Publish Panel */}
          <div className="col-span-12 lg:col-span-5 space-y-6">
            <div className="bg-[#1c2026] rounded-xl p-6 border border-[#424754]/20">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                  <Eye className="w-4 h-4 text-[#adc6ff]" />
                  <h3 className="font-bold text-lg font-headline text-white">Live Preview</h3>
                </div>
                <span className="text-[11px] text-[#8c909f] font-bold uppercase tracking-widest">
                  {channel === 'In-App' ? 'Mobile View' : 'Inbox View'}
                </span>
              </div>

              <div className="relative mx-auto w-full max-w-[270px] aspect-[9/15] bg-[#0a0e14] rounded-[2.25rem] border-[6px] border-[#31353c] p-4 shadow-2xl overflow-hidden">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-5 bg-[#31353c] rounded-b-2xl z-20" />
                <div className="absolute inset-0 z-0 opacity-20 technical-gradient" />

                <div className="relative z-10 mt-10 bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-4 shadow-xl">
                  <div className="flex items-center gap-2.5 mb-2">
                    <div className="w-6 h-6 rounded-md bg-white flex items-center justify-center shrink-0">
                      <Sparkles className="w-3.5 h-3.5 text-[#005ac2]" />
                    </div>
                    <span className="text-[10px] font-bold text-white/85 uppercase">Okkhor</span>
                    <span className="text-[10px] text-white/60 ml-auto">now</span>
                  </div>
                  <h4 className="text-sm font-bold text-white mb-1 line-clamp-2">
                    {title || 'New Curriculum Updates...'}
                  </h4>
                  <p className="text-[11px] text-white/75 leading-relaxed line-clamp-3">
                    {body || 'The latest updates for the 2024 scholarship cycle are now live.'}
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-[#adc6ff]/5 rounded-xl p-6 border border-[#adc6ff]/25">
              <button
                type="button"
                onClick={() => handlePublish('now')}
                className="w-full technical-gradient py-4 rounded-xl text-[#00285d] font-black text-base font-headline shadow-lg shadow-[#4d8eff]/25 flex items-center justify-center gap-2.5 hover:brightness-105 active:scale-95 transition-all cursor-pointer"
              >
                <Send className="w-5 h-5" />
                <span>Publish Now</span>
              </button>
              <p className="text-center text-[11px] text-[#c2c6d6] mt-3 font-medium">
                Message will be dispatched immediately to {reachText} via {channel}.
              </p>
            </div>
          </div>

          {/* Communication History */}
          <div className="col-span-12">
            <div className="bg-[#1c2026] rounded-xl p-6 border border-[#424754]/20">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                  <History className="w-5 h-5 text-[#adc6ff]" />
                  <h3 className="font-bold text-lg font-headline text-white">Communication History</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setShowAllHistory((v) => !v)}
                  className="text-sm text-[#adc6ff] font-bold hover:underline cursor-pointer"
                >
                  {showAllHistory ? 'Show Compact' : 'View All Reports'}
                </button>
              </div>

              <div className="space-y-3">
                <div className="hidden md:grid grid-cols-12 px-4 py-2 text-[10px] font-bold text-[#8c909f] uppercase tracking-widest border-b border-[#424754]/20">
                  <div className="col-span-5">Announcement</div>
                  <div className="col-span-2">Date</div>
                  <div className="col-span-2">Audience</div>
                  <div className="col-span-3 text-right">Performance (Open / Delivery)</div>
                </div>

                {(showAllHistory ? broadcasts : broadcasts.slice(0, 4)).map((item) => (
                  <div
                    key={item.id}
                    className="grid grid-cols-1 md:grid-cols-12 px-4 py-4 bg-[#181c22] hover:bg-[#262a31] rounded-xl transition-all items-center gap-4"
                  >
                    <div className="md:col-span-5 flex items-center gap-4 min-w-0">
                      <div className="w-10 h-10 rounded-lg bg-[#31353c] flex items-center justify-center shrink-0 text-[#adc6ff]">
                        {item.icon === 'campaign' && <Megaphone className="w-4 h-4" />}
                        {item.icon === 'star' && <Star className="w-4 h-4 text-[#ffb786]" />}
                        {item.icon === 'drafts' && <FileText className="w-4 h-4 text-[#c2c6d6]" />}
                      </div>
                      <div className="min-w-0">
                        <h5 className="font-bold text-white text-sm truncate">{item.title}</h5>
                        <p className="text-xs text-[#c2c6d6] truncate">{item.subtitle}</p>
                      </div>
                    </div>

                    <div className="md:col-span-2">
                      <p className="text-sm text-[#dfe2eb] font-mono tabular-nums">{item.date}</p>
                      <p className="text-[11px] text-[#8c909f] font-mono tabular-nums">{item.time}</p>
                    </div>

                    <div className="md:col-span-2">
                      <span className="text-xs font-semibold text-[#adc6ff]">{item.audience}</span>
                    </div>

                    <div className="md:col-span-3">
                      <div className="flex flex-col gap-1.5 items-end">
                        <div className="flex justify-between w-full text-[11px] font-bold font-mono tabular-nums">
                          <span className="text-[#adc6ff]">{item.openRate}% Opened</span>
                          <span className="text-[#c2c6d6]">{item.deliveredText}</span>
                        </div>
                        <div className="w-full h-1.5 bg-[#31353c] rounded-full overflow-hidden">
                          <div
                            className="h-full technical-gradient"
                            style={{ width: `${item.openRate}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
