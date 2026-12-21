import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ALPHABET_MAP,
  MATCH_LEVELS,
  ORDER_LEVELS,
  SPELL_LEVELS,
  getLevelCount,
} from './game/alphabetData';
import {
  applyLevelCompletion,
  buildMatchTray,
  buildOrderTray,
  buildSpellTray,
  calculatePuzzleScore,
  calculatePuzzleStars,
  findNextHintIndex,
  isMatchCorrect,
  isPuzzleComplete,
  loadAbdSave,
  persistAbdSave,
} from './game/alphabetRules';
import { AbdSaveProgress, EndRunSummary, GameScreenState, PuzzleMode, TrayTile } from './game/alphabetTypes';
import { SoundEngine } from './game/audio';
import { AlphabetTitleOverlay } from './components/AlphabetTitleOverlay';
import { PuzzleHud } from './components/PuzzleHud';
import { PuzzleBoard, PuzzleSlotView } from './components/PuzzleBoard';
import { PuzzlePauseModal, PuzzleVictoryModal } from './components/PuzzleStatusModals';
import { AbcBookModal } from './components/AbcBookModal';
import { AndroidDeployModal } from './components/AndroidDeployModal';
import { ConfettiBurst } from './components/ConfettiBurst';

const TITLE_BG_SRC = '/src/assets/images/happy_kid_abd_bg_1797852100358.jpg';

function buildLevelState(mode: PuzzleMode, levelIndex: number): {
  title: string;
  clue?: string;
  illustrationKey?: string;
  slots: PuzzleSlotView[];
  tray: TrayTile[];
} {
  if (mode === 'match') {
    const def = MATCH_LEVELS[levelIndex] ?? MATCH_LEVELS[0];
    return {
      title: def.title,
      slots: def.letters.map((letter, idx) => ({
        index: idx,
        expectedLetter: letter,
        filledLetter: null,
        locked: false,
      })),
      tray: buildMatchTray(def.index),
    };
  }
  if (mode === 'spell') {
    const def = SPELL_LEVELS[levelIndex] ?? SPELL_LEVELS[0];
    return {
      title: def.word,
      clue: def.clue,
      illustrationKey: def.illustrationKey,
      slots: def.word.split('').map((letter, idx) => ({
        index: idx,
        expectedLetter: letter,
        filledLetter: null,
        locked: false,
      })),
      tray: buildSpellTray(def.index),
    };
  }
  const def = ORDER_LEVELS[levelIndex] ?? ORDER_LEVELS[0];
  return {
    title: def.title,
    slots: def.sequence.map((letter, idx) => {
      const isMissing = def.missingIndices.includes(idx);
      return {
        index: idx,
        expectedLetter: letter,
        filledLetter: isMissing ? null : letter,
        locked: !isMissing,
      };
    }),
    tray: buildOrderTray(def.index),
  };
}

