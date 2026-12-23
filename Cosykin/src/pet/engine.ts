import type { Kind } from '../theme';

// How the friends move. Every moving value is a spring, so breaths, blinks, hops and mood changes all blend.
// The numbers are the ones from the design. These run on the animation thread ("worklets").
export type Mood = 'rest' | 'happy' | 'sleepy' | 'listen' | 'talk' | 'comfort' | 'remember';
type Spring = { x: number; v: number };
type Pose = { y: number; sy: number; tilt: number; ht: number; hy: number; zoom: number; fx: number; fy: number; eye: number; arc: number; smile: number; open: number; mw: number; brow: number; ba: number; lx: number; ly: number; rx: number; ry: number; seat: number; fl: number; fr: number; prop: '' | 'mug' | 'book'; px: number; py: number; pr: number };
export type Rig = { mood: Mood; sit: boolean; t: number; s: Record<string, Spring>; blink: number; b: number; tapAt: number; vy: number; y: number; sv: number; pokes: number; o: Pose; gx: number; gz: number; dx: number; dz: number; felt: boolean };
// [x, y, turn, stretch across, stretch up, opacity]
export type Placed = [number, number, number, number, number, number];
export type Frame = { seat: number; T: Record<string, Placed>; arm: Record<string, string>; lidL: string; rimL: string; eyeOpen: number; eyeWide: number; shut: string; mouth: string; tongue: string };

type Fixed = Record<string, { x: number; y: number; r: number }>;
export const JOINTS: Record<Kind, Fixed> = {
  capling: { eyeL: { x: -33, y: 20, r: 0 }, eyeR: { x: 33, y: 20, r: 0 }, brow: { x: 34, y: -9, r: 0 }, cap: { x: 0, y: 0, r: 0 } },
  dozzo: { eyeL: { x: -34, y: 12, r: 0 }, eyeR: { x: 34, y: 12, r: 0 }, brow: { x: 35, y: -17, r: 0 }, acc1: { x: 40, y: -104, r: -62 }, acc2: { x: 0, y: 38, r: 16 }, acc3: { x: 0, y: 40, r: 14 } },
  woolby: { eyeL: { x: -29, y: 14, r: 0 }, eyeR: { x: 29, y: 14, r: 0 }, brow: { x: 30, y: -15, r: 0 }, acc1: { x: -6, y: -84, r: 0 }, acc2: { x: 20, y: -78, r: -8 } },
};

const ramp = (a: number, b: number, v: number) => { 'worklet'; const u = Math.min(1, Math.max(0, (v - a) / (b - a))); return u * u * (3 - 2 * u); };
const hump = (a: number, b: number, c: number, d: number, v: number) => { 'worklet'; return ramp(a, b, v) * (1 - ramp(c, d, v)); };
const mix = (a: number, b: number, u: number) => { 'worklet'; return a + (b - a) * u; };
const hands = (o: Pose, lx: number, ly: number, rx: number, ry: number, u = 1) => { 'worklet'; o.lx = mix(o.lx, lx, u); o.ly = mix(o.ly, ly, u); o.rx = mix(o.rx, rx, u); o.ry = mix(o.ry, ry, u); };
const hop = (o: Pose, c: number, at: number, dur: number, h: number) => { 'worklet'; const u = (c - at) / dur; o.sy -= 0.2 * hump(at - 0.24, at - 0.08, at - 0.03, at + 0.02, c); if (u > 0 && u < 1) { o.y = 4 * h * u * (1 - u); o.sy += 0.1 * (1 - u); } };

