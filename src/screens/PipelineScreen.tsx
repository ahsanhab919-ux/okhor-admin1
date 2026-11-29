import React, { useState } from 'react';
import {
  CheckCircle2,
  Edit3,
  FileText,
  Film,
  HelpCircle,
  Rocket,
  History,
  Maximize2,
  Minimize2,
  ArrowRight,
  RefreshCw,
  Sliders,
} from 'lucide-react';
import { ScreenId, TransitionType } from '../types';
import { IMAGES, PIPELINE_STEPS } from '../data/mockData';
import { SafeImage } from '../components/SafeImage';

interface PipelineScreenProps {
  onNavigate: (screen: ScreenId, transition?: TransitionType) => void;
  onNotify: (message: string) => void;
}

const STEP_CONTENT: Record<
  string,
  {
    heading: string;
    summary: string;
    objectives: string[];
    suggestion: string;
  }
> = {
  topic: {
    heading: 'Topic Framing: Ancient Scripts & The Evolution of Typography',
    summary:
      'Establishes chronological scope from Neolithic protowriting through Mesopotamian Cuneiform, Phoenician consonant scripts, and early Brahmi/Bengali ligatures.',
    objectives: [
      'Map geographic diffusion of early writing systems across Eurasia.',
      'Contrast pictographic, logographic, and alphasyllabic structures.',
    ],
    suggestion:
      'Pair the Brahmi-to-Siddhamatrika transition chart with high-contrast museum specimens.',
  },
  notes: {
    heading: 'The Genesis of Written Language',
    summary:
      'The transition from oral traditions to permanent records marks the most significant leap in human cognitive history. It began with Protowriting in the late Neolithic period.',
    objectives: [
      'Analyze the structure of Cuneiform in ancient Mesopotamia.',
      'Trace the evolution from pictographs to phonetic alphabets.',
      'Understand the socio-economic drivers of record-keeping.',
    ],
    suggestion:
      'Include a brief section on the Rosetta Stone to bridge the gap between Egyptian Hieroglyphs and modern decipherment techniques.',
  },
  script: {
    heading: 'Narration Script: Scene 01 — Clay & Stylus',
    summary:
      '[00:00 - 01:45] Open with macro gallery pan across Uruk IV clay accounting tablets. Introduce reed stylus wedge geometry and phonetic rebus principles.',
    objectives: [
      'Cue Bangla subtitle overlay for technical paleography terms.',
      'Insert 12-second pause for animated ligature morph transition.',
    ],
    suggestion:
      'Maintain Academic cadence (132 WPM) to synchronize cleanly with bilingual captions.',
  },
  video: {
    heading: 'Video Assembly & Render Manifest',
    summary:
      '1080p 60fps storyboard locked with 4 museum archive plates, procedural timeline overlays, and studio voiceover stem.',
    objectives: [
      'Chapter 1: Protowriting & Tally Tokens (04:12)',
      'Chapter 2: Cuneiform Wedge Mechanics (09:40)',
      'Chapter 3: Alphabetic Abstraction (07:15)',
    ],
    suggestion:
      'Send rendered rough cut directly to Content Creator Studio for final scholar sign-off.',
  },
  quiz: {
    heading: 'Formative Assessment Bank (6 Items)',
    summary:
      'Auto-calibrated diagnostic questions aligned to Bloom taxonomy levels 2-4 with bilingual explanations.',
    objectives: [
      'Q1: Distinguish logography from syllabic writing systems.',
      'Q2: Identify boustrophedon reading directionality in archaic inscriptions.',
    ],
    suggestion:
      'Set passing threshold to 75% before unlocking module completion badge.',
  },
  publish: {
    heading: 'Final Repository Release Checklist',
    summary:
      'Metadata validated, Bangla translation verified (98.4% semantic score), and institutional licensing ready.',
    objectives: [
      'Verify DOI assignment and scholar attribution.',
      'Push directly to Okkhor Scholar OS for final media packaging.',
    ],
    suggestion: 'Click Approve & Next to transition into Content Creator Studio.',
  },
};

