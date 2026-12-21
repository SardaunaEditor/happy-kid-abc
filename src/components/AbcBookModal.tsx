import React, { useState } from 'react';
import { Volume2, X } from 'lucide-react';
import { ALPHABET_ENTRIES } from '../game/alphabetData';
import { LetterArt } from './LetterArt';

interface AbcBookModalProps {
  onSpeak: (phrase: string) => void;
  onClose: () => void;
}

export const AbcBookModal: React.FC<AbcBookModalProps> = ({ onSpeak, onClose }) => {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const current = ALPHABET_ENTRIES[selectedIndex];

  const handleSelect = (idx: number) => {
    setSelectedIndex(idx);
    const entry = ALPHABET_ENTRIES[idx];
    onSpeak(`${entry.letter}! ${entry.word}!`);
  };

  return (
    <div
      className="fixed inset-0 z-40 flex items-center justify-center p-3 sm:p-5 bg-[#1D2B44]/60"
      role="dialog"
      aria-modal="true"
      aria-labelledby="abc-book-title"
    >
      <div className="w-full max-w-4xl max-h-[92dvh] flex flex-col bg-[#FFFDF7] border-[3px] border-[#1D2B44] rounded-3xl p-4 sm:p-6 shadow-[0_8px_0_#1D2B44] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between gap-3 mb-4 shrink-0">
          <div>
            <h2 id="abc-book-title" className="font-display font-bold text-2xl sm:text-3xl text-[#1D2B44]">
              ABC Picture Book
            </h2>
            <p className="text-xs sm:text-sm font-semibold text-slate-600">
              Tap any letter block to see its picture and hear its sound.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close ABC Book"
            className="w-11 h-11 flex items-center justify-center rounded-2xl bg-slate-100 hover:bg-slate-200 border-2 border-[#1D2B44] text-[#1D2B44] cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Featured Active Letter Showcase */}
        <div
          className="rounded-3xl border-[3px] border-[#1D2B44] p-4 sm:p-5 mb-4 flex items-center justify-between gap-4 shrink-0 shadow-[0_4px_0_#1D2B44]"
          style={{ backgroundColor: current.accentColor }}
        >
          <div className="flex items-center gap-4 min-w-0">
            <div
              className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl border-[3px] border-[#1D2B44] shadow-[0_4px_0_#1D2B44] flex items-center justify-center font-display font-bold text-4xl sm:text-5xl shrink-0"
              style={{ backgroundColor: current.bgColor, color: current.textColor }}
            >
              {current.letter}
              <span className="text-2xl sm:text-3xl ml-0.5 opacity-90">{current.lowercase}</span>
            </div>
            <div className="min-w-0">
              <div className="font-display font-bold text-2xl sm:text-4xl text-[#1D2B44] leading-tight truncate">
                {current.word}
              </div>
              <div className="text-xs sm:text-sm font-bold text-[#1D2B44]/80 mt-0.5">
                {current.letter} is for {current.word} · sound &ldquo;{current.phonics}&rdquo;
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <LetterArt letter={current.letter} className="w-16 h-16 sm:w-24 sm:h-24" />
            <button
              type="button"
              onClick={() => onSpeak(`${current.letter}! ${current.word}!`)}
              aria-label={`Say ${current.letter} for ${current.word}`}
              className="w-12 h-12 rounded-2xl bg-[#FFFDF7] hover:bg-amber-100 border-2 border-[#1D2B44] shadow-[0_3px_0_#1D2B44] flex items-center justify-center text-[#1D2B44] cursor-pointer active:translate-y-0.5"
            >
              <Volume2 className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Full A-Z Tap Grid */}
        <div className="overflow-y-auto pr-1 grid grid-cols-5 sm:grid-cols-7 md:grid-cols-9 gap-2 pb-1">
          {ALPHABET_ENTRIES.map((entry, idx) => {
            const isSelected = idx === selectedIndex;
            return (
              <button
                key={entry.letter}
                type="button"
                onClick={() => handleSelect(idx)}
                aria-pressed={isSelected}
                aria-label={`${entry.letter} for ${entry.word}`}
                className={`min-h-[54px] rounded-2xl border-[2.5px] border-[#1D2B44] font-display font-bold text-xl sm:text-2xl flex flex-col items-center justify-center leading-none cursor-pointer transition-transform ${
                  isSelected
                    ? '-translate-y-0.5 shadow-[0_4px_0_#1D2B44] ring-4 ring-amber-300'
                    : 'shadow-[0_3px_0_#1D2B44] hover:-translate-y-0.5'
                }`}
                style={{ backgroundColor: entry.bgColor, color: entry.textColor }}
              >
                <span>{entry.letter}</span>
                <span className="text-[11px] font-bold opacity-85 mt-0.5">{entry.lowercase}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
