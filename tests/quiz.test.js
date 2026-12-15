import test from 'node:test';
import assert from 'node:assert/strict';
import { QUESTIONS } from '../src/data/questions.js';
import {
  calculateAccuracy,
  filterQuestionsByCategory,
  getResultBadge,
} from '../src/utils/quiz.js';

test('filterQuestionsByCategory returns all questions for All', () => {
  assert.equal(filterQuestionsByCategory(QUESTIONS, 'All').length, QUESTIONS.length);
});

test('filterQuestionsByCategory filters by specific category', () => {
  const cicd = filterQuestionsByCategory(QUESTIONS, 'Git & CI/CD');
  assert.ok(cicd.length > 0);
  assert.ok(cicd.every((q) => q.category === 'Git & CI/CD'));
});

test('calculateAccuracy handles valid and zero totals', () => {
  assert.equal(calculateAccuracy(0, 0), 0);
  assert.equal(calculateAccuracy(3, 4), 75);
  assert.equal(calculateAccuracy(8, 8), 100);
});

test('getResultBadge maps accuracy ranges', () => {
  assert.equal(getResultBadge(95), 'Staff Engineer');
  assert.equal(getResultBadge(80), 'Senior Dev');
  assert.equal(getResultBadge(50), 'Solid Builder');
  assert.equal(getResultBadge(25), 'Keep Shipping');
});
