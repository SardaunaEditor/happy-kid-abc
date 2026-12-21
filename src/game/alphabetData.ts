import { LetterEntry, MatchLevelDef, OrderLevelDef, PuzzleMode, SpellLevelDef } from './alphabetTypes';

export const BLOCK_PALETTE = [
  { bg: '#F43F5E', accent: '#FDA4AF', text: '#FFFDF7' }, // Coral Red
  { bg: '#3B82F6', accent: '#93C5FD', text: '#FFFDF7' }, // Sky Blue
  { bg: '#10B981', accent: '#6EE7B7', text: '#FFFDF7' }, // Mint Emerald
  { bg: '#F59E0B', accent: '#FDE68A', text: '#1D2B44' }, // Sunny Amber
  { bg: '#8B5CF6', accent: '#C4B5FD', text: '#FFFDF7' }, // Berry Purple
  { bg: '#EC4899', accent: '#F9A8D4', text: '#FFFDF7' }, // Blossom Pink
  { bg: '#06B6D4', accent: '#67E8F9', text: '#1D2B44' }, // Splash Teal
  { bg: '#84CC16', accent: '#D9F99D', text: '#1D2B44' }, // Meadow Lime
];

export const ALPHABET_ENTRIES: LetterEntry[] = [
  { letter: 'A', lowercase: 'a', word: 'Apple', phonics: 'ah', bgColor: '#F43F5E', accentColor: '#FECDD3', textColor: '#FFFDF7' },
  { letter: 'B', lowercase: 'b', word: 'Ball', phonics: 'buh', bgColor: '#3B82F6', accentColor: '#BFDBFE', textColor: '#FFFDF7' },
  { letter: 'C', lowercase: 'c', word: 'Cat', phonics: 'kuh', bgColor: '#F59E0B', accentColor: '#FDE68A', textColor: '#1D2B44' },
  { letter: 'D', lowercase: 'd', word: 'Dog', phonics: 'duh', bgColor: '#10B981', accentColor: '#A7F3D0', textColor: '#FFFDF7' },
  { letter: 'E', lowercase: 'e', word: 'Elephant', phonics: 'eh', bgColor: '#8B5CF6', accentColor: '#DDD6FE', textColor: '#FFFDF7' },
  { letter: 'F', lowercase: 'f', word: 'Fish', phonics: 'fuh', bgColor: '#06B6D4', accentColor: '#A5F3FC', textColor: '#1D2B44' },
  { letter: 'G', lowercase: 'g', word: 'Grapes', phonics: 'guh', bgColor: '#A855F7', accentColor: '#E9D5FF', textColor: '#FFFDF7' },
  { letter: 'H', lowercase: 'h', word: 'House', phonics: 'huh', bgColor: '#EC4899', accentColor: '#FBCFE8', textColor: '#FFFDF7' },
  { letter: 'I', lowercase: 'i', word: 'Ice Cream', phonics: 'ih', bgColor: '#FB7185', accentColor: '#FFE4E6', textColor: '#FFFDF7' },
  { letter: 'J', lowercase: 'j', word: 'Jam', phonics: 'juh', bgColor: '#E11D48', accentColor: '#FECDD3', textColor: '#FFFDF7' },
  { letter: 'K', lowercase: 'k', word: 'Kite', phonics: 'kuh', bgColor: '#0EA5E9', accentColor: '#BAE6FD', textColor: '#FFFDF7' },
  { letter: 'L', lowercase: 'l', word: 'Lion', phonics: 'luh', bgColor: '#F59E0B', accentColor: '#FEF3C7', textColor: '#1D2B44' },
  { letter: 'M', lowercase: 'm', word: 'Moon', phonics: 'muh', bgColor: '#6366F1', accentColor: '#C7D2FE', textColor: '#FFFDF7' },
  { letter: 'N', lowercase: 'n', word: 'Nest', phonics: 'nuh', bgColor: '#84CC16', accentColor: '#ECFCCB', textColor: '#1D2B44' },
  { letter: 'O', lowercase: 'o', word: 'Orange', phonics: 'aw', bgColor: '#F97316', accentColor: '#FFEDD5', textColor: '#FFFDF7' },
  { letter: 'P', lowercase: 'p', word: 'Pear', phonics: 'puh', bgColor: '#22C55E', accentColor: '#DCFCE7', textColor: '#1D2B44' },
  { letter: 'Q', lowercase: 'q', word: 'Queen', phonics: 'kwuh', bgColor: '#9333EA', accentColor: '#F3E8FF', textColor: '#FFFDF7' },
  { letter: 'R', lowercase: 'r', word: 'Rainbow', phonics: 'ruh', bgColor: '#EF4444', accentColor: '#FEE2E2', textColor: '#FFFDF7' },
  { letter: 'S', lowercase: 's', word: 'Sun', phonics: 'suh', bgColor: '#EAB308', accentColor: '#FEF9C3', textColor: '#1D2B44' },
  { letter: 'T', lowercase: 't', word: 'Tree', phonics: 'tuh', bgColor: '#16A34A', accentColor: '#BBF7D0', textColor: '#FFFDF7' },
  { letter: 'U', lowercase: 'u', word: 'Umbrella', phonics: 'uh', bgColor: '#3B82F6', accentColor: '#DBEAFE', textColor: '#FFFDF7' },
  { letter: 'V', lowercase: 'v', word: 'Van', phonics: 'vuh', bgColor: '#14B8A6', accentColor: '#CCFBF1', textColor: '#1D2B44' },
  { letter: 'W', lowercase: 'w', word: 'Whale', phonics: 'wuh', bgColor: '#0284C7', accentColor: '#E0F2FE', textColor: '#FFFDF7' },
  { letter: 'X', lowercase: 'x', word: 'Xylophone', phonics: 'ks', bgColor: '#D946EF', accentColor: '#FAE8FF', textColor: '#FFFDF7' },
  { letter: 'Y', lowercase: 'y', word: 'Yo-yo', phonics: 'yuh', bgColor: '#FACC15', accentColor: '#FEF9C3', textColor: '#1D2B44' },
  { letter: 'Z', lowercase: 'z', word: 'Zebra', phonics: 'zuh', bgColor: '#475569', accentColor: '#E2E8F0', textColor: '#FFFDF7' },
];