export default function App() {
  const soundRef = useRef<SoundEngine | null>(null);
  if (!soundRef.current) {
    soundRef.current = new SoundEngine();
  }

  const [save, setSave] = useState<AbdSaveProgress>(() =>
    loadAbdSave(typeof window !== 'undefined' ? window.localStorage : null)
  );
  const saveRef = useRef(save);
  saveRef.current = save;

  const [screen, setScreen] = useState<GameScreenState>('title');
  const [selectedMode, setSelectedMode] = useState<PuzzleMode>(() => save.lastMode);
  const [levelIndex, setLevelIndex] = useState(0);

  const [puzzleTitle, setPuzzleTitle] = useState('');
  const [puzzleClue, setPuzzleClue] = useState<string | undefined>(undefined);
  const [illustrationKey, setIllustrationKey] = useState<string | undefined>(undefined);
  const [slots, setSlots] = useState<PuzzleSlotView[]>([]);
  const [trayTiles, setTrayTiles] = useState<TrayTile[]>([]);
  const [selectedTileId, setSelectedTileId] = useState<string | null>(null);
  const [hintSlotIndex, setHintSlotIndex] = useState<number | null>(null);
  const [lastSnappedSlot, setLastSnappedSlot] = useState<number | null>(null);
  const [wrongTileId, setWrongTileId] = useState<string | null>(null);
  const [wrongFeedbackKey, setWrongFeedbackKey] = useState(0);

  const [runScore, setRunScore] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [hintsUsed, setHintsUsed] = useState(0);
  const [confettiKey, setConfettiKey] = useState(0);
  const [confettiSize, setConfettiSize] = useState<'small' | 'big'>('small');
  const [endSummary, setEndSummary] = useState<EndRunSummary | null>(null);

  const [abcBookOpen, setAbcBookOpen] = useState(false);
  const [deployModalOpen, setDeployModalOpen] = useState(false);
  const [titleBgError, setTitleBgError] = useState(false);

  const completionTimerRef = useRef<number | null>(null);

  useEffect(() => {
    soundRef.current?.setMuted(save.muted);
    soundRef.current?.setVoiceEnabled(save.voiceEnabled);
  }, [save.muted, save.voiceEnabled]);

  useEffect(() => {
    document.body.dataset.state = screen;
    if (screen === 'playing' && !save.muted) {
      soundRef.current?.startMusicLoop();
    } else {
      soundRef.current?.stopMusicLoop();
    }
    return () => {
      soundRef.current?.stopMusicLoop();
    };
  }, [screen, save.muted]);

  useEffect(() => {
    return () => {
      if (completionTimerRef.current !== null) {
        window.clearTimeout(completionTimerRef.current);
      }
    };
  }, []);

  const loadPuzzle = useCallback((mode: PuzzleMode, idx: number, fromUserGesture = true) => {
    if (completionTimerRef.current !== null) {
      window.clearTimeout(completionTimerRef.current);
      completionTimerRef.current = null;
    }
    if (fromUserGesture) {
      soundRef.current?.unlock();
    }
    const maxIdx = getLevelCount(mode) - 1;
    const clampedIdx = Math.max(0, Math.min(maxIdx, idx));
    const built = buildLevelState(mode, clampedIdx);

    setSelectedMode(mode);
    setLevelIndex(clampedIdx);
    setPuzzleTitle(built.title);
    setPuzzleClue(built.clue);
    setIllustrationKey(built.illustrationKey);
    setSlots(built.slots);
    setTrayTiles(built.tray);
    setSelectedTileId(null);
    setHintSlotIndex(null);
    setLastSnappedSlot(null);
    setWrongTileId(null);
    setRunScore(0);
    setMistakes(0);
    setHintsUsed(0);
    setEndSummary(null);
    setAbcBookOpen(false);
    setDeployModalOpen(false);
    setScreen('playing');

    const updatedSave: AbdSaveProgress = { ...saveRef.current, lastMode: mode };
    saveRef.current = updatedSave;
    setSave(updatedSave);
    persistAbdSave(window.localStorage, updatedSave);

    if (fromUserGesture) {
      soundRef.current?.playPop();
      if (mode === 'spell') {
        soundRef.current?.speak(`Spell ${built.title}!`);
      } else if (mode === 'order') {
        soundRef.current?.playTrainWhistle();
      }
    }
  }, []);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('autostart') === '1') {
      const m = params.get('mode');
      const startMode: PuzzleMode = m === 'spell' || m === 'order' ? m : 'match';
      loadPuzzle(startMode, 0, false);
    }
  }, [loadPuzzle]);

  const handleToggleMute = useCallback(() => {
    const nextMuted = !saveRef.current.muted;
    soundRef.current?.setMuted(nextMuted);
    const updated: AbdSaveProgress = { ...saveRef.current, muted: nextMuted };
    saveRef.current = updated;
    setSave(updated);
    persistAbdSave(window.localStorage, updated);
  }, []);

  const handleSpeak = useCallback((phrase: string) => {
    soundRef.current?.unlock();
    soundRef.current?.speak(phrase);
  }, []);

  const handleTryPlaceTile = useCallback(
    (tileId: string, slotIndex: number) => {
      if (screen !== 'playing') return;
      const tile = trayTiles.find((t) => t.id === tileId && !t.used);
      const slot = slots.find((s) => s.index === slotIndex && !s.locked && s.filledLetter === null);
      if (!tile || !slot) return;

      if (isMatchCorrect(slot.expectedLetter, tile.letter)) {
        const nextSlots = slots.map((s) =>
          s.index === slotIndex ? { ...s, filledLetter: tile.letter } : s
        );
        const nextTray = trayTiles.map((t) => (t.id === tileId ? { ...t, used: true } : t));
        const fillableNow = nextSlots.filter((s) => !s.locked);
        const placedNow = fillableNow.filter((s) => s.filledLetter !== null).length;

        setSlots(nextSlots);
        setTrayTiles(nextTray);
        setSelectedTileId(null);
        setHintSlotIndex(null);
        setLastSnappedSlot(slotIndex);
        setRunScore((prev) => prev + 100);
        setConfettiSize('small');
        setConfettiKey((k) => k + 1);

        soundRef.current?.playSnapCorrect(placedNow - 1);

        const complete = isPuzzleComplete(nextSlots.map((s) => s.filledLetter));
        if (complete) {
          const totalFillable = fillableNow.length;
          const finalScore = calculatePuzzleScore(totalFillable, mistakes, hintsUsed);
          const earnedStars = calculatePuzzleStars(mistakes, hintsUsed);
          const updatedSave = applyLevelCompletion(
            saveRef.current,
            selectedMode,
            levelIndex,
            earnedStars,
            finalScore
          );
          saveRef.current = updatedSave;
          setSave(updatedSave);
          persistAbdSave(window.localStorage, updatedSave);

          const featuredLetter =
            selectedMode === 'spell'
              ? illustrationKey ?? nextSlots[0]?.expectedLetter ?? 'A'
              : nextSlots[0]?.expectedLetter ?? 'A';
          const featuredWord =
            selectedMode === 'spell'
              ? puzzleTitle
              : nextSlots.map((s) => s.expectedLetter).join(' ');

          const summary: EndRunSummary = {
            mode: selectedMode,
            levelIndex,
            levelTitle: puzzleTitle,
            score: finalScore,
            bestScore: updatedSave.modes[selectedMode].bestScoreByLevel[levelIndex] ?? finalScore,
            earnedStars,
            mistakes,
            hintsUsed,
            featuredWord,
            featuredLetter,
            hasNextLevel: levelIndex + 1 < getLevelCount(selectedMode),
          };

          completionTimerRef.current = window.setTimeout(() => {
            setRunScore(finalScore);
            setEndSummary(summary);
            setConfettiSize('big');
            setConfettiKey((k) => k + 1);
            soundRef.current?.playVictory();
            if (selectedMode === 'order') {
              soundRef.current?.playTrainWhistle();
            }
            const spoken =
              selectedMode === 'spell'
                ? `Yay! You spelled ${puzzleTitle}!`
                : `Awesome job!`;
            soundRef.current?.speak(spoken);
            setScreen('gameover');
          }, 420);
        } else {
          const info = ALPHABET_MAP[tile.letter];
          if (info && selectedMode === 'match') {
            soundRef.current?.speak(`${info.letter}! ${info.word}!`);
          } else {
            soundRef.current?.speak(tile.letter);
          }
        }
      } else {
        setMistakes((m) => m + 1);
        setWrongTileId(tile.id);
        setWrongFeedbackKey((k) => k + 1);
        soundRef.current?.playWrongBoop();
        window.setTimeout(() => {
          setWrongTileId((curr) => (curr === tile.id ? null : curr));
        }, 420);
      }
    },
    [
      screen,
      trayTiles,
      slots,
      mistakes,
      hintsUsed,
      selectedMode,
      levelIndex,
      puzzleTitle,
      illustrationKey,
    ]
  );

  const handleHint = useCallback(() => {
    const nextIdx = findNextHintIndex(slots.map((s) => s.filledLetter));
    if (nextIdx === -1) return;
    setHintSlotIndex(nextIdx);
    setHintsUsed((h) => h + 1);
    soundRef.current?.playHintChime();
    const expected = slots[nextIdx].expectedLetter;
    const matchTile = trayTiles.find((t) => !t.used && t.letter === expected);
    if (matchTile) {
      setSelectedTileId(matchTile.id);
    }
    soundRef.current?.speak(`Try letter ${expected}!`);
  }, [slots, trayTiles]);

  // Keyboard shortcuts: Enter/Space to start on Title, P/Esc to pause, A-Z to place matching letter block
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (abcBookOpen || deployModalOpen) {
        if (e.key === 'Escape') {
          setAbcBookOpen(false);
          setDeployModalOpen(false);
        }
        return;
      }

      if (screen === 'title') {
        if (e.key === 'Enter' || e.code === 'Space') {
          e.preventDefault();
          loadPuzzle(selectedMode, saveRef.current.modes[selectedMode].highestUnlocked, true);
        }
        return;
      }

      if (e.key === 'Escape' || e.key.toLowerCase() === 'p') {
        if (screen === 'playing') {
          setScreen('paused');
        } else if (screen === 'paused') {
          setScreen('playing');
        }
        return;
      }

      if (screen === 'playing' && /^[a-zA-Z]$/.test(e.key)) {
        const letter = e.key.toUpperCase();
        const openSlot = slots.find(
          (s) => !s.locked && s.filledLetter === null && s.expectedLetter === letter
        );
        const matchTile = trayTiles.find((t) => !t.used && t.letter === letter);
        if (openSlot && matchTile) {
          handleTryPlaceTile(matchTile.id, openSlot.index);
        } else if (matchTile) {
          const firstOpen = slots.find((s) => !s.locked && s.filledLetter === null);
          if (firstOpen) {
            handleTryPlaceTile(matchTile.id, firstOpen.index);
          }
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [screen, abcBookOpen, deployModalOpen, selectedMode, slots, trayTiles, loadPuzzle, handleTryPlaceTile]);

  const fillableSlots = useMemo(() => slots.filter((s) => !s.locked), [slots]);
  const placedCount = useMemo(
    () => fillableSlots.filter((s) => s.filledLetter !== null).length,
    [fillableSlots]
  );

  return (
    <main className="relative w-screen h-[100dvh] overflow-hidden select-none">
      {/* Title Screen Illustrated Gouache Backdrop */}
      {screen === 'title' ? (
        <div className="relative w-full h-full rainbow-sky-bg overflow-hidden">
          {!titleBgError && (
            <img
              src={TITLE_BG_SRC}
              alt=""
              referrerPolicy="no-referrer"
              onError={() => setTitleBgError(true)}
              className="absolute inset-0 w-full h-full object-cover object-right scale-[1.06]"
            />
          )}
          <AlphabetTitleOverlay
            selectedMode={selectedMode}
            saveProgress={save}
            muted={save.muted}
            onSelectMode={(m) => {
              setSelectedMode(m);
              soundRef.current?.playPop();
            }}
            onStart={(mode) =>
              loadPuzzle(mode, save.modes[mode].highestUnlocked, true)
            }
            onOpenAbcBook={() => {
              soundRef.current?.unlock();
              soundRef.current?.playPop();
              setAbcBookOpen(true);
            }}
            onOpenDeployModal={() => setDeployModalOpen(true)}
            onToggleMute={handleToggleMute}
          />
        </div>
      ) : (
        /* Active Rainbow Storybook Puzzle Stage */
        <div className="relative w-full h-full rainbow-sky-bg flex flex-col overflow-hidden">
          {/* Decorative Soft Floating Rainbow Arc & Clouds */}
          <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true">
            <div className="rainbow-bar absolute top-0 inset-x-0 h-2.5" />
            <svg
              viewBox="0 0 640 320"
              className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-[540px] sm:w-[780px] opacity-28"
            >
              <path d="M40 310 A280 280 0 0 1 600 310" fill="none" stroke="#F43F5E" strokeWidth="26" />
              <path d="M72 310 A248 248 0 0 1 568 310" fill="none" stroke="#FB923C" strokeWidth="26" />
              <path d="M104 310 A216 216 0 0 1 536 310" fill="none" stroke="#FACC15" strokeWidth="26" />
              <path d="M136 310 A184 184 0 0 1 504 310" fill="none" stroke="#10B981" strokeWidth="26" />
              <path d="M168 310 A152 152 0 0 1 472 310" fill="none" stroke="#3B82F6" strokeWidth="26" />
              <path d="M200 310 A120 120 0 0 1 440 310" fill="none" stroke="#8B5CF6" strokeWidth="26" />
            </svg>
            <div className="animate-float-drift absolute top-20 left-8 w-24 h-10 rounded-full bg-white/75" />
            <div className="animate-float-slow absolute top-28 right-12 w-28 h-11 rounded-full bg-white/70" />
          </div>

          <PuzzleHud
            mode={selectedMode}
            levelIndex={levelIndex}
            totalLevels={getLevelCount(selectedMode)}
            levelTitle={puzzleTitle}
            score={runScore}
            placedCount={placedCount}
            totalSlots={fillableSlots.length}
            muted={save.muted}
            onSelectMode={(m) => loadPuzzle(m, save.modes[m].highestUnlocked, true)}
            onHint={handleHint}
            onToggleMute={handleToggleMute}
            onPause={() => setScreen('paused')}
            onHome={() => setScreen('title')}
          />

          <div className="flex-1 flex flex-col justify-center overflow-y-auto py-1">
            <PuzzleBoard
              mode={selectedMode}
              levelTitle={puzzleTitle}
              clue={puzzleClue}
              illustrationKey={illustrationKey}
              slots={slots}
              trayTiles={trayTiles}
              selectedTileId={selectedTileId}
              hintSlotIndex={hintSlotIndex}
              lastSnappedSlot={lastSnappedSlot}
              wrongFeedbackKey={wrongFeedbackKey}
              wrongTileId={wrongTileId}
              onSelectTile={(id) => {
                setSelectedTileId(id);
                if (id) soundRef.current?.playPop();
              }}
              onTryPlaceTile={handleTryPlaceTile}
              onSpeak={handleSpeak}
            />
          </div>
        </div>
      )}

      {/* Modals & Celebrations */}
      <ConfettiBurst triggerKey={confettiKey} intensity={confettiSize} />

      {screen === 'paused' && (
        <PuzzlePauseModal
          levelTitle={puzzleTitle}
          onResume={() => setScreen('playing')}
          onRestart={() => loadPuzzle(selectedMode, levelIndex, true)}
          onTitle={() => setScreen('title')}
        />
      )}

      {screen === 'gameover' && endSummary && (
        <PuzzleVictoryModal
          summary={endSummary}
          onSpeak={handleSpeak}
          onNext={() => loadPuzzle(endSummary.mode, endSummary.levelIndex + 1, true)}
          onReplay={() => loadPuzzle(endSummary.mode, endSummary.levelIndex, true)}
          onTitle={() => setScreen('title')}
        />
      )}

      {abcBookOpen && (
        <AbcBookModal
          onSpeak={handleSpeak}
          onClose={() => setAbcBookOpen(false)}
        />
      )}

      {deployModalOpen && <AndroidDeployModal onClose={() => setDeployModalOpen(false)} />}
    </main>
  );
}
