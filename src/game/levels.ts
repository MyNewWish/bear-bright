import { BASE_MASK, DIRECTIONS, evaluate, isRotatable, neighbor, referenceRotations, rotationForMask, rotateMask, turnsToMask } from './rules';
import type { Coordinate, Level, Tile, TileKind } from './rules';

export const REGIONS = [
  { name: '街角', subtitle: '灯火归来', key: 'street', size: 4, accent: '#efbd43' },
  { name: '校园', subtitle: '明亮课堂', key: 'campus', size: 5, accent: '#78afe3' },
  { name: '车站', subtitle: '归途微光', key: 'station', size: 6, accent: '#75b5cf' },
  { name: '广场', subtitle: '万家灯火', key: 'square', size: 7, accent: '#e69285' },
] as const;

type Layout = { name: string; routes: Coordinate[][]; obstacles?: Coordinate[] };

// Fixed authored routes: consecutive waypoints expand to orthogonal grid edges.
const layouts: Layout[] = [
  { name: '第一束光', routes: [[[0,1],[2,1],[2,0]]] },
  { name: '转角灯火', routes: [[[0,2],[3,2],[3,0]]] },
  { name: '小巷回声', routes: [[[0,3],[2,3],[2,1],[1,1],[1,0]]] },
  { name: '绕个弯吧', routes: [[[0,1],[1,1],[1,3],[3,3],[3,0]]] },
  { name: '街尾的灯', routes: [[[0,3],[3,3],[3,1],[1,1],[1,0]]] },
  { name: '曲折小路', routes: [[[0,2],[1,2],[1,3],[3,3],[3,1],[2,1],[2,0]]] },
  { name: '远处微光', routes: [[[0,1],[2,1],[2,3],[3,3],[3,0]]] },
  { name: '穿过后街', routes: [[[0,2],[1,2],[1,3],[2,3],[2,1],[3,1],[3,0]]] },
  { name: '灯下归人', routes: [[[0,3],[3,3],[3,2],[1,2],[1,1],[2,1],[2,0]]] },
  { name: '街角焕新', routes: [[[0,1],[1,1],[1,2],[2,2],[2,3],[3,3],[3,0]]] },
  { name: '教室两端', routes: [[[0,2],[4,2],[4,0]],[[2,2],[2,0]]] },
  { name: '走廊分岔', routes: [[[0,3],[3,3],[3,0]],[[1,3],[1,1]]] },
  { name: '操场灯光', routes: [[[0,4],[4,4],[4,1]],[[2,4],[2,1]]] },
  { name: '窗边书声', routes: [[[0,2],[1,2],[1,4],[4,4],[4,0]],[[3,4],[3,2]]] },
  { name: '拐角课堂', routes: [[[0,3],[2,3],[2,1],[4,1],[4,0]],[[2,3],[3,3],[3,2]]] },
  { name: '放学以后', routes: [[[0,4],[1,4],[1,1],[3,1],[3,0]],[[1,3],[4,3],[4,2]]] },
  { name: '三盏小灯', routes: [[[0,2],[4,2],[4,0]],[[1,2],[1,0]],[[3,2],[3,1]]] },
  { name: '校园夜读', routes: [[[0,4],[4,4],[4,0]],[[1,4],[1,1]],[[3,4],[3,2]]] },
  { name: '交汇时刻', routes: [[[0,3],[2,3],[2,0]],[[2,2],[4,2],[4,1]],[[2,3],[3,3],[3,1]]] },
  { name: '校园焕新', routes: [[[0,2],[4,2],[4,0]],[[2,2],[2,0]],[[2,2],[2,4],[3,4],[3,3]]] },
  { name: '下一站光', routes: [[[0,3],[5,3],[5,0]],[[2,3],[2,1]]], obstacles: [[1,1],[3,2],[4,4]] },
  { name: '月台绕行', routes: [[[0,4],[1,4],[1,2],[4,2],[4,0]],[[1,4],[5,4],[5,1]]], obstacles: [[2,1],[2,3],[3,5]] },
  { name: '信号归位', routes: [[[0,2],[2,2],[2,5],[5,5],[5,1]],[[2,3],[4,3],[4,2]]], obstacles: [[1,1],[3,1],[4,4]] },
  { name: '候车灯火', routes: [[[0,5],[5,5],[5,0]],[[2,5],[2,1]],[[4,5],[4,3]]], obstacles: [[1,2],[3,3]] },
  { name: '检修通道', routes: [[[0,3],[1,3],[1,5],[4,5],[4,1],[5,1],[5,0]],[[4,4],[2,4],[2,2]]], obstacles: [[2,1],[3,3]] },
  { name: '列车将至', routes: [[[0,4],[3,4],[3,1],[5,1],[5,0]],[[3,3],[1,3],[1,1]],[[3,4],[5,4],[5,2]]], obstacles: [[2,2],[4,5]] },
  { name: '环线相遇', routes: [[[0,2],[1,2],[1,5],[5,5],[5,0]],[[3,5],[3,2]],[[1,4],[4,4],[4,1]]], obstacles: [[2,1],[2,3]] },
  { name: '归途支线', routes: [[[0,5],[2,5],[2,1],[4,1],[4,0]],[[2,3],[5,3],[5,1]],[[2,4],[4,4],[4,2]]], obstacles: [[1,2],[3,0]] },
  { name: '四向交汇', routes: [[[0,3],[5,3],[5,0]],[[1,3],[1,1]],[[3,3],[3,5],[4,5],[4,4]],[[3,3],[3,1]]], obstacles: [[2,2],[4,1],[1,5]] },
  { name: '车站焕新', routes: [[[0,4],[5,4],[5,0]],[[1,4],[1,2],[3,2],[3,0]],[[3,4],[3,3]]], obstacles: [[2,1],[2,3],[4,5]] },
  { name: '广场晨光', routes: [[[0,4],[6,4],[6,0]],[[2,4],[2,1]],[[4,4],[4,2]]], obstacles: [[1,1],[3,3],[5,5]] },
  { name: '喷泉两侧', routes: [[[0,5],[1,5],[1,2],[5,2],[5,0]],[[1,4],[6,4],[6,1]],[[3,4],[3,3]]], obstacles: [[2,1],[2,3],[4,5]] },
  { name: '花园深处', routes: [[[0,3],[2,3],[2,6],[6,6],[6,0]],[[2,5],[4,5],[4,1]],[[4,3],[5,3],[5,2]]], obstacles: [[1,1],[3,2],[5,4]] },
  { name: '四盏路灯', routes: [[[0,6],[6,6],[6,0]],[[1,6],[1,1]],[[3,6],[3,2]],[[5,6],[5,4]]], obstacles: [[2,2],[4,3]] },
  { name: '花灯长街', routes: [[[0,4],[1,4],[1,6],[5,6],[5,1],[6,1],[6,0]],[[5,4],[3,4],[3,1]],[[3,4],[2,4],[2,2]]], obstacles: [[2,1],[4,3],[6,5]] },
  { name: '一城星光', routes: [[[0,5],[3,5],[3,1],[6,1],[6,0]],[[3,3],[1,3],[1,0]],[[3,5],[6,5],[6,2]],[[3,4],[5,4],[5,3]]], obstacles: [[2,2],[4,2],[5,6]] },
  { name: '光的回路', routes: [[[0,2],[1,2],[1,6],[6,6],[6,0]],[[3,6],[3,1]],[[1,4],[5,4],[5,2]],[[3,4],[4,4],[4,3]]], obstacles: [[2,1],[2,3],[4,5]] },
  { name: '纵横灯海', routes: [[[0,6],[2,6],[2,1],[5,1],[5,0]],[[2,3],[6,3],[6,1]],[[2,5],[5,5],[5,2]],[[5,4],[3,4],[3,2]]], obstacles: [[1,2],[4,0],[4,6]] },
  { name: '最后的暗角', routes: [[[0,4],[6,4],[6,0]],[[1,4],[1,1]],[[3,4],[3,6],[5,6],[5,5]],[[3,4],[3,1]],[[3,2],[5,2],[5,1]]], obstacles: [[2,2],[4,3],[1,6]] },
  { name: '万家灯火', routes: [[[0,5],[6,5],[6,0]],[[1,5],[1,2],[4,2],[4,0]],[[3,5],[3,3]],[[4,2],[5,2],[5,1]],[[4,2],[4,4],[5,4],[5,3]]], obstacles: [[2,1],[2,4],[4,6]] },
];

