// Date-driven seasonal dressing for the scene backdrop. Pure date rules plus a
// lightweight particle canvas and a few CSS/SVG decorations; gameplay is untouched.

export type Season = 'christmas' | 'winter' | 'spring' | 'summer' | 'autumn' | 'halloween';
export const SEASONS: readonly Season[] = ['christmas', 'winter', 'spring', 'summer', 'autumn', 'halloween'];

/** Month is 1-12. Windows are inclusive and checked in order, festivals first. */
export function seasonFor(date: Date): Season {
  const md = (date.getMonth() + 1) * 100 + date.getDate();
  if (md >= 1201 || md <= 106) return 'christmas';
  if (md >= 1020 && md <= 1031) return 'halloween';
  if (md <= 229) return 'winter';
  if (md <= 531) return 'spring';
  if (md <= 921) return 'summer';
  return 'autumn';
}

type Particle = { x: number; y: number; r: number; vx: number; vy: number; phase: number; spin: number; hue: number };


export function mountSeason(shell: HTMLElement, topbar: HTMLElement, season: Season): void {
  shell.dataset.season = season;
  const layer = document.createElement('div');
  layer.className = 'season-layer';
  layer.setAttribute('aria-hidden', 'true');
  const canvas = document.createElement('canvas');
  layer.append(canvas);
  if (season === 'christmas') {
        const garland = document.createElement('div');
    garland.className = 'season-garland';
    garland.setAttribute('aria-hidden', 'true');
    garland.innerHTML = Array.from({ length: 40 }, (_, i) => `<i style="--i:${i}"></i>`).join('');
    topbar.append(garland);
  }
  if (season === 'halloween') layer.insertAdjacentHTML('beforeend', '<div class="season-moon"></div>');
  shell.prepend(layer);

  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const density = { christmas: 1, winter: 0.6, spring: 0.35, summer: 0.25, autumn: 0.3, halloween: 0.2 }[season];
  let w = 0, h = 0, dpr = 1;
  let parts: Particle[] = [];
  const spawn = (anywhere: boolean): Particle => {
    const p: Particle = { x: Math.random() * w, y: anywhere ? Math.random() * h : -12, r: 1, vx: 0, vy: 0, phase: Math.random() * 6.28, spin: Math.random() * 2 - 1, hue: Math.random() };
    if (season === 'christmas' || season === 'winter') { p.r = 1 + Math.random() * 2.6; p.vy = 18 + p.r * 14; p.vx = -6 + Math.random() * 12; }
    else if (season === 'spring') { p.r = 4 + Math.random() * 3; p.vy = 22 + Math.random() * 18; p.vx = 14 + Math.random() * 16; }
    else if (season === 'autumn') { p.r = 5 + Math.random() * 4; p.vy = 26 + Math.random() * 20; p.vx = 10 + Math.random() * 20; }
    else if (season === 'halloween') { p.r = 7 + Math.random() * 5; p.y = Math.random() * h * 0.5; p.x = anywhere ? Math.random() * w : -20; p.vx = 30 + Math.random() * 30; p.vy = 0; }
    else { p.r = 1.6 + Math.random() * 1.6; p.y = h * (0.35 + Math.random() * 0.6); p.vx = 0; p.vy = 0; }
    return p;
  };
  const resize = () => {
    dpr = Math.min(2, devicePixelRatio || 1);
    w = layer.clientWidth; h = layer.clientHeight;
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
    const count = Math.round(Math.min(160, (w * h) / 9000) * density * (reduced ? 0.4 : 1));
    parts = Array.from({ length: count }, () => spawn(true));
  };
  const draw = (p: Particle, t: number) => {
    ctx.save();
    ctx.translate(p.x, p.y);
    if (season === 'christmas' || season === 'winter') {
      ctx.fillStyle = 'rgba(255,255,255,0.88)';
      ctx.beginPath(); ctx.arc(0, 0, p.r, 0, 6.283); ctx.fill();
    } else if (season === 'spring') {
      ctx.rotate(t * p.spin + p.phase);
      ctx.fillStyle = p.hue > 0.5 ? 'rgba(255,190,214,0.9)' : 'rgba(255,224,236,0.9)';
      ctx.beginPath(); ctx.ellipse(0, 0, p.r, p.r * 0.55, 0, 0, 6.283); ctx.fill();
    } else if (season === 'autumn') {
      ctx.rotate(t * p.spin * 1.5 + p.phase);
      ctx.fillStyle = ['#e0702c', '#d9a031', '#b94a2a'][Math.floor(p.hue * 3)];
      ctx.beginPath(); ctx.moveTo(0, -p.r); ctx.quadraticCurveTo(p.r, 0, 0, p.r); ctx.quadraticCurveTo(-p.r, 0, 0, -p.r); ctx.fill();
    } else if (season === 'halloween') {
      const flap = Math.sin(t * 12 + p.phase) * p.r * 0.6;
      ctx.fillStyle = 'rgba(30,20,40,0.85)';
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-p.r * 1.4, -flap); ctx.lineTo(-p.r * 0.6, 2); ctx.lineTo(0, 3);
      ctx.lineTo(p.r * 0.6, 2); ctx.lineTo(p.r * 1.4, -flap); ctx.closePath(); ctx.fill();
    } else {
      const glow = 0.35 + 0.65 * Math.max(0, Math.sin(t * 1.6 + p.phase));
      ctx.fillStyle = `rgba(255,238,140,${glow})`; ctx.shadowColor = '#ffe27a'; ctx.shadowBlur = 8;
      ctx.beginPath(); ctx.arc(0, 0, p.r, 0, 6.283); ctx.fill();
    }
    ctx.restore();
  };
  let last = performance.now();
  const frame = (now: number) => {
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    const t = now / 1000;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    for (let i = 0; i < parts.length; i++) {
      const p = parts[i];
      if (season === 'summer') { p.x += Math.sin(t * 0.7 + p.phase) * 10 * dt; p.y += Math.cos(t * 0.5 + p.phase) * 8 * dt; }
      else { p.x += (p.vx + Math.sin(t + p.phase) * 10) * dt; p.y += p.vy * dt; }
      if (p.y > h + 12 || p.x > w + 24 || p.x < -24) parts[i] = spawn(false);
      draw(parts[i], t);
    }
    if (!reduced) requestAnimationFrame(frame);
  };
  new ResizeObserver(() => { resize(); if (reduced) frame(performance.now()); }).observe(layer);
  resize();
  requestAnimationFrame(frame);
}