export const ALPHABET_MAP: Record<string, LetterEntry> = Object.fromEntries(
  ALPHABET_ENTRIES.map((entry) => [entry.letter, entry])
);

export const MODE_META: Record<
  PuzzleMode,
  { id: PuzzleMode; title: string; shortLabel: string; tagline: string; color: string }
> = {
  match: {
    id: 'match',
    title: 'Letter Match',
    shortLabel: 'Match',
    tagline: 'Fit blocks into cutouts',
    color: '#F43F5E',
  },
  spell: {
    id: 'spell',
    title: 'Spell Words',
    shortLabel: 'Spell',
    tagline: 'Build cute picture words',
    color: '#3B82F6',
  },
  order: {
    id: 'order',
    title: 'ABC Train',
    shortLabel: 'Order',
    tagline: 'Fill missing train cars',
    color: '#10B981',
  },
};

export const MATCH_LEVELS: MatchLevelDef[] = [
  { id: 'm1', index: 0, title: 'ABC Starts', subtitle: 'A, B, C, D', letters: ['A', 'B', 'C', 'D'] },
  { id: 'm2', index: 1, title: 'Sunny Letters', subtitle: 'E, F, G, H, I', letters: ['E', 'F', 'G', 'H', 'I'] },
  { id: 'm3', index: 2, title: 'Forest Mix', subtitle: 'J, K, L, M, N', letters: ['J', 'K', 'L', 'M', 'N'] },
  { id: 'm4', index: 3, title: 'Cloud Parade', subtitle: 'O, P, Q, R, S', letters: ['O', 'P', 'Q', 'R', 'S'] },
  { id: 'm5', index: 4, title: 'Star Finish', subtitle: 'T, U, V, W, X, Y, Z', letters: ['T', 'U', 'V', 'W', 'X', 'Y', 'Z'] },
];

export const SPELL_LEVELS: SpellLevelDef[] = [
  { id: 's1', index: 0, word: 'CAT', illustrationKey: 'C', clue: 'Meows and loves naps', extraLetters: ['B', 'D'] },
  { id: 's2', index: 1, word: 'DOG', illustrationKey: 'D', clue: 'Wags its happy tail', extraLetters: ['M', 'T'] },
  { id: 's3', index: 2, word: 'SUN', illustrationKey: 'S', clue: 'Shines bright in the sky', extraLetters: ['P', 'A'] },
  { id: 's4', index: 3, word: 'BUS', illustrationKey: 'V', clue: 'Wheels go round and round', extraLetters: ['C', 'N'] },
  { id: 's5', index: 4, word: 'HAT', illustrationKey: 'H', clue: 'Worn on top of your head', extraLetters: ['R', 'O'] },
  { id: 's6', index: 5, word: 'STAR', illustrationKey: 'S', clue: 'Twinkles softly at night', extraLetters: ['M', 'P'] },
  { id: 's7', index: 6, word: 'FISH', illustrationKey: 'F', clue: 'Swims in the blue water', extraLetters: ['D', 'E'] },
  { id: 's8', index: 7, word: 'TREE', illustrationKey: 'T', clue: 'Tall with green leaves', extraLetters: ['L', 'B'] },
  { id: 's9', index: 8, word: 'KITE', illustrationKey: 'K', clue: 'Flies high in the wind', extraLetters: ['R', 'N'] },
  { id: 's10', index: 9, word: 'MOON', illustrationKey: 'M', clue: 'Glows bright at bedtime', extraLetters: ['T', 'A'] },
];

export const ORDER_LEVELS: OrderLevelDef[] = [
  {
    id: 'o1',
    index: 0,
    title: 'First Ride',
    sequence: ['A', 'B', 'C', 'D', 'E'],
    missingIndices: [2],
    distractors: ['F', 'G', 'M'],
  },
  {
    id: 'o2',
    index: 1,
    title: 'Garden Track',
    sequence: ['D', 'E', 'F', 'G', 'H'],
    missingIndices: [1, 3],
    distractors: ['A', 'K'],
  },
  {
    id: 'o3',
    index: 2,
    title: 'River Bridge',
    sequence: ['H', 'I', 'J', 'K', 'L'],
    missingIndices: [2, 4],
    distractors: ['B', 'P'],
  },
  {
    id: 'o4',
    index: 3,
    title: 'Meadow Loop',
    sequence: ['M', 'N', 'O', 'P', 'Q'],
    missingIndices: [1, 3],
    distractors: ['E', 'T'],
  },
  {
    id: 'o5',
    index: 4,
    title: 'Sky Express',
    sequence: ['R', 'S', 'T', 'U', 'V'],
    missingIndices: [0, 2, 4],
    distractors: ['D', 'W'],
  },
  {
    id: 'o6',
    index: 5,
    title: 'Starlight Finale',
    sequence: ['V', 'W', 'X', 'Y', 'Z'],
    missingIndices: [1, 3, 4],
    distractors: ['A', 'Q'],
  },
];

export function getLevelCount(mode: PuzzleMode): number {
  if (mode === 'match') return MATCH_LEVELS.length;
  if (mode === 'spell') return SPELL_LEVELS.length;
  return ORDER_LEVELS.length;
}
