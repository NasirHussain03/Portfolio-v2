import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateScrollProgress,
  formatScrollPercentage,
} from './scrollProgress';

test('calculateScrollProgress returns 0 at top, 0.5 at midpoint, and 1 at bottom', () => {
  assert.equal(calculateScrollProgress(0, 3000, 1000), 0);
  assert.equal(calculateScrollProgress(1000, 3000, 1000), 0.5);
  assert.equal(calculateScrollProgress(2000, 3000, 1000), 1);
});

test('calculateScrollProgress clamps overscroll and handles non-scrollable pages', () => {
  assert.equal(calculateScrollProgress(-120, 3000, 1000), 0);
  assert.equal(calculateScrollProgress(2500, 3000, 1000), 1);
  assert.equal(calculateScrollProgress(0, 800, 900), 0);
  assert.equal(calculateScrollProgress(0, 900, 900), 0);
  assert.equal(calculateScrollProgress(Number.NaN, 3000, 1000), 0);
});

test('formatScrollPercentage rounds and clamps progress to integer 0..100', () => {
  assert.equal(formatScrollPercentage(0), 0);
  assert.equal(formatScrollPercentage(0.496), 50);
  assert.equal(formatScrollPercentage(1), 100);
  assert.equal(formatScrollPercentage(-0.2), 0);
  assert.equal(formatScrollPercentage(1.5), 100);
  assert.equal(formatScrollPercentage(Number.NaN), 0);
});
