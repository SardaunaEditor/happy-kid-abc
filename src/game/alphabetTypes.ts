export type PuzzleMode = 'match' | 'spell' | 'order';

export type GameScreenState = 'title' | 'playing' | 'paused' | 'gameover';

export interface LetterEntry {
  letter: string;
  lowercase: string;
  word: string;
  phonics: string;
  bgColor: string;
  accentColor: string;
  textColor: string;
}

export interface MatchLevelDef {
  id: string;
  index: number;
  title: string;
  subtitle: string;
  letters: string[];
}

export interface SpellLevelDef {
  id: string;
  index: number;
  word: string;
  illustrationKey: string;
  clue: string;
  extraLetters: string[];
}

export interface OrderLevelDef {
  id: string;
  index: number;
  title: string;
  sequence: string[];
  missingIndices: number[];
  distractors: string[];
}

export interface TrayTile {
  id: string;
  letter: string;
  bgColor: string;
  textColor: string;
  used: boolean;
}

export interface ModeSaveRecord {
  highestUnlocked: number;
  starsByLevel: Record<number, number>;
  bestScoreByLevel: Record<number, number>;
}

export interface AbdSaveProgress {
  totalScore: number;
  lastMode: PuzzleMode;
  muted: boolean;
  voiceEnabled: boolean;
  modes: Record<PuzzleMode, ModeSaveRecord>;
}

export interface EndRunSummary {
  mode: PuzzleMode;
  levelIndex: number;
  levelTitle: string;
  score: number;
  bestScore: number;
  earnedStars: number;
  mistakes: number;
  hintsUsed: number;
  featuredWord: string;
  featuredLetter: string;
  hasNextLevel: boolean;
}
