import React from 'react';
import { Home, Play, RotateCcw, Volume2 } from 'lucide-react';
import { MODE_META } from '../game/alphabetData';
import { EndRunSummary } from '../game/alphabetTypes';
import { LetterArt } from './LetterArt';

interface PuzzlePauseModalProps {
  levelTitle: string;
  onResume: () => void;
  onRestart: () => void;
  onTitle: () => void;
}

export const PuzzlePauseModal: React.FC<PuzzlePauseModalProps> = ({
  levelTitle,
  onResume,
  onRestart,
  onTitle,
}) => {
  return (
    <div
      className="fixed inset-0 z-30 flex items-center justify-center p-4 bg-[#1D2B44]/55"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pause-title"
    >
      <div className="w-full max-w-sm bg-[#FFFDF7] border-[3px] border-[#1D2B44] rounded-3xl p-6 shadow-[0_8px_0_#1D2B44] text-center">
        <p className="text-xs font-bold text-slate-500 mb-1">{levelTitle}</p>
        <h2 id="pause-title" className="font-display font-bold text-3xl text-[#1D2B44] mb-5">
          Puzzle Paused
        </h2>
        <div className="flex flex-col gap-3">
          <button
            type="button"
            onClick={onResume}
            className="w-full min-h-[48px] px-5 py-3 rounded-2xl bg-[#10B981] hover:bg-[#059669] text-white font-display font-bold text-lg border-2 border-[#1D2B44] shadow-[0_4px_0_#1D2B44] active:translate-y-0.5 flex items-center justify-center gap-2 cursor-pointer"
          >
            <Play className="w-5 h-5 fill-current" />
            <span>Resume</span>
          </button>
          <button
            type="button"
            onClick={onRestart}
            className="w-full min-h-[48px] px-5 py-3 rounded-2xl bg-[#FACC15] hover:bg-amber-300 text-[#1D2B44] font-display font-bold text-lg border-2 border-[#1D2B44] shadow-[0_4px_0_#1D2B44] active:translate-y-0.5 flex items-center justify-center gap-2 cursor-pointer"
          >
            <RotateCcw className="w-5 h-5" />
            <span>Restart Puzzle</span>
          </button>
          <button
            type="button"
            onClick={onTitle}
            className="w-full min-h-[44px] px-5 py-2.5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm border-2 border-slate-300 flex items-center justify-center gap-2 cursor-pointer"
          >
            <Home className="w-4 h-4" />
            <span>Back to Title</span>
          </button>
        </div>
      </div>
    </div>
  );
};

interface PuzzleVictoryModalProps {
  summary: EndRunSummary;
  onSpeak: (phrase: string) => void;
  onNext: () => void;
  onReplay: () => void;
  onTitle: () => void;
}

