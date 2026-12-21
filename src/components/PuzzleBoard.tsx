import React, { useRef, useState } from 'react';
import { Volume2 } from 'lucide-react';
import { ALPHABET_MAP } from '../game/alphabetData';
import { PuzzleMode, TrayTile } from '../game/alphabetTypes';
import { LetterArt } from './LetterArt';

export interface PuzzleSlotView {
  index: number;
  expectedLetter: string;
  filledLetter: string | null;
  locked: boolean; // pre-filled car in ABC Train
}

interface PuzzleBoardProps {
  mode: PuzzleMode;
  levelTitle: string;
  clue?: string;
  illustrationKey?: string;
  slots: PuzzleSlotView[];
  trayTiles: TrayTile[];
  selectedTileId: string | null;
  hintSlotIndex: number | null;
  lastSnappedSlot: number | null;
  wrongFeedbackKey: number;
  wrongTileId: string | null;
  onSelectTile: (tileId: string | null) => void;
  onTryPlaceTile: (tileId: string, slotIndex: number) => void;
  onSpeak: (phrase: string) => void;
}

export const PuzzleBoard: React.FC<PuzzleBoardProps> = ({
  mode,
  levelTitle,
  clue,
  illustrationKey,
  slots,
  trayTiles,
  selectedTileId,
  hintSlotIndex,
  lastSnappedSlot,
  wrongFeedbackKey,
  wrongTileId,
  onSelectTile,
  onTryPlaceTile,
  onSpeak,
}) => {
  const slotRefs = useRef<Record<number, HTMLButtonElement | null>>({});
  const [draggingTile, setDraggingTile] = useState<{
    tile: TrayTile;
    x: number;
    y: number;
  } | null>(null);
  const dragStartRef = useRef<{ x: number; y: number; moved: boolean } | null>(null);

  const fillableSlots = slots.filter((s) => !s.locked);
  const filledCount = fillableSlots.filter((s) => s.filledLetter !== null).length;
  const progressPct =
    fillableSlots.length > 0 ? Math.round((filledCount / fillableSlots.length) * 100) : 0;

  const findSlotAtPoint = (clientX: number, clientY: number): number | null => {
    for (const slot of slots) {
      if (slot.locked || slot.filledLetter !== null) continue;
      const el = slotRefs.current[slot.index];
      if (!el) continue;
      const rect = el.getBoundingClientRect();
      const pad = 14;
      if (
        clientX >= rect.left - pad &&
        clientX <= rect.right + pad &&
        clientY >= rect.top - pad &&
        clientY <= rect.bottom + pad
      ) {
        return slot.index;
      }
    }
    return null;
  };

  const handleTilePointerDown = (e: React.PointerEvent<HTMLButtonElement>, tile: TrayTile) => {
    if (tile.used) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    dragStartRef.current = { x: e.clientX, y: e.clientY, moved: false };
    setDraggingTile({ tile, x: e.clientX, y: e.clientY });
  };

  const handleTilePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (!draggingTile || !dragStartRef.current) return;
    const dist = Math.hypot(e.clientX - dragStartRef.current.x, e.clientY - dragStartRef.current.y);
    if (dist > 8) {
      dragStartRef.current.moved = true;
    }
    if (dragStartRef.current.moved) {
      setDraggingTile((prev) => (prev ? { ...prev, x: e.clientX, y: e.clientY } : null));
    }
  };

  const handleTilePointerUp = (e: React.PointerEvent<HTMLButtonElement>, tile: TrayTile) => {
    if (!dragStartRef.current) return;
    const moved = dragStartRef.current.moved;
    dragStartRef.current = null;
    setDraggingTile(null);

    if (moved) {
      const targetSlot = findSlotAtPoint(e.clientX, e.clientY);
      if (targetSlot !== null) {
        onTryPlaceTile(tile.id, targetSlot);
      } else {
        onSelectTile(tile.id);
      }
    } else {
      // Tap behavior: toggle select or auto-place into matching open slot in Match/Spell/Order
      if (selectedTileId === tile.id) {
        onSelectTile(null);
      } else {
        onSelectTile(tile.id);
        onSpeak(tile.letter);
      }
    }
  };

  const handleSlotClick = (slot: PuzzleSlotView) => {
    if (slot.locked) {
      onSpeak(slot.expectedLetter);
      return;
    }
    if (slot.filledLetter !== null) {
      const info = ALPHABET_MAP[slot.filledLetter];
      if (info) onSpeak(`${info.letter}! ${info.word}!`);
      return;
    }
    if (selectedTileId) {
      onTryPlaceTile(selectedTileId, slot.index);
    } else {
      onSpeak(
        mode === 'order' ? 'Which letter goes here?' : `${slot.expectedLetter}`
      );
    }
  };

  const isSpellMode = mode === 'spell';
  const isOrderMode = mode === 'order';
  const hintEntry = hintSlotIndex !== null ? ALPHABET_MAP[slots[hintSlotIndex]?.expectedLetter] : null;

  return (
    <div className="relative z-10 flex-1 w-full max-w-5xl mx-auto px-3 sm:px-6 pb-4 sm:pb-6 flex flex-col justify-center gap-6 sm:gap-8 min-h-0">
      {/* Rainbow-Framed Wooden Puzzle Board */}
      <div className="rainbow-frame p-[4px] sm:p-[5px] rounded-[28px] sm:rounded-[34px] shadow-[0_8px_0_rgba(29,43,68,0.22)]">
        <div className="bg-[#FFFDF7] rounded-[24px] sm:rounded-[29px] p-4 sm:p-6 flex flex-col gap-4 sm:gap-5">
          {/* Rainbow Animated Progress Track */}
          <div className="flex items-center gap-3">
            <div className="flex-1 h-4 rounded-full bg-amber-50 border-2 border-[#1D2B44] overflow-hidden">
              <div
                className="rainbow-bar h-full rounded-full transition-all duration-300 ease-out"
                style={{ width: `${progressPct}%` }}
              />
            </div>
            <span className="font-display font-bold text-sm sm:text-base text-[#1D2B44] tabular-nums shrink-0">
              {progressPct}%
            </span>
          </div>

          {/* Prompt Banner: Spell Picture Card OR Friendly Instruction */}
          {isSpellMode && illustrationKey ? (
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-5 bg-amber-50/90 border-2 border-[#1D2B44]/25 rounded-3xl px-4 py-3 sm:py-4">
              <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl bg-white border-[3px] border-[#1D2B44] shadow-[0_4px_0_#1D2B44] flex items-center justify-center shrink-0">
                <LetterArt letter={illustrationKey} className="w-20 h-20 sm:w-24 sm:h-24" />
              </div>
              <div className="text-center sm:text-left">
                <div className="font-display font-bold text-xl sm:text-3xl text-[#1D2B44]">
                  Spell this word!
                </div>
                <p className="text-xs sm:text-sm font-semibold text-slate-600 mt-0.5">
                  {clue}
                </p>
                <button
                  type="button"
                  onClick={() => onSpeak(levelTitle)}
                  className="mt-2 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-white hover:bg-sky-50 border-2 border-[#1D2B44] shadow-[0_2px_0_#1D2B44] text-xs font-bold text-[#1D2B44] cursor-pointer active:translate-y-0.5"
                >
                  <Volume2 className="w-4 h-4 text-sky-600" />
                  <span>Hear Word</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="flex flex-wrap items-center justify-between gap-2 px-1">
              <div className="font-display font-bold text-lg sm:text-2xl text-[#1D2B44]">
                {isOrderMode
                  ? 'Fill the missing ABC train cars!'
                  : 'Match each wooden letter block to its cutout!'}
              </div>
              {hintEntry && (
                <div className="text-xs sm:text-sm font-bold text-amber-800 bg-amber-100 border-2 border-amber-400 rounded-xl px-3 py-1">
                  Try letter &ldquo;{hintEntry.letter}&rdquo;
                </div>
              )}
            </div>
          )}

          {/* Target Slots Area */}
          <div
            className={`flex items-center justify-center ${
              isOrderMode
                ? 'flex-nowrap gap-1.5 sm:gap-2.5 overflow-x-auto'
                : 'flex-wrap gap-2.5 sm:gap-4'
            } py-3 sm:py-4 px-2 rounded-3xl bg-[#F4D9B0] border-[3px] border-[#1D2B44] shadow-inner`}
          >
            {isOrderMode && (
              <div
                className="hidden sm:flex flex-col items-center justify-end w-16 h-20 mr-1 shrink-0"
                aria-hidden="true"
              >
                <div className="relative w-14 h-12 rounded-xl bg-[#F43F5E] border-[3px] border-[#1D2B44] flex items-center justify-center">
                  <div className="absolute -top-5 left-2 w-4 h-6 rounded-t-md bg-[#1D2B44]" />
                  <div className="w-6 h-5 rounded-md bg-[#BAE6FD] border-2 border-[#1D2B44]" />
                </div>
                <div className="flex gap-2 -mt-2">
                  <div className="w-5 h-5 rounded-full bg-[#334155] border-2 border-[#1D2B44]" />
                  <div className="w-5 h-5 rounded-full bg-[#334155] border-2 border-[#1D2B44]" />
                </div>
              </div>
            )}

            {slots.map((slot) => {
              const entry = ALPHABET_MAP[slot.filledLetter ?? slot.expectedLetter];
              const isHinted = hintSlotIndex === slot.index && slot.filledLetter === null;
              const isJustSnapped = lastSnappedSlot === slot.index;
              const isFilled = slot.filledLetter !== null;

              return (
                <div key={slot.index} className="relative flex flex-col items-center shrink-0">
                  {isJustSnapped && (
                    <span
                      className="pointer-events-none absolute -inset-2 rounded-3xl border-[4px] border-amber-400 animate-rainbow-ring"
                      aria-hidden="true"
                    />
                  )}

                  <button
                    ref={(el) => {
                      slotRefs.current[slot.index] = el;
                    }}
                    type="button"
                    onClick={() => handleSlotClick(slot)}
                    aria-label={
                      isFilled
                        ? `Placed letter ${slot.filledLetter}`
                        : isOrderMode
                        ? `Missing letter slot ${slot.index + 1}`
                        : `Slot for letter ${slot.expectedLetter}`
                    }
                    className={`relative flex flex-col items-center justify-center rounded-2xl sm:rounded-3xl border-[3px] font-display font-bold transition-transform cursor-pointer ${
                      mode === 'match'
                        ? 'w-[74px] h-[88px] sm:w-[98px] sm:h-[116px]'
                        : isOrderMode
                        ? 'w-[54px] h-[64px] sm:w-[88px] sm:h-[98px]'
                        : 'w-[66px] h-[76px] sm:w-[88px] sm:h-[98px]'
                    } ${
                      isFilled
                        ? `border-[#1D2B44] shadow-[0_5px_0_#1D2B44] ${isJustSnapped ? 'animate-snap-pop' : ''}`
                        : isHinted
                        ? 'bg-amber-100 border-amber-500 border-dashed shadow-[0_3px_0_rgba(245,158,11,0.45)] ring-4 ring-amber-300'
                        : selectedTileId
                        ? 'bg-[#FFF7E6] border-[#1D2B44]/60 border-dashed hover:bg-amber-50'
                        : 'bg-[#E5C18A] border-[#9A6B37] border-dashed'
                    }`}
                    style={
                      isFilled
                        ? {
                            backgroundColor: slot.locked ? '#FFFDF7' : entry?.bgColor ?? '#3B82F6',
                            color: slot.locked ? '#1D2B44' : entry?.textColor ?? '#FFFDF7',
                          }
                        : undefined
                    }
                  >
                    {isFilled ? (
                      <>
                        <span className="text-4xl sm:text-5xl leading-none">
                          {slot.filledLetter}
                        </span>
                        {mode === 'match' && entry && (
                          <span className="text-[10px] sm:text-xs font-bold mt-1 opacity-95">
                            {entry.word}
                          </span>
                        )}
                      </>
                    ) : (
                      <>
                        <span className="text-3xl sm:text-5xl leading-none text-[#8C5B2B]/55">
                          {isOrderMode ? '?' : slot.expectedLetter}
                        </span>
                        {mode === 'match' && entry && (
                          <span className="text-[10px] sm:text-xs font-bold mt-1 text-[#8C5B2B]/70">
                            {entry.word}
                          </span>
                        )}
                      </>
                    )}
                  </button>

                  {isOrderMode && (
                    <div className="flex items-center gap-3 -mt-1.5 pointer-events-none" aria-hidden="true">
                      <span className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-[#334155] border-2 border-[#1D2B44]" />
                      <span className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-[#334155] border-2 border-[#1D2B44]" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom Wooden Letter Block Tray */}
      <div className="bg-[#FFFDF7] border-[3px] border-[#1D2B44] rounded-3xl p-3 sm:p-5 shadow-[0_6px_0_rgba(29,43,68,0.25)]">
        <div className="flex items-center justify-between mb-2.5 px-1">
          <span className="text-xs sm:text-sm font-bold text-slate-600">
            {selectedTileId
              ? 'Now tap a matching cutout above!'
              : 'Drag a colorful block up — or tap a block, then tap a slot'}
          </span>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3.5 min-h-[78px] sm:min-h-[90px]">
          {trayTiles.map((tile) => {
            const isSelected = selectedTileId === tile.id;
            const isDragging = draggingTile?.tile.id === tile.id && dragStartRef.current?.moved;
            const isWrong = wrongTileId === tile.id;
            const entry = ALPHABET_MAP[tile.letter];

            return (
              <button
                key={tile.id}
                type="button"
                disabled={tile.used}
                data-wrong={isWrong ? wrongFeedbackKey : undefined}
                aria-label={`Letter block ${tile.letter}`}
                aria-pressed={isSelected}
                onPointerDown={(e) => handleTilePointerDown(e, tile)}
                onPointerMove={handleTilePointerMove}
                onPointerUp={(e) => handleTilePointerUp(e, tile)}
                onPointerCancel={() => {
                  dragStartRef.current = null;
                  setDraggingTile(null);
                }}
                className={`touch-none select-none w-[64px] h-[68px] sm:w-[78px] sm:h-[82px] rounded-2xl border-[3px] border-[#1D2B44] font-display font-bold flex flex-col items-center justify-center transition-transform ${
                  tile.used
                    ? 'opacity-20 scale-90 shadow-none cursor-default'
                    : isDragging
                    ? 'opacity-35 scale-95 cursor-grabbing'
                    : isSelected
                    ? '-translate-y-2 shadow-[0_7px_0_#1D2B44] ring-4 ring-amber-300 cursor-grab'
                    : 'shadow-[0_5px_0_#1D2B44] hover:-translate-y-1 active:translate-y-0.5 cursor-grab'
                } ${isWrong ? 'animate-wobble' : ''}`}
                style={{
                  backgroundColor: tile.bgColor,
                  color: tile.textColor,
                }}
              >
                <span className="text-3xl sm:text-4xl leading-none">{tile.letter}</span>
                {entry && (
                  <span className="text-[10px] font-bold opacity-85 leading-none mt-0.5">
                    {entry.lowercase}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Floating Drag Ghost Block */}
      {draggingTile && dragStartRef.current?.moved && (
        <div
          className="fixed z-50 pointer-events-none w-[78px] h-[82px] rounded-2xl border-[3px] border-[#1D2B44] shadow-[0_12px_24px_rgba(29,43,68,0.3)] flex flex-col items-center justify-center font-display font-bold"
          style={{
            left: draggingTile.x - 39,
            top: draggingTile.y - 41,
            backgroundColor: draggingTile.tile.bgColor,
            color: draggingTile.tile.textColor,
            transform: 'scale(1.08) rotate(-4deg)',
          }}
          aria-hidden="true"
        >
          <span className="text-4xl leading-none">{draggingTile.tile.letter}</span>
        </div>
      )}
    </div>
  );
};