function pose(p: Rig): Pose {
  'worklet';
  const sin = Math.sin, PI = Math.PI, t = p.t;
  const o: Pose = { y: 0, sy: 1 + 0.022 * sin(t * PI / 2), tilt: 0, ht: 0, hy: 0, zoom: 1, fx: 0, fy: 0, eye: 1, arc: 1, smile: 7, open: 0, mw: 1, brow: 0, ba: 0, lx: -66, ly: -18, rx: 66, ry: -18, seat: 0, fl: 0, fr: 0, prop: '', px: 0, py: 0, pr: 0 };
  const m = p.mood, touched = t - p.tapAt < 2.4;
  let c = 0;
  if (m === 'rest') {
    c = t % 9; const sip = hump(5, 5.7, 6.9, 7.6, c), lift = 44 * sip;
    o.seat = 1; o.prop = 'mug'; o.py = -42 - lift; hands(o, -23, -40 - lift, 23, -40 - lift); o.pr = -14 * sip;
    o.fx = 9 * hump(1.5, 1.8, 3, 3.3, c) - 9 * hump(3.4, 3.7, 4.5, 4.8, c); o.ht = o.fx * 0.35; o.hy = 5 * sip; o.eye = sip > 0.6 ? 0 : 1; o.arc = sip > 0.6 ? -1 : 1; o.brow = -3 * sip;
    if (touched) { // a tap: a small start, then a wave and a laugh
      c = t - p.tapAt; const wow = hump(0, 0.1, 0.55, 0.75, c), joy = hump(0.6, 0.8, 1.9, 2.3, c);
      o.eye = wow > 0.2 ? 1.14 : joy > 0.3 ? 0 : 1; o.arc = 1; o.open = 15 * wow + 16 * joy; o.mw = 1 - 0.4 * wow + 0.15 * joy; o.smile = 7 - 7 * wow + 3 * joy; o.brow = 8 * wow + 3 * joy; o.py = -42; o.pr = 0; o.hy = -8 * wow; o.ht = 7 * sin(c * 13) * joy;
      hands(o, -23, -40, 23, -40); hands(o, -23, -40, 92 + 10 * sin(c * 15) * joy, -138, Math.max(wow, joy));
      o.fl = 14 * wow + 9 * Math.max(0, sin(c * 15)) * joy; o.fr = 14 * wow + 9 * Math.max(0, -sin(c * 15)) * joy; o.sy += 0.05 * wow;
    }
  }
  if (m === 'happy') { c = t % 2.6; hop(o, c, 0.35, 0.5, 50); hop(o, c, 1.05, 0.42, 30); const up = hump(0.2, 0.42, 1.6, 2, c); hands(o, -94, -140, 94, -140, up); hands(o, -70, -34, 70, -34, (1 - up) * 0.6); o.eye = 0; o.smile = 10; o.open = 20; o.mw = 1.15; o.brow = 5; o.fy = -5; o.tilt = 3 * sin(t * PI * 2 / 1.3); }
  if (m === 'sleepy') { c = t % 7; const br = sin(t * PI * 2 / 3.5), wake = hump(5.5, 5.8, 6.1, 6.7, c); o.seat = 1; o.sy = 0.97 + 0.04 * br; o.arc = -1; o.eye = wake > 0.35 ? 0.5 : 0; o.hy = 10 - 12 * wake; o.ht = 11 - 11 * wake + br; o.fy = 6 - 6 * wake; o.smile = 0; o.open = 8 + 7 * br; o.mw = 0.42; o.brow = 2; hands(o, -20, -24, 22, -26); }
  if (m === 'listen') { c = t % 4.4; const nod = hump(1.2, 1.4, 1.45, 1.75, c) + hump(1.8, 2, 2.05, 2.35, c); o.seat = 1; hands(o, -47, -80 + 6 * nod, 47, -80 + 6 * nod); o.hy = 7 * nod; o.ht = 5 + 2 * sin(t * 0.7); o.fy = 6 * nod - 2; o.eye = 1.05; o.smile = 6; o.brow = 4 - 3 * nod; o.fl = 5 * (1 + sin(t * 2.4)); o.fr = 5 * (1 - sin(t * 2.4)); }
  if (m === 'talk') {
    c = t % 4.8; const say = 1 - ramp(2.9, 3.05, c), ask = 1 - say, i = Math.floor(c * 7.5) % 7;
    const f = [4, 17, 8, 20, 6, 14, 2][i], w = [1, 0.9, 1.2, 0.62, 1.1, 1, 0.9][i];
    o.open = f * say; o.mw = 1 + (w - 1) * say; o.sy += 0.02 * sin(c * 12) * say; o.hy = 3 * sin(c * 6) * say; o.fx = 6 * sin(c * 2.2) * say; o.brow = 3 * sin(c * 5) * say + 6 * ask;
    const hold = ask * (1 - ramp(4.4, 4.8, c)); hands(o, -60, -34, 88 + 10 * sin(c * 7), -104 + 14 * sin(c * 5), say); hands(o, -78, -66, 78, -66, hold); o.ht = 9 * hold; o.eye = 1 + 0.07 * ask;
  }
  if (m === 'comfort') { c = t % 6; const wide = hump(0.2, 0.9, 1.9, 2.5, c), hug = hump(2, 2.6, 5, 5.7, c), sw = sin(t * PI / 1.5); o.zoom = 1 + 0.06 * hug; hands(o, -122, -92, 122, -92, wide); hands(o, 20, -50, -20, -60, hug); o.eye = hug > 0.5 ? 0 : 0.85; o.arc = -1; o.tilt = 4 * sw * hug; o.ht = 5 * sw * hug; o.smile = 9; o.brow = 3; o.ba = 9; o.hy = 4 * hug; }
  if (m === 'remember') { c = t % 6; const up = hump(3.4, 3.8, 5.2, 5.7, c), w = 1 - up, line = (c * 0.9) % 1; o.seat = 1; o.prop = 'book'; o.py = -36; hands(o, -47, -32, 16 + 16 * line * w, -54 + 3 * sin(c * 22) * w); hands(o, -47, -32, 56, -84, up); o.fy = 9 * w - 3 * up; o.hy = 5 * w; o.ht = 4 * w - 6 * up; o.fx = -3 + 5 * line * w; o.eye = up > 0.4 ? 1 : 0.66; o.smile = 6 + 3 * up; o.brow = 5 * up; }
  if (touched && m !== 'rest') { c = t - p.tapAt; const joy = hump(0, 0.15, 1.5, 2.1, c); if (joy > 0.3) { o.eye = 0; o.arc = 1; } o.open = mix(o.open, 16, joy); o.smile = mix(o.smile, 10, joy); o.ht += 6 * sin(c * 13) * joy; }
  if (p.sit) { o.seat = 1; o.y *= 0.35; }
  return o;
}

