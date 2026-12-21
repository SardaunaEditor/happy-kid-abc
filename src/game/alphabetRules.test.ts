import test from 'node:test';
import assert from 'node:assert/strict';
import { ALPHABET_ENTRIES, MATCH_LEVELS, ORDER_LEVELS, SPELL_LEVELS } from './alphabetData';
import {
  applyLevelCompletion,
  buildMatchTray,
  buildOrderTray,
  buildSpellTray,
  calculatePuzzleScore,
  calculatePuzzleStars,
  createDefaultSave,
  findNextHintIndex,
  getTotalEarnedStars,
  isMatchCorrect,
  isPuzzleComplete,
  loadAbdSave,
} from './alphabetRules';

test('ALPHABET_ENTRIES includes all 26 unique uppercase letters A through Z', () => {
  assert.equal(ALPHABET_ENTRIES.length, 26);
  const letters = ALPHABET_ENTRIES.map((e) => e.letter).join('');
  assert.equal(letters, 'ABCDEFGHIJKLMNOPQRSTUVWXYZ');
  for (const entry of ALPHABET_ENTRIES) {
    assert.ok(entry.word.length >= 2);
    assert.equal(entry.lowercase, entry.letter.toLowerCase());
  }
});

test('MATCH_LEVELS covers the full alphabet A-Z across levels', () => {
  const covered = new Set<string>();
  for (const lvl of MATCH_LEVELS) {
    for (const l of lvl.letters) covered.add(l);
  }
  assert.equal(covered.size, 26);
});

test('buildMatchTray, buildSpellTray, and buildOrderTray include all required letters', () => {
  const matchTray = buildMatchTray(0, 42);
  assert.equal(matchTray.length, MATCH_LEVELS[0].letters.length);
  for (const letter of MATCH_LEVELS[0].letters) {
    assert.ok(matchTray.some((t) => t.letter === letter));
  }

  const spellTray = buildSpellTray(0, 42);
  assert.equal(spellTray.length, SPELL_LEVELS[0].word.length + SPELL_LEVELS[0].extraLetters.length);
  for (const letter of SPELL_LEVELS[0].word.split('')) {
    assert.ok(spellTray.some((t) => t.letter === letter));
  }

  const orderTray = buildOrderTray(1, 42);
  const expectedCount = ORDER_LEVELS[1].missingIndices.length + ORDER_LEVELS[1].distractors.length;
  assert.equal(orderTray.length, expectedCount);
  for (const idx of ORDER_LEVELS[1].missingIndices) {
    const needed = ORDER_LEVELS[1].sequence[idx];
    assert.ok(orderTray.some((t) => t.letter === needed));
  }
});

test('isMatchCorrect matches letters case-insensitively', () => {
  assert.equal(isMatchCorrect('A', 'a'), true);
  assert.equal(isMatchCorrect('B', 'B'), true);
  assert.equal(isMatchCorrect('C', 'D'), false);
});

test('star ratings and scores reward accuracy and stay kid-friendly', () => {
  assert.equal(calculatePuzzleStars(0, 0), 3);
  assert.equal(calculatePuzzleStars(1, 0), 2);
  assert.equal(calculatePuzzleStars(1, 1), 2);
  assert.equal(calculatePuzzleStars(4, 2), 1);

  assert.equal(calculatePuzzleScore(4, 0, 0), 550);
  assert.ok(calculatePuzzleScore(4, 10, 5) >= 200);
});

test('findNextHintIndex and isPuzzleComplete detect progress accurately', () => {
  assert.equal(findNextHintIndex(['A', null, 'C']), 1);
  assert.equal(findNextHintIndex(['A', 'B', 'C']), -1);
  assert.equal(isPuzzleComplete(['A', null, 'C']), false);
  assert.equal(isPuzzleComplete(['A', 'B', 'C']), true);
  assert.equal(isPuzzleComplete([]), false);
});

test('save progression unlocks next level, aggregates stars, and handles malformed JSON', () => {
  const base = createDefaultSave();
  const updated = applyLevelCompletion(base, 'match', 0, 3, 550);
  assert.equal(updated.modes.match.highestUnlocked, 1);
  assert.equal(updated.modes.match.starsByLevel[0], 3);
  assert.equal(updated.modes.match.bestScoreByLevel[0], 550);
  assert.equal(updated.totalScore, 550);

  const replayedLower = applyLevelCompletion(updated, 'match', 0, 2, 400);
  assert.equal(replayedLower.modes.match.starsByLevel[0], 3);
  assert.equal(replayedLower.modes.match.bestScoreByLevel[0], 550);
  assert.equal(replayedLower.totalScore, 550);

  const { earned, total } = getTotalEarnedStars(updated);
  assert.equal(earned, 3);
  assert.equal(total, (MATCH_LEVELS.length + SPELL_LEVELS.length + ORDER_LEVELS.length) * 3);

  const safe = loadAbdSave({ getItem: () => '{bad-json' });
  assert.equal(safe.lastMode, 'match');
  assert.equal(safe.totalScore, 0);
});