function hash(value: number): number {
  let h = Math.imul(value ^ 0x9e3779b9, 0x85ebca6b);
  h = Math.imul(h ^ (h >>> 16), 0xc2b2ae35);
  return (h ^ (h >>> 16)) >>> 0;
}

function createLevel(layout: Layout, ordinal: number): Level {
  const region = Math.floor(ordinal / 10);
  const size = REGIONS[region].size;
  const interfaces = new Array<number>(size * size).fill(0);
  const indexOf = ([x, y]: Coordinate) => {
    if (x < 0 || y < 0 || x >= size || y >= size) throw new Error(`Out-of-bounds level ${ordinal + 1}`);
    return y * size + x;
  };
  for (const route of layout.routes) {
    for (let step = 1; step < route.length; step++) {
      let [x, y] = route[step - 1];
      const [endX, endY] = route[step];
      if (x !== endX && y !== endY) throw new Error('Diagonal authored route');
      const dx = Math.sign(endX - x);
      const dy = Math.sign(endY - y);
      const direction = DIRECTIONS.find((d) => d.dx === dx && d.dy === dy)!;
      while (x !== endX || y !== endY) {
        const current = indexOf([x, y]);
        x += dx;
        y += dy;
        const next = indexOf([x, y]);
        interfaces[current] |= direction.bit;
        interfaces[next] |= direction.opposite;
      }
    }
  }
  return finishLevel(ordinal, layout.name, region, size, interfaces, indexOf(layout.routes[0][0]), new Set((layout.obstacles ?? []).map(indexOf)));
}

