import type { Level } from './game/rules';

export type Language = 'en' | 'zh';
export const LANGUAGES = ['en', 'zh'] as const;

const en = {
  gameTitle: 'Bear Bright', settings: 'Settings', gameSettings: 'Game settings',
  stars: 'Total stars', workshop: 'Bulb Workshop', mute: 'Mute', unmute: 'Enable sound',
  level: 'Level', target: '3-Star', targetGoal: '3-Star Goal', moves: 'Moves', lit: 'Lit',
  undo: 'Undo', restart: 'Restart', hint: 'Hint', computing: 'Thinking', levels: 'Levels',
  levelActions: 'Level actions', loading: 'Loading', loadError: 'Artwork failed to load', retry: 'Retry',
  storageError: 'Progress cannot be saved in this browser', hintError: 'Hint unavailable. Try again.',
  backBoard: 'Back to board', close: 'Close', repairComplete: 'Repair Complete', townComplete: 'Town Restored!',
  levelNumber: 'Level {level}', thisMoves: 'Moves', best: 'Best', starUnit: 'stars',
  hintUsed: 'Hint used', tryAgain: 'Try Again', next: 'Next Level', backLevels: 'Back to Levels',
  sound: 'Game Sound', motion: 'Reduce Motion', on: 'On', off: 'Off', backGame: 'Back to Game',
  language: 'Language', initialSkin: 'Default', starPrice: '{count} stars',
  skinLocked: 'Requires {count} stars', selected: 'Selected', locked: 'Locked',
  levelLabel: 'Level {level}: {name}, {status}', continue: 'Continue', credit: 'Made with {ohmygame} · Based on {original} (Apache‑2.0), thanks!', map: 'Map {map}', mapLocked: 'Clear {count}/50 in Map {map} to open', cleared: '{count} cleared', boardLabel: 'Circuit board, {size} by {size}, {count} lights on',
  share: 'Share', shareText: 'Light up the town in Bear Bright, a free circuit puzzle game with 5,000 levels!', linkCopied: 'Link copied',
  sourceCode: 'Source code on GitHub', pageTitle: 'Bear Bright – Free Circuit Puzzle Game | 5,000 Levels',
};
export type TextKey = keyof typeof en;
const zh: Record<TextKey, string> = {
  gameTitle: '小熊点灯', settings: '设置', gameSettings: '游戏设置',
  stars: '累计星星', workshop: '灯泡工坊', mute: '静音', unmute: '开启声音',
  level: '关卡', target: '三星目标', targetGoal: '三星目标', moves: '步数', lit: '已点亮',
  undo: '撤销', restart: '重开', hint: '提示', computing: '计算中', levels: '选关',
  levelActions: '关卡操作', loading: '正在载入', loadError: '素材载入失败', retry: '重试',
  storageError: '当前浏览器无法保存进度', hintError: '提示暂不可用，请重试',
  backBoard: '返回棋盘', close: '关闭', repairComplete: '修复完成', townComplete: '小镇全亮了',
  levelNumber: '第 {level} 关', thisMoves: '本次步数', best: '历史最佳', starUnit: '星',
  hintUsed: '提示已使用', tryAgain: '再试一次', next: '下一关', backLevels: '返回选关',
  sound: '游戏声音', motion: '减少动画', on: '开启', off: '关闭', backGame: '返回游戏',
  language: '语言', initialSkin: '初始外观', starPrice: '{count} 星',
  skinLocked: '需要 {count} 星', selected: '已选用', locked: '未解锁',
  levelLabel: '第{level}关 {name}，{status}', continue: '继续', credit: '由 {ohmygame} 制作 · 基于 {original}（Apache‑2.0），致谢！', map: '地图 {map}', mapLocked: '地图 {map} 通关 {count}/50 后开启', cleared: '已通关 {count}', boardLabel: '电路棋盘，{size}行{size}列，{count}盏已点亮',
  share: '分享', shareText: '来《小熊点灯》点亮小镇吧！免费电路解谜游戏，5000 个关卡！', linkCopied: '链接已复制',
  sourceCode: 'GitHub 源代码', pageTitle: '小熊点灯 – 免费电路解谜游戏 | 5000 关',
};
export const TEXT: Record<Language, Record<TextKey, string>> = { en, zh };
export function text(language: Language, key: TextKey, values: Record<string, string | number> = {}): string {
  return TEXT[language][key].replace(/\{(\w+)\}/g, (match, name: string) => values[name] === undefined ? match : String(values[name]));
}
export function isLanguage(value: unknown): value is Language {
  return value === 'en' || value === 'zh';
}
export const REGION_NAMES: Record<Language, readonly string[]> = {
  en: ['Street', 'Campus', 'Station', 'Square'], zh: ['街角', '校园', '车站', '广场'],
};
export const ENGLISH_LEVEL_NAMES = [
  'First Light', 'Corner Lights', 'Alley Echoes', 'Around the Bend', 'Street-end Light',
  'Winding Path', 'Distant Glow', 'Backstreet Route', 'Home by Lamplight', 'Street Restored',
  'Classroom Ends', 'Hallway Fork', 'Playground Lights', 'Window Reading', 'Corner Classroom',
  'After School', 'Three Little Lamps', 'Campus Night', 'Crossing Paths', 'Campus Restored',
  'Next Stop: Light', 'Platform Detour', 'Signals Aligned', 'Waiting Lights', 'Service Passage',
  'Train Approaching', 'Loop Line', 'Homebound Branch', 'Four-way Crossing', 'Station Restored',
  'Morning Square', 'Fountain Sides', 'Garden Depths', 'Four Streetlights', 'Lantern Street',
  'City of Stars', 'Light Loop', 'Sea of Lights', 'Last Dark Corner', 'Every Home Alight',
] as const;
export const MODE_NAMES: Record<Language, readonly string[]> = {
  en: ['Adventure', 'Easy', 'Medium', 'Hard', 'Hardest'], zh: ['冒险', '简单', '中等', '困难', '极难'],
};
/** One name per map; every mode shares the same 20 places. */
export const MAP_NAMES: Record<Language, readonly string[]> = {
  en: ['Lamplight Street', 'Campus Lane', 'Old Station', 'Town Square', 'Candy Land', 'Pixel Castle', 'Mushroom Forest', 'Pirate Cove', 'Desert Oasis', 'Ice Kingdom', 'Coral Reef', 'Dino Valley', 'Neon City', 'Haunted Manor', 'Sky Islands', 'Bamboo Temple', 'Steam Works', 'Volcano Forge', 'Space Station', 'Rainbow Kingdom'],
  zh: ['暖灯街角', '校园小路', '老车站', '小镇广场', '糖果乐园', '像素城堡', '蘑菇森林', '海盗湾', '沙漠绿洲', '冰雪王国', '珊瑚海底', '恐龙山谷', '霓虹都市', '幽灵庄园', '天空浮岛', '竹林古寺', '蒸汽工坊', '火山熔炉', '太空站', '彩虹王国'],
};
export const TIER_NAMES: Record<Language, readonly string[]> = {
  en: MODE_NAMES.en.slice(1), zh: MODE_NAMES.zh.slice(1),
};
/** Handmade levels keep their names; generated ones are named by mode, map and slot, e.g. "Hard 3-12". */
export function levelName(language: Language, level: Pick<Level, 'id' | 'name'>): string {
  if (level.name) return language === 'en' ? ENGLISH_LEVEL_NAMES[level.id - 1] ?? level.name : level.name;
  const index = level.id - 1;
  return `${MODE_NAMES[language][Math.floor(index / 1000)]} ${Math.floor(index % 1000 / 50) + 1}-${index % 50 + 1}`;
}
export const SKIN_NAMES: Record<Language, Record<string, string>> = {
  en: { sunlight: 'Sunshine', mint: 'Mint', ocean: 'Ocean', rose: 'Rose' },
  zh: { sunlight: '暖阳', mint: '薄荷', ocean: '海蓝', rose: '玫瑰' },
};
