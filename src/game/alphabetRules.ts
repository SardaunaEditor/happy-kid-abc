import { ALPHABET_MAP, MATCH_LEVELS, ORDER_LEVELS, SPELL_LEVELS, getLevelCount } from './alphabetData';
import { AbdSaveProgress, PuzzleMode, TrayTile } from './alphabetTypes';

export const SAVE_STORAGE_KEY = 'happy-kid-abd-save-v1';

/**
 * Deterministic Fisher-Yates shuffle using a seeded PRNG (or Math.random if omitted).
 */
export function shuffleItems<T>(items: T[], seed?: number): T[] {
  const result = [...items];
  let s = seed ?? Math.floor(Math.random() * 1_000_000);
  const nextRand = () => {
    if (seed === undefined) return Math.random();
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 0xffffffff;
  };
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(nextRand() * (i + 1));
    const tmp = result[i];
    result[i] = result[j];
    result[j] = tmp;
  }
  return result;
}

export function createTrayTile(id: string, letter: string): TrayTile {
  const entry = ALPHABET_MAP[letter.toUpperCase()];
  return {
    id,
    letter: letter.toUpperCase(),
    bgColor: entry?.bgColor ?? '#3B82F6',
    textColor: entry?.textColor ?? '#FFFDF7',
    used: false,
  };
}

export function buildMatchTray(levelIndex: number, seed?: number): TrayTile[] {
  const level = MATCH_LEVELS[levelIndex] ?? MATCH_LEVELS[0];
  const tiles = level.letters.map((letter, idx) => createTrayTile(`m-${levelIndex}-${idx}-${letter}`, letter));
  return shuffleItems(tiles, seed);
}

export function buildSpellTray(levelIndex: number, seed?: number): TrayTile[] {
  const level = SPELL_LEVELS[levelIndex] ?? SPELL_LEVELS[0];
  const letters = [...level.word.split(''), ...level.extraLetters];
  const tiles = letters.map((letter, idx) => createTrayTile(`s-${levelIndex}-${idx}-${letter}`, letter));
  return shuffleItems(tiles, seed);
}

export function buildOrderTray(levelIndex: number, seed?: number): TrayTile[] {
  const level = ORDER_LEVELS[levelIndex] ?? ORDER_LEVELS[0];
  const needed = level.missingIndices.map((idx) => level.sequence[idx]);
  const letters = [...needed, ...level.distractors];
  const tiles = letters.map((letter, idx) => createTrayTile(`o-${levelIndex}-${idx}-${letter}`, letter));
  return shuffleItems(tiles, seed);
}

export function isMatchCorrect(slotLetter: string, candidateLetter: string): boolean {
  return slotLetter.toUpperCase() === candidateLetter.toUpperCase();
}

export function calculatePuzzleStars(mistakes: number, hintsUsed: number): number {
  const penalty = mistakes + hintsUsed;
  if (penalty === 0) return 3;
  if (penalty <= 2) return 2;
  return 1;
}

export function calculatePuzzleScore(
  slotsCount: number,
  mistakes: number,
  hintsUsed: number
): number {
  const base = slotsCount * 100;
  const accuracyBonus = mistakes === 0 ? 150 : Math.max(0, 100 - mistakes * 25);
  const hintPenalty = hintsUsed * 20;
  return Math.max(slotsCount * 50, base + accuracyBonus - hintPenalty);
}

export function findNextHintIndex(slots: Array<string | null>): number {
  return slots.findIndex((val) => val === null);
}

export function isPuzzleComplete(slots: Array<string | null>): boolean {
  return slots.length > 0 && slots.every((val) => val !== null);
}

export function createDefaultSave(): AbdSaveProgress {
  return {
    totalScore: 0,
    lastMode: 'match',
    muted: false,
    voiceEnabled: true,
    modes: {
      match: { highestUnlocked: 0, starsByLevel: {}, bestScoreByLevel: {} },
      spell: { highestUnlocked: 0, starsByLevel: {}, bestScoreByLevel: {} },
      order: { highestUnlocked: 0, starsByLevel: {}, bestScoreByLevel: {} },
    },
  };
}

