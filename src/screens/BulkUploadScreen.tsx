import React, { useRef, useState } from 'react';
import {
  CloudUpload,
  PieChart,
  Info,
  Film,
  FileText,
  Image as ImageIcon,
  ShieldCheck,
  Download,
  Wand2,
} from 'lucide-react';
import { BatchFileItem, ScreenId, TransitionType } from '../types';

interface BulkUploadScreenProps {
  onNavigate: (screen: ScreenId, transition?: TransitionType) => void;
  onNotify: (message: string) => void;
  batchFiles: BatchFileItem[];
  onAddBatchFiles: (files: BatchFileItem[]) => void;
  onUpdateTargetField: (id: string, field: string) => void;
  onAutoMapAll: () => void;
  onDiscardBatch: () => void;
  onPublishBatch: () => void;
}

export const BulkUploadScreen: React.FC<BulkUploadScreenProps> = ({
  onNavigate,
  onNotify,
  batchFiles,
  onAddBatchFiles,
  onUpdateTargetField,
  onAutoMapAll,
  onDiscardBatch,
  onPublishBatch,
}) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const readyCount = batchFiles.filter((f) => f.status === 'Ready').length;
  const ingestionPercent = batchFiles.length === 0 ? 0 : Math.min(100, Math.round((readyCount / batchFiles.length) * 85 + 12));
  const aiTagPercent = batchFiles.length === 0 ? 0 : Math.min(100, Math.round((readyCount / batchFiles.length) * 62 + 8));

  const handleSimulatedBrowse = (fileList?: FileList | null) => {
    if (fileList && fileList.length > 0) {
      const mapped: BatchFileItem[] = Array.from(fileList).map((f, i) => {
        const ext = f.name.split('.').pop()?.toLowerCase() || '';
        const type: BatchFileItem['type'] =
          ext === 'mp4' || ext === 'mov' || ext === 'webm'
            ? 'Video'
            : ext === 'jpg' || ext === 'png' || ext === 'webp'
            ? 'Image'
            : 'Document';
        return {
          id: `bf-${Date.now()}-${i}`,
          fileName: f.name,
          type,
          targetField: type === 'Video' ? 'lecture_url' : type === 'Image' ? 'cover_image' : 'syllabus_doc',
          aiTags: [type === 'Video' ? '#Lecture' : '#Curriculum', '#AutoIngest'],
          status: 'Ready',
          size: `${Math.max(1, Math.round(f.size / 1024))} KB`,
        };
      });
      onAddBatchFiles(mapped);
      onNotify(`Added ${mapped.length} file(s) to ingestion queue`);
      return;
    }

    fileInputRef.current?.click();
  };

  const handleExportTemplate = () => {
    const csv = 'file_name,type,target_field,tags\nintro_lecture_v2.mp4,Video,lecture_url,"#Foundation,#Level1"\nsyllbus_math_2024.pdf,Document,syllabus_doc,"#Math,#Curriculum"\n';
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'okkhor-metadata-map-template.csv';
    a.click();
    URL.revokeObjectURL(url);
    onNotify('Metadata mapping CSV template downloaded');
  };

  const handleReviewAndPublish = () => {
    onPublishBatch();
    onNavigate('content', 'push');
  };

  return (
    <div className="p-6 sm:p-8 pb-32 bg-[#10141a] min-h-full">
      <input
        ref={fileInputRef}
        type="file"
        multiple
        className="hidden"
        onChange={(e) => handleSimulatedBrowse(e.target.files)}
      />

      {/* Page Title */}
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-8">
        <div>
          <h2 className="text-3xl font-extrabold tracking-tight text-white font-headline">
            Bulk Upload &amp; Ingestion
          </h2>
          <p className="text-[#c2c6d6] mt-1 text-sm">
            Upload multiple resources and map metadata via AI orchestration.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => {
              onAddBatchFiles([
                {
                  id: `bf-sample-${Date.now()}`,
                  fileName: 'bengali_phonetics_module_04.mp4',
                  type: 'Video',
                  targetField: 'lecture_url',
                  aiTags: ['#Phonetics', '#Module4'],
                  status: 'Ready',
                  size: '620 MB',
                },
              ]);
              onNotify('Sample batch asset queued');
            }}
            className="bg-[#262a31] hover:bg-[#31353c] text-xs font-semibold text-white px-4 py-2.5 rounded-lg border border-[#424754]/30 transition-colors cursor-pointer whitespace-nowrap"
          >
            + Queue Sample Asset
          </button>
        </div>
      </div>

      {/* Bento Grid */}
      <div className="grid grid-cols-12 gap-6">
        {/* Drag & Drop Area */}
        <section
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setIsDragging(false);
            handleSimulatedBrowse(e.dataTransfer.files);
          }}
          className={`col-span-12 lg:col-span-8 bg-[#1c2026] rounded-xl p-1.5 border-2 border-dashed transition-all group ${
            isDragging ? 'border-[#adc6ff]' : 'border-[#424754]/40 hover:border-[#adc6ff]/50'
          }`}
        >
          <div className="h-64 flex flex-col items-center justify-center text-center space-y-4 bg-[#181c22] rounded-lg px-4">
            <div className="w-16 h-16 rounded-full bg-[#adc6ff]/10 flex items-center justify-center text-[#adc6ff] group-hover:scale-105 transition-transform">
              <CloudUpload className="w-8 h-8" />
            </div>
            <div>
              <p className="text-xl font-bold text-white font-headline">Drag &amp; Drop files here</p>
              <p className="text-[#c2c6d6] text-sm mt-1">
                Support for .mp4, .pdf, .zip, and .csv (max 2GB per file)
              </p>
            </div>
            <button
              type="button"
              onClick={() => handleSimulatedBrowse()}
              className="px-6 py-2.5 bg-[#4d8eff] text-[#00285d] font-bold rounded-lg hover:brightness-110 active:scale-95 transition-all cursor-pointer text-sm"
            >
              Browse Files
            </button>
          </div>
        </section>

        {/* Active Progress */}
        <section className="col-span-12 lg:col-span-4 bg-[#1c2026] rounded-xl p-6 flex flex-col justify-between border border-[#424754]/15">
          <div>
            <h3 className="text-lg font-bold text-white mb-5 flex items-center gap-2 font-headline">
              <PieChart className="w-5 h-5 text-[#adc6ff]" />
              <span>Active Progress</span>
            </h3>
            <div className="space-y-6">
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-semibold uppercase tracking-wider text-[#c2c6d6]">
                  <span>Batch ingestion</span>
                  <span className="text-[#adc6ff] font-mono tabular-nums">{ingestionPercent}%</span>
                </div>
                <div className="h-2 w-full bg-[#31353c] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-[#4d8eff] to-[#adc6ff] rounded-full transition-all duration-300"
                    style={{ width: `${ingestionPercent}%` }}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-semibold uppercase tracking-wider text-[#c2c6d6]">
                  <span>AI Tagging</span>
                  <span className="text-[#ffb786] font-mono tabular-nums">{aiTagPercent}%</span>
                </div>
                <div className="h-2 w-full bg-[#31353c] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#ffb786] rounded-full transition-all duration-300"
                    style={{ width: `${aiTagPercent}%` }}
                  />
                </div>
              </div>
            </div>
          </div>
          <div className="mt-6 p-4 bg-[#181c22] rounded-lg flex items-center gap-3 border border-[#424754]/15">
            <Info className="w-4 h-4 text-[#bdc7d9] shrink-0" />
            <p className="text-xs text-[#c2c6d6] leading-relaxed">
              System is currently optimizing 12 parallel streams for high-speed ingestion.
            </p>
          </div>
        </section>

        {/* Metadata Mapping Table */}
        <section className="col-span-12 bg-[#1c2026] rounded-xl overflow-hidden border border-[#424754]/15">
          <div className="px-6 py-4 border-b border-[#424754]/20 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3">
            <h3 className="text-lg font-bold text-white font-headline">Metadata Mapping</h3>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={onAutoMapAll}
                className="bg-[#31353c] text-xs px-3.5 py-2 rounded-lg font-bold text-[#c2c6d6] hover:text-white transition-colors flex items-center gap-1.5 cursor-pointer"
              >
                <Wand2 className="w-3.5 h-3.5 text-[#adc6ff]" />
                <span>Auto-Map Fields</span>
              </button>
              <button
                type="button"
                onClick={handleExportTemplate}
                className="bg-[#31353c] text-xs px-3.5 py-2 rounded-lg font-bold text-[#c2c6d6] hover:text-white transition-colors flex items-center gap-1.5 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Export Map Template</span>
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#181c22]">
                  <th className="px-6 py-4 text-xs font-bold text-[#c2c6d6] uppercase tracking-wider">File Name</th>
                  <th className="px-6 py-4 text-xs font-bold text-[#c2c6d6] uppercase tracking-wider">Type</th>
                  <th className="px-6 py-4 text-xs font-bold text-[#c2c6d6] uppercase tracking-wider">Target Field (CSV/Excel)</th>
                  <th className="px-6 py-4 text-xs font-bold text-[#c2c6d6] uppercase tracking-wider">AI Suggestion</th>
                  <th className="px-6 py-4 text-xs font-bold text-[#c2c6d6] uppercase tracking-wider">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#424754]/20">
                {batchFiles.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-6 py-10 text-center text-sm text-[#8c909f]">
                      No files in current batch. Drag files above or click Browse Files to begin.
                    </td>
                  </tr>
                ) : (
                  batchFiles.map((file) => (
                    <tr key={file.id} className="hover:bg-[#262a31]/60 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          {file.type === 'Video' && <Film className="w-5 h-5 text-[#adc6ff] shrink-0" />}
                          {file.type === 'Document' && <FileText className="w-5 h-5 text-[#ffb4ab] shrink-0" />}
                          {file.type === 'Image' && <ImageIcon className="w-5 h-5 text-[#bdc7d9] shrink-0" />}
                          <div>
                            <span className="text-sm font-medium text-white block">{file.fileName}</span>
                            <span className="text-[11px] font-mono text-[#8c909f] tabular-nums">{file.size}</span>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-xs font-semibold text-[#c2c6d6]">{file.type}</span>
                      </td>
                      <td className="px-6 py-4">
                        <select
                          value={file.targetField}
                          onChange={(e) => onUpdateTargetField(file.id, e.target.value)}
                          className="bg-[#262a31] border border-[#424754]/40 text-xs rounded-md text-white px-3 py-2 focus:outline-none focus:ring-1 focus:ring-[#adc6ff] w-48"
                        >
                          <option value="lecture_url">lecture_url</option>
                          <option value="resource_link">resource_link</option>
                          <option value="syllabus_doc">syllabus_doc</option>
                          <option value="attachment_1">attachment_1</option>
                          <option value="cover_image">cover_image</option>
                          <option value="preview_url">preview_url</option>
                        </select>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex flex-wrap items-center gap-1.5 text-xs font-mono text-[#ffb786]">
                          {file.aiTags.map((tag, i) => (
                            <React.Fragment key={tag}>
                              <span>{tag}</span>
                              {i < file.aiTags.length - 1 && <span className="text-[#8c909f]">·</span>}
                            </React.Fragment>
                          ))}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={`text-xs font-bold uppercase tracking-wider ${
                            file.status === 'Ready' ? 'text-[#adc6ff]' : 'text-[#8c909f]'
                          }`}
                        >
                          {file.status}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>
      </div>

      {/* Fixed Bottom Action Bar */}
      <footer className="fixed bottom-0 left-0 lg:left-64 right-0 h-20 bg-[#181c22]/95 backdrop-blur-md border-t border-[#424754]/20 flex items-center justify-between px-6 sm:px-10 z-40 shadow-[0_-10px_30px_rgba(0,0,0,0.45)]">
        <div className="flex items-center gap-6">
          <div className="flex flex-col">
            <span className="text-[10px] font-bold text-[#c2c6d6] uppercase tracking-widest">
              Total Batch Items
            </span>
            <span className="text-base sm:text-lg font-bold text-white leading-tight tabular-nums font-headline">
              {batchFiles.length > 0 ? `${153 + batchFiles.length} Files Selected` : '0 Files Selected'}
            </span>
          </div>
          <div className="h-8 w-px bg-[#424754]/30 hidden sm:block" />
          <div className="hidden sm:flex flex-col">
            <span className="text-[10px] font-bold text-[#c2c6d6] uppercase tracking-widest">
              Validation Status
            </span>
            <span className="text-base sm:text-lg font-bold text-[#adc6ff] leading-tight flex items-center gap-1.5 tabular-nums font-headline">
              <ShieldCheck className="w-4 h-4" />
              <span>{batchFiles.length > 0 ? `${140 + readyCount} Validated` : '0 Validated'}</span>
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onDiscardBatch}
            className="px-4 sm:px-6 py-2.5 text-sm font-bold text-[#dfe2eb] hover:text-white transition-colors cursor-pointer"
          >
            Discard Batch
          </button>
          <button
            type="button"
            onClick={handleReviewAndPublish}
            className="px-5 sm:px-8 py-2.5 technical-gradient text-[#00285d] font-extrabold rounded-lg shadow-lg shadow-[#4d8eff]/20 hover:brightness-105 active:scale-95 transition-all cursor-pointer text-sm whitespace-nowrap"
          >
            Review and Publish
          </button>
        </div>
      </footer>
    </div>
  );
};
