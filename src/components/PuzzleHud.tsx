import React from 'react';
import { Home, Lightbulb, Pause, Volume2, VolumeX } from 'lucide-react';
import { MODE_META } from '../game/alphabetData';
import { PuzzleMode } from '../game/alphabetTypes';

interface PuzzleHudProps {
  mode: PuzzleMode;
  levelIndex: number;
  totalLevels: number;
  levelTitle: string;
  score: number;
  placedCount: number;
  totalSlots: number;
  muted: boolean;
  onSelectMode: (mode: PuzzleMode) => void;
  onHint: () => void;
  onToggleMute: () => void;
  onPause: () => void;
  onHome: () => void;
}

export const PuzzleHud: React.FC<PuzzleHudProps> = ({
  mode,
  levelIndex,
  totalLevels,
  levelTitle,
  score,
  placedCount,
  totalSlots,
  muted,
  onSelectMode,
  onHint,
  onToggleMute,
  onPause,
  onHome,
}) => {
  const modeInfo = MODE_META[mode];

  return (
    <header className="relative z-20 w-full px-3 sm:px-6 pt-5 sm:pt-5 pb-2 flex items-center justify-between gap-2">
      {/* Left: Home & Current Puzzle Progress */}
      <div className="flex items-center gap-2 sm:gap-3 min-w-0">
        <button
          type="button"
          onClick={onHome}
          aria-label="Back to Title"
          className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-[#FFFDF7] hover:bg-amber-50 border-2 border-[#1D2B44] shadow-[0_3px_0_#1D2B44] active:translate-y-0.5 flex items-center justify-center text-[#1D2B44] cursor-pointer shrink-0"
        >
          <Home className="w-5 h-5" />
        </button>

        <div className="min-w-0 leading-tight">
          <div className="font-display font-bold text-sm sm:text-xl text-[#1D2B44] truncate">
            {modeInfo.shortLabel} · {levelTitle}
          </div>
          <div className="text-[11px] sm:text-xs font-bold text-slate-600 tabular-nums whitespace-nowrap">
            Lv {levelIndex + 1}/{totalLevels} · {placedCount}/{totalSlots}
          </div>
        </div>
      </div>

      {/* Center: Quick Mode Switcher Tabs (desktop & tablet) */}
      <nav
        aria-label="Puzzle Modes"
        className="hidden md:flex items-center gap-1 p-1 rounded-2xl bg-[#FFFDF7] border-2 border-[#1D2B44] shadow-[0_3px_0_#1D2B44]"
      >
        {(['match', 'spell', 'order'] as PuzzleMode[]).map((m) => {
          const active = mode === m;
          return (
            <button
              key={m}
              type="button"
              onClick={() => onSelectMode(m)}
              className={`px-3.5 py-1.5 rounded-xl font-display font-bold text-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                active
                  ? 'text-white border border-[#1D2B44]'
                  : 'text-[#1D2B44] hover:bg-slate-100'
              }`}
              style={active ? { backgroundColor: MODE_META[m].color } : undefined}
            >
              {MODE_META[m].shortLabel}
            </button>
          );
        })}
      </nav>

      {/* Right: Score + Hint + Mute + Pause */}
      <div className="flex items-center gap-1 sm:gap-2 shrink-0">
        <div className="flex items-center gap-1 bg-[#FFFDF7] border-2 border-[#1D2B44] rounded-2xl px-2 sm:px-3.5 py-1.5 shadow-[0_3px_0_#1D2B44]">
          <svg viewBox="0 0 24 24" className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" aria-hidden="true">
            <polygon
              points="12,2 14.9,8.4 22,9.2 16.7,14 18.2,21 12,17.4 5.8,21 7.3,14 2,9.2 9.1,8.4"
              fill="#FACC15"
              stroke="#1D2B44"
              strokeWidth="2"
              strokeLinejoin="round"
            />
          </svg>
          <span
            className="font-display font-bold text-sm sm:text-lg text-[#1D2B44] tabular-nums leading-none"
            data-testid="puzzle-score"
          >
            {score}
          </span>
        </div>

        <button
          type="button"
          onClick={onHint}
          aria-label="Show hint"
          className="h-10 sm:h-11 px-2.5 sm:px-3 rounded-2xl bg-[#FACC15] hover:bg-amber-300 border-2 border-[#1D2B44] shadow-[0_3px_0_#1D2B44] active:translate-y-0.5 flex items-center gap-1.5 text-[#1D2B44] font-display font-bold text-sm cursor-pointer whitespace-nowrap shrink-0"
        >
          <Lightbulb className="w-4 h-4 sm:w-5 sm:h-5" />
          <span className="hidden sm:inline">Hint</span>
        </button>

        <button
          type="button"
          onClick={onToggleMute}
          aria-label={muted ? 'Unmute sound' : 'Mute sound'}
          className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-[#FFFDF7] hover:bg-slate-50 border-2 border-[#1D2B44] shadow-[0_3px_0_#1D2B44] active:translate-y-0.5 flex items-center justify-center text-[#1D2B44] cursor-pointer shrink-0"
        >
          {muted ? <VolumeX className="w-4 h-4 sm:w-5 sm:h-5" /> : <Volume2 className="w-4 h-4 sm:w-5 sm:h-5" />}
        </button>

        <button
          type="button"
          onClick={onPause}
          aria-label="Pause puzzle (P)"
          className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-[#FFFDF7] hover:bg-slate-50 border-2 border-[#1D2B44] shadow-[0_3px_0_#1D2B44] active:translate-y-0.5 flex items-center justify-center text-[#1D2B44] cursor-pointer shrink-0"
        >
          <Pause className="w-4 h-4 sm:w-5 sm:h-5 fill-current" />
        </button>
      </div>
    </header>
  );
};