export function loadAbdSave(storage: Pick<Storage, 'getItem'> | null): AbdSaveProgress {
  if (!storage) return createDefaultSave();
  try {
    const raw = storage.getItem(SAVE_STORAGE_KEY);
    if (!raw) return createDefaultSave();
    const parsed = JSON.parse(raw) as Partial<AbdSaveProgress>;
    const defaults = createDefaultSave();
    const modes: AbdSaveProgress['modes'] = {
      match: {
        highestUnlocked: Math.max(0, Number(parsed.modes?.match?.highestUnlocked ?? 0)),
        starsByLevel: { ...(parsed.modes?.match?.starsByLevel ?? {}) },
        bestScoreByLevel: { ...(parsed.modes?.match?.bestScoreByLevel ?? {}) },
      },
      spell: {
        highestUnlocked: Math.max(0, Number(parsed.modes?.spell?.highestUnlocked ?? 0)),
        starsByLevel: { ...(parsed.modes?.spell?.starsByLevel ?? {}) },
        bestScoreByLevel: { ...(parsed.modes?.spell?.bestScoreByLevel ?? {}) },
      },
      order: {
        highestUnlocked: Math.max(0, Number(parsed.modes?.order?.highestUnlocked ?? 0)),
        starsByLevel: { ...(parsed.modes?.order?.starsByLevel ?? {}) },
        bestScoreByLevel: { ...(parsed.modes?.order?.bestScoreByLevel ?? {}) },
      },
    };
    const validMode: PuzzleMode =
      parsed.lastMode === 'spell' || parsed.lastMode === 'order' ? parsed.lastMode : 'match';
    return {
      totalScore: Math.max(0, Number(parsed.totalScore ?? defaults.totalScore)),
      lastMode: validMode,
      muted: Boolean(parsed.muted),
      voiceEnabled: parsed.voiceEnabled !== undefined ? Boolean(parsed.voiceEnabled) : true,
      modes,
    };
  } catch {
    return createDefaultSave();
  }
}

export function persistAbdSave(storage: Pick<Storage, 'setItem'> | null, save: AbdSaveProgress): void {
  if (!storage) return;
  try {
    storage.setItem(SAVE_STORAGE_KEY, JSON.stringify(save));
  } catch {
    // Ignore quota errors on restricted devices
  }
}

export function applyLevelCompletion(
  save: AbdSaveProgress,
  mode: PuzzleMode,
  levelIndex: number,
  earnedStars: number,
  score: number
): AbdSaveProgress {
  const modeRecord = save.modes[mode];
  const prevStars = modeRecord.starsByLevel[levelIndex] ?? 0;
  const prevBest = modeRecord.bestScoreByLevel[levelIndex] ?? 0;
  const scoreDelta = score > prevBest ? score - prevBest : 0;
  const maxIndex = getLevelCount(mode) - 1;
  const nextUnlocked = Math.min(maxIndex, Math.max(modeRecord.highestUnlocked, levelIndex + 1));

  return {
    ...save,
    lastMode: mode,
    totalScore: save.totalScore + scoreDelta,
    modes: {
      ...save.modes,
      [mode]: {
        highestUnlocked: nextUnlocked,
        starsByLevel: {
          ...modeRecord.starsByLevel,
          [levelIndex]: Math.max(prevStars, earnedStars),
        },
        bestScoreByLevel: {
          ...modeRecord.bestScoreByLevel,
          [levelIndex]: Math.max(prevBest, score),
        },
      },
    },
  };
}

export function getTotalEarnedStars(save: AbdSaveProgress): { earned: number; total: number } {
  const modes: PuzzleMode[] = ['match', 'spell', 'order'];
  let earned = 0;
  let total = 0;
  for (const mode of modes) {
    total += getLevelCount(mode) * 3;
    const record = save.modes[mode];
    for (const val of Object.values(record.starsByLevel)) {
      earned += Math.max(0, Math.min(3, Number(val) || 0));
    }
  }
  return { earned, total };
}