export const PipelineScreen: React.FC<PipelineScreenProps> = ({ onNavigate, onNotify }) => {
  const [activeStepIndex, setActiveStepIndex] = useState(1); // Notes active by default
  const [tone, setTone] = useState<'Casual' | 'Academic' | 'Dramatic'>('Academic');
  const [complexity, setComplexity] = useState(82);
  const [autoTranslate, setAutoTranslate] = useState(true);
  const [semanticVerify, setSemanticVerify] = useState(true);
  const [expandedEditor, setExpandedEditor] = useState(false);
  const [confidence, setConfidence] = useState('98.4%');
  const [variantIndex, setVariantIndex] = useState(0);

  const currentStep = PIPELINE_STEPS[activeStepIndex];
  const content = STEP_CONTENT[currentStep.id];

  const handleRegenerate = () => {
    setVariantIndex((v) => v + 1);
    setConfidence((prev) => (prev === '98.4%' ? '99.1%' : '98.4%'));
    onNotify(`Regenerated ${currentStep.label} section in ${tone} tone`);
  };

  const handleApproveAndNext = () => {
    onNotify('Pipeline stage approved — opening Content Creator Studio');
    onNavigate('studio', 'push');
  };

  const renderStepIcon = (icon: string) => {
    switch (icon) {
      case 'check_circle':
      case 'lightbulb':
        return <CheckCircle2 className="w-5 h-5" />;
      case 'edit_note':
        return <Edit3 className="w-5 h-5" />;
      case 'description':
        return <FileText className="w-5 h-5" />;
      case 'movie':
        return <Film className="w-5 h-5" />;
      case 'quiz':
        return <HelpCircle className="w-5 h-5" />;
      default:
        return <Rocket className="w-5 h-5" />;
    }
  };

  return (
    <div className="p-6 sm:p-8 min-h-full bg-[#10141a]">
      <div className="max-w-7xl mx-auto">
        {/* Stepper Container */}
        <div className="flex items-center justify-between mb-10 relative px-2">
          <div className="absolute top-5 left-4 right-4 h-[2px] bg-[#31353c] z-0" />
          {PIPELINE_STEPS.map((step, idx) => {
            const isDone = idx < activeStepIndex;
            const isActive = idx === activeStepIndex;
            return (
              <button
                key={step.id}
                type="button"
                onClick={() => setActiveStepIndex(idx)}
                className={`relative z-10 flex flex-col items-center cursor-pointer transition-opacity ${
                  idx > activeStepIndex ? 'opacity-60 hover:opacity-100' : 'opacity-100'
                }`}
              >
                <div
                  className={`flex items-center justify-center rounded-full transition-all ${
                    isActive
                      ? 'w-11 h-11 bg-[#1c2026] border-4 border-[#adc6ff] text-[#adc6ff] shadow-xl shadow-[#adc6ff]/15'
                      : isDone
                      ? 'w-10 h-10 bg-[#4d8eff] text-[#00285d] shadow-lg shadow-[#4d8eff]/20'
                      : 'w-10 h-10 bg-[#31353c] text-[#c2c6d6]'
                  }`}
                >
                  {isDone ? <CheckCircle2 className="w-5 h-5" /> : renderStepIcon(step.icon)}
                </div>
                <span
                  className={`mt-2 text-xs font-bold font-headline ${
                    isActive ? 'text-white' : isDone ? 'text-[#adc6ff]' : 'text-[#8c909f]'
                  }`}
                >
                  {step.label}
                </span>
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-12 gap-8">
          {/* Main Canvas (Left 8 Columns) */}
          <div className={`col-span-12 ${expandedEditor ? '' : 'lg:col-span-8'} space-y-6`}>
            {/* Previous Step Context Card */}
            <div className="bg-[#181c22] rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-[#424754]/25">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-[#adc6ff]/10 rounded-lg flex items-center justify-center text-[#adc6ff] shrink-0">
                  <History className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xs font-bold text-[#8c909f] uppercase tracking-widest font-headline">
                    Current Pipeline Context
                  </h3>
                  <p className="text-white font-semibold text-sm sm:text-base">
                    Topic: Ancient Scripts &amp; The Evolution of Typography
                  </p>
                </div>
              </div>
              <span className="text-xs font-mono font-bold text-[#adc6ff] whitespace-nowrap">
                Step 0{activeStepIndex + 1} · {currentStep.label}
              </span>
            </div>

            {/* Markdown Editor Container */}
            <div className="bg-[#1c2026] rounded-xl overflow-hidden border border-[#424754]/20 shadow-xl">
              <div className="bg-[#262a31] px-6 py-4 flex items-center justify-between border-b border-[#424754]/20">
                <div className="flex items-center gap-3">
                  <FileText className="w-5 h-5 text-[#adc6ff]" />
                  <h2 className="font-headline font-bold text-lg text-white">
                    Structured Learning {currentStep.label}
                  </h2>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xs font-mono font-bold text-[#c2c6d6] tabular-nums">
                    AI Confidence: <span className="text-emerald-400">{confidence}</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => setExpandedEditor((e) => !e)}
                    aria-label="Toggle fullscreen editor"
                    className="p-2 hover:bg-[#31353c] rounded-lg transition-colors text-[#c2c6d6] hover:text-white cursor-pointer"
                  >
                    {expandedEditor ? (
                      <Minimize2 className="w-4 h-4" />
                    ) : (
                      <Maximize2 className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              <div className="p-6 sm:p-8 leading-relaxed text-[#dfe2eb]/90 space-y-6">
                <div>
                  <h1 className="text-2xl sm:text-3xl font-headline font-extrabold mb-3 text-white">
                    {content.heading}
                  </h1>
                  <p className="text-sm sm:text-base text-[#dfe2eb]/90 leading-relaxed">
                    {content.summary}
                    {variantIndex > 0 &&
                      ` (Refined pass #${variantIndex} calibrated for ${tone.toLowerCase()} delivery at ${complexity}% technical depth.)`}
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-headline font-bold text-[#adc6ff] mb-3">
                    Core Objectives
                  </h3>
                  <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base">
                    {content.objectives.map((obj) => (
                      <li key={obj}>{obj}</li>
                    ))}
                  </ul>
                </div>

                <div className="bg-[#262a31] p-4 rounded-xl border border-[#ffb786]/25">
                  <span className="text-xs font-bold text-[#ffb786] uppercase mb-1 block tracking-wider">
                    AI Editorial Suggestion
                  </span>
                  <p className="text-sm text-[#dfe2eb]">{content.suggestion}</p>
                </div>

                <div>
                  <h3 className="text-lg font-headline font-bold text-[#adc6ff] mb-3">
                    Key Terminologies
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="p-4 bg-[#10141a] rounded-lg border border-[#424754]/20">
                      <span className="font-bold text-white block mb-1">Logography</span>
                      <span className="text-xs text-[#c2c6d6]">
                        A system where a single character represents a word or phrase.
                      </span>
                    </div>
                    <div className="p-4 bg-[#10141a] rounded-lg border border-[#424754]/20">
                      <span className="font-bold text-white block mb-1">Boustrophedon</span>
                      <span className="text-xs text-[#c2c6d6]">
                        Text that flows from left to right and right to left in alternate lines.
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Side Panel (Right 4 Columns) */}
          <div className={`col-span-12 ${expandedEditor ? 'lg:col-span-12 grid md:grid-cols-3 gap-6' : 'lg:col-span-4 space-y-6'}`}>
            {/* Action Card */}
            <div className="bg-[#1c2026] rounded-xl p-6 border border-[#4d8eff]/25">
              <h3 className="font-headline font-bold text-white mb-4">Pipeline Control</h3>
              <div className="space-y-3">
                <button
                  type="button"
                  onClick={handleApproveAndNext}
                  className="w-full py-3.5 px-6 technical-gradient text-[#00285d] font-extrabold rounded-lg shadow-xl shadow-[#4d8eff]/20 hover:brightness-105 active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Approve &amp; Next</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={handleRegenerate}
                  className="w-full py-3 px-6 bg-[#262a31] text-white font-bold rounded-lg border border-[#424754]/30 hover:bg-[#31353c] transition-all flex items-center justify-center gap-2 cursor-pointer text-sm"
                >
                  <RefreshCw className="w-4 h-4" />
                  <span>Regenerate Section</span>
                </button>
              </div>
            </div>

            {/* Model Parameters */}
            <div className="bg-[#1c2026] rounded-xl p-6 space-y-6 border border-[#424754]/20">
              <div className="flex items-center gap-2">
                <Sliders className="w-4 h-4 text-[#ffb786]" />
                <h3 className="font-headline font-bold text-white">Model Parameters</h3>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <label className="text-sm font-semibold text-[#c2c6d6]">Voice Tone</label>
                  <span className="text-xs font-bold text-[#adc6ff]">{tone}</span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {(['Casual', 'Academic', 'Dramatic'] as const).map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setTone(option)}
                      className={`py-2 text-center rounded-lg text-xs font-bold cursor-pointer transition-colors border ${
                        tone === option
                          ? 'bg-[#adc6ff]/20 border-[#adc6ff]/50 text-[#adc6ff]'
                          : 'bg-[#0a0e14] border-[#424754]/20 text-[#c2c6d6] hover:bg-[#262a31]'
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2.5">
                <div className="flex justify-between items-center">
                  <label className="text-sm font-semibold text-[#c2c6d6]">Complexity Level</label>
                  <span className="text-xs font-bold text-[#ffb786] font-mono tabular-nums">
                    {complexity >= 70 ? 'Expert' : complexity >= 35 ? 'Intermediate' : 'Beginner'} ({complexity}%)
                  </span>
                </div>
                <input
                  type="range"
                  min={10}
                  max={100}
                  value={complexity}
                  onChange={(e) => setComplexity(Number(e.target.value))}
                  className="w-full h-1.5 bg-[#31353c] rounded-lg appearance-none cursor-pointer accent-[#ffb786]"
                />
                <div className="flex justify-between text-[10px] font-bold text-[#8c909f] uppercase tracking-tighter">
                  <span>Beginner</span>
                  <span>Intermediate</span>
                  <span>Expert</span>
                </div>
              </div>

              <div className="pt-4 border-t border-[#424754]/20 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-[#c2c6d6]">Auto-translate to Bangla</span>
                  <button
                    type="button"
                    onClick={() => setAutoTranslate((v) => !v)}
                    aria-label="Toggle auto translate"
                    className={`w-10 h-5 rounded-full px-1 flex items-center transition-colors cursor-pointer ${
                      autoTranslate ? 'bg-[#adc6ff]/30 justify-end' : 'bg-[#31353c] justify-start'
                    }`}
                  >
                    <span
                      className={`w-3 h-3 rounded-full ${
                        autoTranslate ? 'bg-[#adc6ff]' : 'bg-[#8c909f]'
                      }`}
                    />
                  </button>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-[#c2c6d6]">Semantic Verification</span>
                  <button
                    type="button"
                    onClick={() => setSemanticVerify((v) => !v)}
                    aria-label="Toggle semantic verification"
                    className={`w-10 h-5 rounded-full px-1 flex items-center transition-colors cursor-pointer ${
                      semanticVerify ? 'bg-[#adc6ff]/30 justify-end' : 'bg-[#31353c] justify-start'
                    }`}
                  >
                    <span
                      className={`w-3 h-3 rounded-full ${
                        semanticVerify ? 'bg-[#adc6ff]' : 'bg-[#8c909f]'
                      }`}
                    />
                  </button>
                </div>
              </div>
            </div>

            {/* Asset Preview Card */}
            <div className="bg-[#1c2026] rounded-xl overflow-hidden group border border-[#424754]/20">
              <div className="relative h-36 w-full overflow-hidden">
                <SafeImage
                  src={IMAGES.ancientManuscript}
                  alt="Ancient clay tablets and manuscripts"
                  fallbackInitials="AM"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1c2026] via-transparent to-transparent" />
                <div className="absolute bottom-2 left-4">
                  <span className="bg-black/70 backdrop-blur-md px-2 py-1 rounded text-[10px] font-bold text-white uppercase">
                    Reference Image 01
                  </span>
                </div>
              </div>
              <div className="p-4">
                <p className="text-xs text-[#c2c6d6] leading-relaxed">
                  Visual style synced: &ldquo;Dark Museum / Cinematic Academic&rdquo;
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