const go = (p: Rig, n: string, target: number, stiff: number, damp: number, dt: number) => {
  'worklet';
  const c = p.s[n] || (p.s[n] = { x: target, v: 0 });
  c.v += ((target - c.x) * stiff - c.v * damp) * dt; c.x += c.v * dt; return c;
};

export function newRig(mood: Mood, sit: boolean, calm = false): Rig {
  'worklet';
  const r = { mood, sit, t: calm ? 0 : Math.random() * 1.5, s: {}, blink: calm ? 99 : 1 + Math.random() * 2, b: 0, tapAt: -9, vy: 0, y: 0, sv: 0, pokes: 0, gx: 0, gz: 0, dx: 0, dz: 0, felt: false } as unknown as Rig;
  r.o = pose(r);
  return r;
}

// Holding the phone at any angle soon feels "level" again, so the friend only slides while the phone is moving
// and drifts back to the middle of the cushion when it is held still.
export function feel(p: Rig, x: number, z: number, dt: number) {
  'worklet';
  const cx = Math.max(-1, Math.min(1, x / 9.81)), cz = Math.max(-1, Math.min(1, z / 9.81));
  if (!p.felt) { p.felt = true; p.gx = cx; p.gz = cz; }
  const u = 1 - Math.exp(-dt / 1.7);
  p.gx += (cx - p.gx) * u; p.gz += (cz - p.gz) * u;
  p.dx = Math.max(-1, Math.min(1, (cx - p.gx) * 2.4)); p.dz = Math.max(-1, Math.min(1, (cz - p.gz) * 2));
}

export function step(p: Rig, dt: number) {
  'worklet';
  p.t += dt;
  const o = (p.o = pose(p)), py = p.y, vy = (o.y - py) / dt; p.y = o.y;
  if (py > 0 && o.y <= 0 && p.s.sy) p.s.sy.v -= 3.2;
  const slide = go(p, 'slide', p.dx * 21, 46, 6.2, dt); go(p, 'sink', p.dz * 5, 60, 8, dt); go(p, 'lean', p.dx * 7, 52, 6.5, dt);
  const sy = go(p, 'sy', o.sy - Math.min(0.05, Math.abs(slide.v) * 0.0006), 330, 13, dt); go(p, 'tilt', o.tilt, 90, 11, dt);
  let a = vy - p.vy + (sy.v - p.sv) * 60; p.vy = vy; p.sv = sy.v; a = Math.max(-60, Math.min(60, a));
  const hy = go(p, 'hy', o.hy, 170, 13, dt), ht = go(p, 'ht', o.ht + p.s.lean.x * 0.55, 95, 9, dt); hy.v += a * 0.34; // the heavy head arrives a little late
  go(p, 'lx', o.lx, 150, 15, dt); go(p, 'rx', o.rx, 150, 15, dt); go(p, 'ly', o.ly, 140, 13.5, dt).v += a * 0.7; go(p, 'ry', o.ry, 140, 13.5, dt).v += a * 0.7;
  const a1 = go(p, 'a1', ht.x + p.s.tilt.x + p.s.lean.x, 60, 4.2, dt); a1.v -= a * 0.5; const a2 = go(p, 'a2', a1.x, 55, 4, dt); a2.v -= a * 0.4; go(p, 'a3', a2.x, 55, 4, dt);
  go(p, 'cap', 0, 160, 9, dt).v += a * 0.007;
  go(p, 'fx', o.fx + p.dx * 7, 150, 16, dt); go(p, 'fy', o.fy, 150, 16, dt); go(p, 'brow', o.brow + Math.abs(p.dx) * 4, 150, 16, dt); go(p, 'ba', o.ba, 150, 16, dt);
  go(p, 'zoom', o.zoom, 150, 15, dt); go(p, 'smile', o.smile, 150, 15, dt); go(p, 'mw', o.mw, 150, 15, dt); go(p, 'px', o.px, 150, 15, dt); go(p, 'py', o.py, 150, 15, dt); go(p, 'pr', o.pr, 150, 15, dt);
  go(p, 'fl', o.fl, 220, 16, dt); go(p, 'fr', o.fr, 220, 16, dt); go(p, 'open', o.open, 420, 32, dt);
  p.blink -= dt; if (p.blink < 0) { p.b = 0.2; p.blink = Math.random() < 0.18 ? 0.32 : 2.2 + Math.random() * 3; } p.b = Math.max(0, p.b - dt);
  go(p, 'seat', o.seat, 90, 17, dt); go(p, 'mug', o.prop === 'mug' ? 1 : 0, 160, 22, dt); go(p, 'book', o.prop === 'book' ? 1 : 0, 160, 22, dt);
  go(p, 'eye', p.b > 0.07 && o.eye > 0.3 ? 0 : o.eye, 900, 48, dt);
}