// Turns a route network into tiles: fillers, scramble and the 3-star move target.
function finishLevel(ordinal: number, name: string, region: number, size: number, interfaces: number[], source: number, obstacleSet: Set<number>): Level {
  for (const index of obstacleSet) if (interfaces[index]) throw new Error(`Obstacle overlaps a route in level ${ordinal + 1}: ${index}`);
  const goals: number[] = [];
  const tiles: Tile[] = interfaces.map((mask, index) => {
    const degree = [1,2,4,8].filter((bit) => mask & bit).length;
    let kind: TileKind;
    if (index === source) {
      if (degree !== 1) throw new Error(`Source has multiple ports in level ${ordinal + 1}`);
      kind = 'power';
    } else if (degree === 1) {
      kind = 'bulb';
      goals.push(index);
    } else if (degree === 2) kind = mask === 5 || mask === 10 ? 'straight' : 'elbow';
    else if (degree === 3) kind = 'tee';
    else if (degree === 4) kind = 'cross';
    else if (obstacleSet.has(index)) kind = 'obstacle';
    else {
      const choice = hash((ordinal + 1) * 73 + index) % 10;
      kind = ordinal < 3 ? 'empty' : choice < 5 ? 'empty' : choice < 7 ? 'straight' : 'elbow';
    }
    const required = mask !== 0;
    const solution = required ? rotationForMask(kind, mask) : hash(index * 47 + ordinal) % 4;
    let initial = solution;
    if (isRotatable(kind)) {
      if (required) {
        const offset = ordinal < 3 ? 1 : hash(ordinal * 83 + index * 41) % 4;
        initial = (solution - offset + 4) % 4;
      } else initial = hash(index * 31 + ordinal * 11) % 4;
    }
    return { kind, required, initial, solution };
  });
  const level: Level = { id: ordinal + 1, name, region, size, tiles, source, goals, reference: 0 };
  if (!evaluate(level, referenceRotations(level)).solved) throw new Error(`Invalid solution in level ${level.id}`);
  if (evaluate(level, tiles.map((tile) => tile.initial)).solved) {
    const direction = DIRECTIONS.findIndex((d) => interfaces[source] & d.bit);
    const first = source + DIRECTIONS[direction].dy * size + DIRECTIONS[direction].dx;
    const tile = tiles[first];
    if (!isRotatable(tile.kind)) throw new Error('Cannot scramble source neighbor');
    tile.initial = [0,1,2,3].find((rotation) => !(rotateMask(BASE_MASK[tile.kind], rotation) & DIRECTIONS[direction].opposite))!;
  }
  level.reference = tiles.reduce((sum, tile) => sum + (tile.required && isRotatable(tile.kind)
    ? turnsToMask(tile.kind, tile.initial, rotateMask(BASE_MASK[tile.kind], tile.solution)) : 0), 0);
  return level;
}

/** The 40 handmade levels; they open Adventure map 1 (global levels 0-39). */
export const LEVELS = layouts.map(createLevel);

// Global level index = mode * 1000 + map * 50 + slot.
export const MODES = ['mixed', 'easy', 'medium', 'hard', 'hardest'] as const;
export type Mode = typeof MODES[number];
export const MAPS = 20;
export const MAP_LEVELS = 50;
export const MODE_LEVELS = MAPS * MAP_LEVELS;
export const LEVEL_COUNT = MODES.length * MODE_LEVELS;
export const modeOf = (index: number): number => Math.floor(index / MODE_LEVELS);
export const mapOf = (index: number): number => Math.floor(index % MODE_LEVELS / MAP_LEVELS);

type Range = readonly [number, number];
// Per difficulty: board size, bulbs, total route cells and obstacles, each ramping from map 1 to map 20.
export const TIERS: readonly { size: number; bulbs: Range; cells: Range; obstacles: Range; cross: boolean }[] = [
  { size: 4, bulbs: [1, 1], cells: [5, 9], obstacles: [0, 0], cross: false },
  { size: 5, bulbs: [2, 2], cells: [8, 14], obstacles: [0, 1], cross: false },
  { size: 6, bulbs: [3, 3], cells: [12, 20], obstacles: [2, 3], cross: false },
  { size: 7, bulbs: [3, 4], cells: [16, 28], obstacles: [2, 4], cross: true },
];
// Adventure mix (easy, medium, hard, hardest) at maps 1, 5, 10, 15 and 20; maps between blend.
const MIX = [[0, [60, 30, 10, 0]], [4, [40, 35, 20, 5]], [9, [20, 35, 30, 15]], [14, [5, 25, 40, 30]], [19, [0, 15, 35, 50]]] as const;

