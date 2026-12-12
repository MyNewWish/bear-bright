import test from 'node:test';
import assert from 'node:assert/strict';
import { getLevel, LEVELS, LEVEL_COUNT, MAPS, mixTiers, tierOf, TIERS } from '../src/game/levels';
import { evaluate, referenceRotations } from '../src/game/rules';
import { isUnlocked } from '../src/game/save';

test('all 5000 levels are solvable, scrambled, distinct and sized by difficulty', () => {
  const seen = new Set<string>();
  for (let index = 0; index < LEVEL_COUNT; index++) {
    const level = getLevel(index);
    assert.equal(level.id, index + 1);
    assert(evaluate(level, referenceRotations(level)).solved, `level ${index} unsolvable`);
    assert(!evaluate(level, level.tiles.map((tile) => tile.initial)).solved, `level ${index} starts solved`);
    assert(level.reference > 0);
    assert.equal(level.size, TIERS[tierOf(index)].size, `level ${index}`);
    const key = level.tiles.map((tile) => `${tile.kind}${tile.initial}`).join();
    assert(!seen.has(key), `level ${index} duplicates another`);
    seen.add(key);
  }
  assert.equal(getLevel(0), LEVELS[0]);
});

test('adventure gets harder map by map, and each map holds 50 levels', () => {
  const average = (map: number) => mixTiers(map).reduce((sum, tier) => sum + tier, 0) / 50;
  for (let map = 0; map < MAPS; map++) {
    assert.equal(mixTiers(map).length, 50);
    if (map) assert(average(map) >= average(map - 1), `map ${map + 1} easier than map ${map}`);
  }
  assert(!mixTiers(0).includes(3) && mixTiers(19).filter((tier) => tier === 3).length === 25);
});

test('a map opens at 45 of 50 cleared in the previous map of the same mode', () => {
  const stars = new Array(LEVEL_COUNT).fill(0);
  assert(isUnlocked(stars, 0) && isUnlocked(stars, 1049) && isUnlocked(stars, 1000));
  assert(!isUnlocked(stars, 50));
  stars.fill(1, 0, 44);
  assert(!isUnlocked(stars, 50));
  stars[44] = 3;
  assert(isUnlocked(stars, 50) && isUnlocked(stars, 99) && !isUnlocked(stars, 100));
});
