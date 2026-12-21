import React from 'react';
import { BookOpen, Play, Smartphone, Volume2, VolumeX } from 'lucide-react';
import { MODE_META } from '../game/alphabetData';
import { getTotalEarnedStars } from '../game/alphabetRules';
import { AbdSaveProgress, PuzzleMode } from '../game/alphabetTypes';

interface AlphabetTitleOverlayProps {
  selectedMode: PuzzleMode;
  saveProgress: AbdSaveProgress;
  muted: boolean;
  onSelectMode: (mode: PuzzleMode) => void;
  onStart: (mode: PuzzleMode) => void;
  onOpenAbcBook: () => void;
  onOpenDeployModal: () => void;
  onToggleMute: () => void;
}

export const AlphabetTitleOverlay: React.FC<AlphabetTitleOverlayProps> = ({
  selectedMode,
  saveProgress,
  muted,
  onSelectMode,
  onStart,
  onOpenAbcBook,
  onOpenDeployModal,
  onToggleMute,
}) => {
  const { earned, total } = getTotalEarnedStars(saveProgress);

  return (
    <div className="relative z-10 w-full h-full flex flex-col justify-between p-4 sm:p-8 lg:p-10">
      {/* Top Bar: Quiet Star Tally + Mute Utility Button */}
      <div className="flex items-start justify-between gap-4">
        <div className="text-sm font-bold text-[#1D2B44] bg-[#FFFDF7] border-2 border-[#1D2B44] rounded-2xl px-4 py-2 shadow-[0_3px_0_#1D2B44] tabular-nums">
          {earned}/{total} Stars · Score {saveProgress.totalScore}
        </div>

        <button
          type="button"
          onClick={onToggleMute}
          aria-label={muted ? 'Unmute sound' : 'Mute sound'}
          className="w-11 h-11 flex items-center justify-center rounded-2xl bg-[#FFFDF7] border-2 border-[#1D2B44] text-[#1D2B44] shadow-[0_3px_0_#1D2B44] active:translate-y-0.5 cursor-pointer"
        >
          {muted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
        </button>
      </div>

      {/* Main Left-Aligned Title Lockup Over Calm Sky Negative Space */}
      <div className="max-w-xl my-auto py-4">
        {/* Bespoke Wooden-Block SVG Title Emblem */}
        <div className="mb-4 sm:mb-5">
          <svg
            viewBox="0 0 560 154"
            className="w-full max-w-[460px] h-auto drop-shadow-[0_6px_0_rgba(29,43,68,0.28)]"
            role="img"
            aria-label="Happy kid ABD"
          >
            {/* Friendly Toy Block Letters A - B - D */}
            <g transform="rotate(-6 74 114)">
              <rect x="40" y="84" width="66" height="60" rx="14" fill="#F43F5E" stroke="#1D2B44" strokeWidth="4.5" />
              <text x="73" y="128" textAnchor="middle" fontFamily="Fredoka, system-ui, sans-serif" fontWeight="700" fontSize="40" fill="#FFFDF7">
                A
              </text>
            </g>
            <g transform="rotate(3 154 114)">
              <rect x="120" y="82" width="66" height="60" rx="14" fill="#FACC15" stroke="#1D2B44" strokeWidth="4.5" />
              <text x="153" y="126" textAnchor="middle" fontFamily="Fredoka, system-ui, sans-serif" fontWeight="700" fontSize="40" fill="#1D2B44">
                B
              </text>
            </g>
            <g transform="rotate(-4 234 114)">
              <rect x="200" y="84" width="66" height="60" rx="14" fill="#10B981" stroke="#1D2B44" strokeWidth="4.5" />
              <text x="233" y="128" textAnchor="middle" fontFamily="Fredoka, system-ui, sans-serif" fontWeight="700" fontSize="40" fill="#FFFDF7">
                D
              </text>
            </g>

            {/* Decorative Star Accent */}
            <polygon
              points="318,90 325,106 342,108 329,120 332,137 318,128 304,137 307,120 294,108 311,106"
              fill="#FDE047"
              stroke="#1D2B44"
              strokeWidth="4"
              strokeLinejoin="round"
            />
            <text
              x="362"
              y="124"
              fontFamily="Fredoka, system-ui, sans-serif"
              fontWeight="700"
              fontSize="28"
              fill="#1D2B44"
            >
              PUZZLE
            </text>

            {/* Main Brand Title */}
            <text
              x="38"
              y="62"
              fontFamily="Fredoka, system-ui, sans-serif"
              fontWeight="700"
              fontSize="62"
              fill="#FFFDF7"
              stroke="#1D2B44"
              strokeWidth="12"
              paintOrder="stroke fill"
            >
              Happy kid
            </text>
          </svg>
        </div>

        {/* Interactive Puzzle Mode Selector */}
        <div className="bg-[#FFFDF7] border-[3px] border-[#1D2B44] rounded-3xl p-3 sm:p-4 shadow-[0_6px_0_#1D2B44] mb-4 max-w-lg">
          <p className="text-xs font-bold text-slate-600 mb-2.5 px-1">
            Choose an alphabet puzzle
          </p>
          <div className="grid grid-cols-3 gap-2 sm:gap-2.5">
            {(['match', 'spell', 'order'] as PuzzleMode[]).map((mode) => {
              const info = MODE_META[mode];
              const isSelected = selectedMode === mode;
              const badgeLetter = mode === 'match' ? 'A' : mode === 'spell' ? 'B' : 'D';
              return (
                <button
                  key={mode}
                  type="button"
                  onClick={() => onSelectMode(mode)}
                  aria-pressed={isSelected}
                  className={`flex flex-col items-center text-center rounded-2xl p-2.5 border-2 transition-transform cursor-pointer ${
                    isSelected
                      ? 'bg-amber-50 border-[#1D2B44] shadow-[0_4px_0_#1D2B44] -translate-y-0.5'
                      : 'bg-white border-slate-200 hover:border-[#1D2B44]/50'
                  }`}
                >
                  <div
                    className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl border-2 border-[#1D2B44] shadow-[0_3px_0_#1D2B44] flex items-center justify-center font-display font-bold text-2xl text-white"
                    style={{ backgroundColor: info.color }}
                  >
                    {badgeLetter}
                  </div>
                  <span className="font-display font-bold text-sm sm:text-base text-[#1D2B44] leading-tight mt-2">
                    {info.title}
                  </span>
                  <span className="text-[11px] font-semibold text-slate-600 leading-tight mt-0.5 hidden sm:block">
                    {info.tagline}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 3 Clean Primary/Secondary Actions */}
        <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
          <button
            type="button"
            data-start="true"
            onClick={() => onStart(selectedMode)}
            className="min-h-[54px] px-7 py-3 rounded-2xl bg-[#10B981] hover:bg-[#059669] text-white font-display font-bold text-xl tracking-wide border-[3px] border-[#1D2B44] shadow-[0_5px_0_#1D2B44] active:translate-y-1 active:shadow-[0_1px_0_#1D2B44] flex items-center gap-2.5 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Play className="w-5 h-5 fill-current" />
            <span>Play Puzzle</span>
          </button>

          <button
            type="button"
            onClick={onOpenAbcBook}
            className="min-h-[54px] px-5 py-3 rounded-2xl bg-[#FFFDF7] hover:bg-amber-50 text-[#1D2B44] font-display font-bold text-lg border-[3px] border-[#1D2B44] shadow-[0_5px_0_#1D2B44] active:translate-y-1 active:shadow-[0_1px_0_#1D2B44] flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <BookOpen className="w-5 h-5" />
            <span>ABC Book</span>
          </button>

          <button
            type="button"
            onClick={onOpenDeployModal}
            className="min-h-[54px] px-4 py-3 rounded-2xl bg-[#FACC15] hover:bg-amber-300 text-[#1D2B44] font-display font-bold text-base sm:text-lg border-[3px] border-[#1D2B44] shadow-[0_5px_0_#1D2B44] active:translate-y-1 active:shadow-[0_1px_0_#1D2B44] flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Smartphone className="w-5 h-5" />
            <span>Android App</span>
          </button>
        </div>
      </div>

      {/* Quiet flat bottom hint */}
      <div className="text-xs sm:text-sm font-extrabold text-[#FFFDF7] game-text-stroke-sm text-center sm:text-left tracking-wide">
        Drag or Tap Letter Blocks · Type A–Z · Enter to Start
      </div>
    </div>
  );
};