export const PuzzleVictoryModal: React.FC<PuzzleVictoryModalProps> = ({
  summary,
  onSpeak,
  onNext,
  onReplay,
  onTitle,
}) => {
  const modeInfo = MODE_META[summary.mode];

  return (
    <div
      className="fixed inset-0 z-30 flex items-center justify-center p-4 bg-[#1D2B44]/55"
      role="dialog"
      aria-modal="true"
      aria-labelledby="victory-title"
    >
      <div className="w-full max-w-md bg-[#FFFDF7] border-[3px] border-[#1D2B44] rounded-3xl p-6 shadow-[0_8px_0_#1D2B44] text-center">
        <p className="text-xs font-bold text-slate-500 mb-1">
          {modeInfo.title} · {summary.levelTitle}
        </p>
        <h2 id="victory-title" className="font-display font-bold text-3xl text-[#1D2B44] mb-3">
          Awesome Job!
        </h2>

        {/* 3 Stars */}
        <div className="flex items-center justify-center gap-2 mb-4" aria-label={`Earned ${summary.earnedStars} of 3 stars`}>
          {[1, 2, 3].map((idx) => (
            <svg key={idx} viewBox="0 0 32 32" className="w-12 h-12" aria-hidden="true">
              <polygon
                points="16,2 20,11 30,12.2 22.7,19 24.5,29 16,24.2 7.5,29 9.3,19 2,12.2 12,11"
                fill={idx <= summary.earnedStars ? '#FACC15' : '#E2E8F0'}
                stroke="#1D2B44"
                strokeWidth="2.5"
                strokeLinejoin="round"
              />
            </svg>
          ))}
        </div>

        {/* Featured Trophy Card */}
        <div className="bg-amber-50 border-2 border-[#1D2B44]/25 rounded-2xl p-3 mb-4 flex items-center justify-center gap-3">
          <LetterArt letter={summary.featuredLetter} className="w-14 h-14 shrink-0" />
          <div className="text-left">
            <div className="font-display font-bold text-2xl text-[#1D2B44] leading-tight">
              {summary.featuredWord}
            </div>
            <div className="text-xs font-semibold text-slate-600">
              Completed cleanly
            </div>
          </div>
          <button
            type="button"
            onClick={() => onSpeak(summary.featuredWord)}
            aria-label={`Say ${summary.featuredWord}`}
            className="ml-auto w-10 h-10 rounded-xl bg-white border-2 border-[#1D2B44] flex items-center justify-center text-[#1D2B44] cursor-pointer"
          >
            <Volume2 className="w-5 h-5" />
          </button>
        </div>

        {/* 3 Tabular Stat Tiles */}
        <div className="grid grid-cols-3 gap-2.5 mb-5">
          <div className="bg-emerald-50 border-2 border-[#1D2B44]/20 rounded-2xl p-3">
            <div className="text-[11px] font-bold text-slate-500">Score</div>
            <div className="font-display font-bold text-xl text-[#1D2B44] tabular-nums">
              {summary.score}
            </div>
          </div>
          <div className="bg-sky-50 border-2 border-[#1D2B44]/20 rounded-2xl p-3">
            <div className="text-[11px] font-bold text-slate-500">Best</div>
            <div className="font-display font-bold text-xl text-[#1D2B44] tabular-nums">
              {summary.bestScore}
            </div>
          </div>
          <div className="bg-amber-50 border-2 border-[#1D2B44]/20 rounded-2xl p-3">
            <div className="text-[11px] font-bold text-slate-500">Hints</div>
            <div className="font-display font-bold text-xl text-[#1D2B44] tabular-nums">
              {summary.hintsUsed}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-2.5">
          {summary.hasNextLevel ? (
            <button
              type="button"
              data-start="true"
              onClick={onNext}
              className="w-full min-h-[50px] px-5 py-3 rounded-2xl bg-[#10B981] hover:bg-[#059669] text-white font-display font-bold text-lg border-2 border-[#1D2B44] shadow-[0_4px_0_#1D2B44] active:translate-y-0.5 flex items-center justify-center gap-2 cursor-pointer"
            >
              <Play className="w-5 h-5 fill-current" />
              <span>Next Puzzle</span>
            </button>
          ) : (
            <button
              type="button"
              data-start="true"
              onClick={onReplay}
              className="w-full min-h-[50px] px-5 py-3 rounded-2xl bg-[#10B981] hover:bg-[#059669] text-white font-display font-bold text-lg border-2 border-[#1D2B44] shadow-[0_4px_0_#1D2B44] active:translate-y-0.5 flex items-center justify-center gap-2 cursor-pointer"
            >
              <RotateCcw className="w-5 h-5" />
              <span>Play Again</span>
            </button>
          )}

          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={onReplay}
              className="min-h-[44px] px-4 py-2 rounded-2xl bg-white hover:bg-slate-50 text-[#1D2B44] font-bold text-sm border-2 border-[#1D2B44] shadow-[0_3px_0_#1D2B44] flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Replay</span>
            </button>
            <button
              type="button"
              onClick={onTitle}
              className="min-h-[44px] px-4 py-2 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm border-2 border-slate-300 flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Home className="w-4 h-4" />
              <span>Title</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
