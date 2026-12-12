import test from 'node:test';
import assert from 'node:assert/strict';
import { seasonFor } from '../src/season';

test('seasonFor picks festival and season windows by date', () => {
  const cases: Array<[string, string]> = [
    ['2026-12-01', 'christmas'], ['2026-12-25', 'christmas'], ['2027-01-06', 'christmas'],
    ['2027-01-07', 'winter'], ['2028-02-29', 'winter'], ['2027-03-01', 'spring'],
    ['2027-07-04', 'summer'], ['2027-09-22', 'autumn'], ['2027-10-31', 'halloween'], ['2027-11-30', 'autumn'],
  ];
  for (const [day, season] of cases) assert.equal(seasonFor(new Date(`${day}T12:00:00`)), season, day);
});