const r2 = (v: number) => { 'worklet'; return Math.round(v * 100) / 100; };

// The part of an eye (32 x 40) that a lid coming down to `y` covers.
const lid = (y: number) => { 'worklet'; if (y <= -20) return 'M0 0'; if (y >= 20) return 'M-16 0A16 20 0 1 1 16 0A16 20 0 1 1 -16 0Z'; const x = r2(16 * Math.sqrt(1 - (y / 20) * (y / 20))); return `M${-x} ${r2(y)}A16 20 0 ${y > 0 ? 1 : 0} 1 ${x} ${r2(y)}Z`; };

export function draw(p: Rig, J: Fixed): Frame {
  'worklet';
  const s = p.s, o = p.o, T: Record<string, Placed> = {}, arm: Record<string, string> = {};
  const put = (n: string, x: number, y: number, rot = 0, sx = 1, sy = 1, op = 1) => { T[n] = [x, y, rot, sx, sy, op]; };
  const u = Math.min(1, Math.max(0, s.seat.x)), seat = u > 0.5 ? 1 : 0;
  const sy = Math.max(0.65, s.sy.x), sx = 1 / Math.sqrt(sy), base = mix(318, 340, u), slide = s.slide.x, lean = s.lean.x;
  put('shadow', 200 + slide, 354, 0, (1 - o.y / 150) * mix(1, 1.15, u), 1 - o.y / 150, 1);
  // the cushion gives a little on the side the friend slides to
  put('cushion', 200 + slide * 0.12, 374, lean * 0.22, u * (1 + Math.abs(slide) * 0.0012), u * (1 - Math.abs(slide) * 0.0025), u > 0.02 ? 1 : 0);
  put('root', 200 + slide, 354 - o.y + s.sink.x + Math.abs(slide) * 0.08, s.tilt.x + lean, s.zoom.x, s.zoom.x);
  put('torso', 200, base, 0, sx, sy);
  const neck = base - 86 * sy, hs = 1 + (sy - 1) * 0.55;
  put('head', 200 + s.ht.x * 0.5, neck + 6 + s.hy.x, s.ht.x, 1 / Math.sqrt(hs), hs);
  // a limb is a shoulder or hip, a hand or foot, and a soft bend between them
  const limb = (n: string, x0: number, y0: number, x1: number, y1: number, L: number, side: number, want: number) => {
    let dx = x1 - x0, dy = y1 - y0, d = Math.sqrt(dx * dx + dy * dy) || 1; if (d > L * 1.12) { dx *= L * 1.12 / d; dy *= L * 1.12 / d; d = L * 1.12; x1 = x0 + dx; y1 = y0 + dy; }
    const bend = Math.sqrt(Math.max(0, L * L - d * d)) * 0.5; let nx = -dy / d, ny = dx / d; if (nx * side + ny * want < 0) { nx = -nx; ny = -ny; }
    const cx = (x0 + x1) / 2 + nx * bend * 1.5, cy = (y0 + y1) / 2 + ny * bend * 1.5;
    arm[n] = `M${r2(x0)} ${r2(y0)}Q${r2(cx)} ${r2(cy)} ${r2(x1)} ${r2(y1)}`;
    return [x1, y1, Math.atan2(y1 - cy, x1 - cx) * 180 / Math.PI - 90];
  };
  for (let i = 0; i < 2; i++) {
    const S = i ? 'R' : 'L', side = i ? 1 : -1;
    const h = limb('arm' + S, 200 + 44 * sx * side, base - 66 * sy, 200 + s[i ? 'rx' : 'lx'].x, base + s[i ? 'ry' : 'ly'].x, 78, side, 0.55);
    put('hand' + S, h[0], h[1], h[2], side, 1);
    const lift = s[i ? 'fr' : 'fl'].x, fx = 200 + side * mix(27, 62, u), fy = mix(340, 334, u) - lift;
    limb('leg' + S, 200 + side * 24, base - mix(12, 14, u), fx, fy, mix(34, 52, u), side, -0.3);
    put('sole' + S, fx, fy, side * (10 + lift * 0.8), side, 1); put('shoe' + S, fx, fy + 2, o.y > 4 ? side * 14 : 0, side, 1);
  }
  const mug = Math.max(0, s.mug.x), book = Math.max(0, s.book.x);
  put('mug', 200 + s.px.x, base + s.py.x, s.pr.x * 0.4, mug, mug, mug > 0.04 ? 1 : 0); put('book', 200 + s.px.x, base + s.py.x, s.pr.x * 0.4, book, book, book > 0.04 ? 1 : 0);
  put('pen', 0, 0, 0, 1, 1, book > 0.5 ? 1 : 0);
  put('face', s.fx.x, s.fy.x);
  put('browL', -J.brow.x, J.brow.y - s.brow.x, -(4 + s.ba.x), -1, 1); put('browR', J.brow.x, J.brow.y - s.brow.x, 4 + s.ba.x, 1, 1);
  const lag = s.a1.x - s.ht.x - s.tilt.x - lean;
  if (J.cap) put('cap', J.cap.x, J.cap.y, lag * 0.35, 1 + s.cap.x, 1 - s.cap.x);
  if (J.acc1) put('acc1', J.acc1.x, J.acc1.y, J.acc1.r + lag * 1.3);
  if (J.acc2) put('acc2', J.acc2.x, J.acc2.y, J.acc2.r + (s.a2.x - s.a1.x) * 1.6 + lag * 0.5);
  if (J.acc3) put('acc3', J.acc3.x, J.acc3.y, J.acc3.r + (s.a3.x - s.a2.x) * 1.6);
  const e = Math.max(0, s.eye.x), down = 44 * (1 - Math.min(1, e));
  const w = 15 * s.mw.x, op = Math.max(0, s.open.x), top = 1.35 * s.smile.x - op * 0.35, bot = 1.35 * s.smile.x + op * 1.35;
  const tx = r2(Math.max(0.01, w * 0.5)), ty = r2(Math.max(0.01, op * 0.22)), tm = r2(bot * 0.75 - op * 0.2);
  return {
    seat, T, arm, rimL: lid(-22 + down), lidL: lid(-26 + down), eyeOpen: e < 0.16 ? 0 : 1, eyeWide: Math.max(1, e),
    shut: (p.b > 0 && o.eye > 0.3) || o.arc < 0 ? 'M-15 2Q0 15 15 2' : 'M-15 7Q0 -14 15 7',
    mouth: `M${r2(-w)} 0C${r2(-w * 0.6)} ${r2(top)} ${r2(w * 0.6)} ${r2(top)} ${r2(w)} 0C${r2(w * 0.9)} ${r2(bot)} ${r2(-w * 0.9)} ${r2(bot)} ${r2(-w)} 0Z`,
    tongue: op < 0.4 ? 'M0 0' : `M${-tx} ${tm}A${tx} ${ty} 0 1 1 ${tx} ${tm}A${tx} ${ty} 0 1 1 ${-tx} ${tm}Z`,
  };
}

const AT: Record<Mood, number> = { rest: 1, happy: 0.62, sleepy: 3, listen: 0.6, talk: 0.5, comfort: 1.2, remember: 1 };
// One settled picture of a mood: the first thing drawn, and all that is drawn with Reduce Motion on.
export function settled(mood: Mood, sit: boolean, J: Fixed): Frame {
  'worklet';
  const p = newRig(mood, sit, true); p.t = AT[mood];
  for (let i = 0; i < 90; i++) { p.t = AT[mood]; step(p, 1 / 120); } p.t = AT[mood];
  return draw(p, J);
}