function random(seed: number): () => number {
  let state = hash(seed);
  return () => (state = hash(state + 0x6d2b79f5)) / 2 ** 32;
}
const lerp = ([a, b]: Range, t: number) => Math.round(a + (b - a) * t);

/** Difficulty of each Adventure slot in a map: shares from MIX, easiest first, lightly shuffled. */
export function mixTiers(map: number): number[] {
  const upper = MIX.findIndex(([at]) => at >= map);
  const [a, low] = MIX[Math.max(0, upper - 1)];
  const [b, high] = MIX[upper];
  const t = b === a ? 0 : (map - a) / (b - a);
  const shares = low.map((value, tier) => (value + (high[tier] - value) * t) / 100 * MAP_LEVELS);
  const counts = shares.map(Math.floor);
  const order = shares.map((share, tier) => [share - counts[tier], tier]).sort((x, y) => y[0] - x[0]);
  for (let i = 0; counts.reduce((sum, n) => sum + n, 0) < MAP_LEVELS; i++) counts[order[i][1]]++;
  const tiers = counts.flatMap((count, tier) => new Array<number>(count).fill(tier));
  const next = random(map * 977 + 31);
  for (let i = 0; i + 1 < tiers.length; i++) if (next() < 0.3) [tiers[i], tiers[i + 1]] = [tiers[i + 1], tiers[i]];
  return tiers;
}

export function tierOf(index: number): number {
  if (index < LEVELS.length) return Math.floor(index / 10); // handmade: 10 levels per board size
  const mode = modeOf(index);
  return mode > 0 ? mode - 1 : mixTiers(mapOf(index))[index % MAP_LEVELS];
}

function generateLevel(index: number): Level {
  const tier = TIERS[tierOf(index)];
  const t = index % MODE_LEVELS / (MODE_LEVELS - 1);
  const { size } = tier;
  const next = random(index * 7919 + 12345);
  const pick = <T,>(items: readonly T[]) => items[Math.floor(next() * items.length)];
  const bulbs = lerp(tier.bulbs, next() * 0.5 + t * 0.5);
  const branch = Math.max(2, Math.round(lerp(tier.cells, t) / bulbs));
  for (;;) {
    const interfaces = new Array<number>(size * size).fill(0);
    const source = Math.floor(next() * size) * size;
    const ends = new Set<number>();
    const degree = (cell: number) => [1, 2, 4, 8].filter((bit) => interfaces[cell] & bit).length;
    const walk = (from: number, length: number): boolean => {
      let cell = from;
      const path = [from];
      for (let step = 0; step < length; step++) {
        const options = DIRECTIONS.map((d, direction) => [d, neighbor(cell, direction, size)] as const)
          .filter(([, to]) => to !== null && !interfaces[to] && !path.includes(to));
        if (!options.length) break;
        const [d, to] = pick(options);
        interfaces[cell] |= d.bit;
        interfaces[to!] |= d.opposite;
        path.push(cell = to!);
      }
      if (path.length < 3) return false;
      ends.add(cell);
      return true;
    };
    let ok = walk(source, branch + Math.floor(next() * 3));
    for (let b = 1; ok && b < bulbs; b++) {
      const starts = interfaces.map((mask, cell) => cell).filter((cell) => interfaces[cell] && cell !== source && !ends.has(cell) && degree(cell) < (tier.cross ? 4 : 3));
      ok = starts.length > 0 && walk(pick(starts), branch - 1 + Math.floor(next() * 3));
    }
    if (!ok || ends.size !== bulbs) continue; // dead end: draw again from the same seeded stream
    const free = interfaces.map((mask, cell) => cell).filter((cell) => !interfaces[cell]);
    const obstacles = new Set<number>();
    for (let n = lerp(tier.obstacles, t); n > 0 && free.length; n--) obstacles.add(free.splice(Math.floor(next() * free.length), 1)[0]);
    return finishLevel(index, '', Math.floor(mapOf(index) / 5), size, interfaces, source, obstacles);
  }
}

const cache = new Map<number, Level>();
/** Level by global index; Adventure 0-39 are the handmade levels, the rest are generated from fixed seeds. */
export function getLevel(index: number): Level {
  if (index < LEVELS.length) return LEVELS[index];
  let level = cache.get(index);
  if (!level) cache.set(index, level = generateLevel(index));
  return level;
}
