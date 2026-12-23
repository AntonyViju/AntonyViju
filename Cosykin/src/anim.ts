import { cubicBezier } from 'react-native-reanimated';
import { DH, k } from './scale';

// Every animation of the design, written with Reanimated's keyframes. Nothing here moves when
// "Reduce Motion" is switched on in the phone's settings.
let still = false;
export const setStill = (v: boolean) => { still = v; };
export const isStill = () => still;

const b = cubicBezier;
const y = (v: number) => ({ translateY: v * k }), x = (v: number) => ({ translateX: v * k }), rot = (v: number) => ({ rotate: `${v}deg` });

type Anim = { animationName: object; animationDuration: number; animationTimingFunction?: unknown; animationDelay?: number; animationIterationCount?: number | 'infinite'; animationFillMode?: string };
const loop = { animationIterationCount: 'infinite', animationTimingFunction: 'ease-in-out' } as const;
const back = { animationFillMode: 'backwards' } as const, fwd = { animationFillMode: 'forwards' } as const, both = { animationFillMode: 'both' } as const;

const A = {
  // moving between screens
  inSoft: { animationName: { from: { opacity: 0, transform: [y(10)] }, to: { opacity: 1, transform: [y(0)] } }, animationDuration: 620, animationTimingFunction: b(0.22, 0.75, 0.3, 1), animationDelay: 100, ...back },
  outSoft: { animationName: { from: { opacity: 1, transform: [y(0)] }, to: { opacity: 0, transform: [y(-6)] } }, animationDuration: 300, animationTimingFunction: 'ease-in', ...fwd },
  inPush: { animationName: { from: { transform: [x(390)] }, to: { transform: [x(0)] } }, animationDuration: 460, animationTimingFunction: b(0.22, 0.8, 0.25, 1), ...back },
  outPush: { animationName: { from: { transform: [x(0)] }, to: { transform: [x(-90)] } }, animationDuration: 460, animationTimingFunction: b(0.22, 0.8, 0.25, 1), ...fwd },
  inPop: { animationName: { from: { transform: [x(-90)] }, to: { transform: [x(0)] } }, animationDuration: 460, animationTimingFunction: b(0.22, 0.8, 0.25, 1), ...back },
  outPop: { animationName: { from: { transform: [x(0)] }, to: { transform: [x(390)] } }, animationDuration: 400, animationTimingFunction: b(0.4, 0, 0.5, 1), ...fwd },
  inGlow: { animationName: { from: { transform: [{ scale: 1.06 }] }, to: { transform: [{ scale: 1 }] } }, animationDuration: 1100, animationTimingFunction: 'ease-out', ...back },
  // shade over a screen that is sliding underneath another
  shadeIn: { animationName: { from: { opacity: 0 }, to: { opacity: 0.25 } }, animationDuration: 460, ...both },
  shadeOut: { animationName: { from: { opacity: 0.25 }, to: { opacity: 0 } }, animationDuration: 460, ...both },
  // things arriving
  rise: { animationName: { from: { opacity: 0, transform: [y(12)] }, to: { opacity: 1, transform: [y(0)] } }, animationDuration: 500, animationTimingFunction: b(0.22, 0.8, 0.3, 1), ...back },
  up: { animationName: { from: { transform: [y(60)] }, to: { transform: [y(0)] } }, animationDuration: 600, animationTimingFunction: b(0.22, 0.8, 0.25, 1), ...back },
  fadeIn: { animationName: { from: { opacity: 0 }, to: { opacity: 1 } }, animationDuration: 350, animationTimingFunction: 'ease', ...back },
  recolour: { animationName: { from: { opacity: 0 }, to: { opacity: 1 } }, animationDuration: 1000, animationTimingFunction: 'ease', ...back },
  chip: { animationName: { from: { opacity: 0, transform: [y(-16)] }, to: { opacity: 1, transform: [y(0)] } }, animationDuration: 600, animationTimingFunction: b(0.25, 1.3, 0.45, 1), animationDelay: 750, ...back },
  drop: { animationName: { '0%': { opacity: 0, transform: [y(-70), rot(-7)] }, '45%': { opacity: 1, transform: [y(0), rot(4)] }, '72%': { opacity: 1, transform: [y(0), rot(-1.8)] }, '100%': { opacity: 1, transform: [y(0), rot(0)] } }, animationDuration: 1200, animationTimingFunction: b(0.3, 0.7, 0.3, 1), animationDelay: 300, ...back },
  toast: { animationName: { from: { opacity: 0, transform: [y(-14)] }, to: { opacity: 1, transform: [y(0)] } }, animationDuration: 450, animationTimingFunction: b(0.25, 1.2, 0.4, 1), ...back },
  grow: { animationName: { from: { transform: [{ scaleY: 0.02 }] }, to: { transform: [{ scaleY: 1 }] } }, animationDuration: 900, animationTimingFunction: b(0.22, 0.9, 0.3, 1.04), animationDelay: 300, ...back },
  load: { animationName: { from: { transform: [{ scaleX: 0.04 }] }, to: { transform: [{ scaleX: 1 }] } }, animationDuration: 2200, animationTimingFunction: b(0.3, 0.1, 0.4, 1), ...back },
  curtain: { animationName: { from: { transform: [{ scaleX: 4.3 }] }, to: { transform: [{ scaleX: 1 }] } }, animationDuration: 1500, animationTimingFunction: b(0.4, 0, 0.2, 1), animationDelay: 350, ...back },
  // cards answering a tap
  dip: { animationName: { '0%': { opacity: 1, transform: [{ scale: 1 }] }, '45%': { opacity: 0.62, transform: [{ scale: 0.95 }] }, '100%': { opacity: 1, transform: [{ scale: 1 }] } }, animationDuration: 340, animationTimingFunction: 'ease-in-out' },
  dip2: { animationName: { '0%': { opacity: 1, transform: [{ scale: 1 }] }, '45%': { opacity: 0.7, transform: [{ scale: 0.97 }] }, '100%': { opacity: 1, transform: [{ scale: 1 }] } }, animationDuration: 340, animationTimingFunction: 'ease-in-out' },
  // the box in the empty room
  wobble: { animationName: { '0%': { transform: [rot(-1.1), { scaleX: 1 }, { scaleY: 1 }] }, '50%': { transform: [rot(1.1), { scaleX: 1.012 }, { scaleY: 0.988 }] }, '100%': { transform: [rot(-1.1), { scaleX: 1 }, { scaleY: 1 }] } }, animationDuration: 2600, ...loop },
  lid: { animationName: { '0%': { transform: [y(0), rot(0)] }, '50%': { transform: [y(-2), rot(-1)] }, '100%': { transform: [y(0), rot(0)] } }, animationDuration: 2600, ...loop },
  shake: { animationName: { '0%': { transform: [rot(-1), { scaleX: 1 }, { scaleY: 1 }] }, '12%': { transform: [rot(2.5), { scaleX: 1 }, { scaleY: 1 }] }, '24%': { transform: [rot(-3.5), { scaleX: 1.03 }, { scaleY: 1.03 }] }, '36%': { transform: [rot(3.5), { scaleX: 1.05 }, { scaleY: 1.05 }] }, '46%': { transform: [rot(-2.5), { scaleX: 1.08 }, { scaleY: 1.08 }] }, '60%': { transform: [rot(0), { scaleX: 1.1 }, { scaleY: 1.06 }] }, '100%': { transform: [rot(0), { scaleX: 1.14 }, { scaleY: 1.1 }] } }, animationDuration: 3000, animationTimingFunction: b(0.4, 0, 0.6, 1), ...fwd },
  lift: { animationName: { from: { opacity: 1, transform: [x(0), y(0), rot(0)] }, to: { opacity: 0, transform: [x(-30), y(-70), rot(-38)] } }, animationDuration: 1100, animationTimingFunction: b(0.3, 0.6, 0.3, 1), animationDelay: 1300, ...both },
  peek: { animationName: { '0%': { transform: [x(-5)] }, '20%': { transform: [x(-5)] }, '35%': { transform: [x(6)] }, '70%': { transform: [x(6)] }, '80%': { transform: [x(0)] }, '92%': { transform: [x(0)] }, '100%': { transform: [x(-5)] } }, animationDuration: 6500, ...loop },
  blink: { animationName: { '0%': { transform: [{ scaleY: 1 }] }, '46%': { transform: [{ scaleY: 1 }] }, '49%': { transform: [{ scaleY: 0.08 }] }, '52%': { transform: [{ scaleY: 1 }] }, '76%': { transform: [{ scaleY: 1 }] }, '79%': { transform: [{ scaleY: 0.08 }] }, '82%': { transform: [{ scaleY: 1 }] }, '100%': { transform: [{ scaleY: 1 }] } }, animationDuration: 4300, ...loop },
  flash: { animationName: { '0%': { opacity: 0, transform: [{ scale: 0.05 }] }, '14%': { opacity: 0.95, transform: [{ scale: 0.13 }] }, '100%': { opacity: 1, transform: [{ scale: 1.6 }] } }, animationDuration: 2000, animationTimingFunction: b(0.55, 0, 0.55, 1), animationDelay: 1250, ...both },
  flashEnd: { animationName: { from: { opacity: 1, transform: [{ scale: 1.6 }] }, to: { opacity: 0, transform: [{ scale: 1.8 }] } }, animationDuration: 1100, animationTimingFunction: 'ease-out', ...both },
  // small living details
  glow: { animationName: { '0%': { opacity: 0.4, transform: [{ scale: 0.9 }] }, '50%': { opacity: 1, transform: [{ scale: 1.04 }] }, '100%': { opacity: 0.4, transform: [{ scale: 0.9 }] } }, animationDuration: 3000, ...loop },
  snooze: { animationName: { '0%': { opacity: 0.35, transform: [x(0), y(4)] }, '50%': { opacity: 1, transform: [x(4), y(-4)] }, '100%': { opacity: 0.35, transform: [x(0), y(4)] } }, animationDuration: 4000, ...loop },
  ringer: { animationName: { '0%': { transform: [rot(0)] }, '6%': { transform: [rot(-3)] }, '12%': { transform: [rot(3)] }, '18%': { transform: [rot(-3)] }, '24%': { transform: [rot(3)] }, '30%': { transform: [rot(-3)] }, '36%': { transform: [rot(3)] }, '46%': { transform: [rot(0)] }, '100%': { transform: [rot(0)] } }, animationDuration: 2400, ...loop },
  handset: { animationName: { '0%': { transform: [y(0), rot(0)] }, '6%': { transform: [y(-11), rot(-3)] }, '12%': { transform: [y(-5), rot(3)] }, '18%': { transform: [y(-11), rot(-3)] }, '24%': { transform: [y(-5), rot(3)] }, '30%': { transform: [y(-11), rot(-3)] }, '36%': { transform: [y(-5), rot(3)] }, '46%': { transform: [y(0), rot(0)] }, '100%': { transform: [y(0), rot(0)] } }, animationDuration: 2400, ...loop },
  wave: { animationName: { '0%': { transform: [{ scaleY: 0.4 }] }, '50%': { transform: [{ scaleY: 1 }] }, '100%': { transform: [{ scaleY: 0.4 }] } }, animationDuration: 900, ...loop },
  caret: { animationName: { '0%': { opacity: 1 }, '50%': { opacity: 0.15 }, '100%': { opacity: 1 } }, animationDuration: 1100, ...loop },
  dots: { animationName: { '0%': { opacity: 0.45, transform: [y(0)] }, '30%': { opacity: 1, transform: [y(-6)] }, '60%': { opacity: 0.45, transform: [y(0)] }, '100%': { opacity: 0.45, transform: [y(0)] } }, animationDuration: 1200, ...loop },
  // a note going into the jar
  slip: { animationName: { '0%': { opacity: 1, transform: [y(0), { scale: 1 }, rot(0)] }, '28%': { opacity: 1, transform: [y(-14), { scale: 0.52 }, rot(-5)] }, '55%': { opacity: 1, transform: [y(60), { scale: 0.22 }, rot(9)] }, '88%': { opacity: 1, transform: [y(212), { scale: 0.154 }, rot(14)] }, '100%': { opacity: 0, transform: [y(268), { scale: 0.13 }, rot(16)] } }, animationDuration: 1250, animationTimingFunction: b(0.5, 0, 0.5, 1), ...fwd },
  jarLid: { animationName: { '0%': { transform: [x(0), y(0), rot(0)] }, '22%': { transform: [x(72), y(-14), rot(32)] }, '72%': { transform: [x(72), y(-14), rot(32)] }, '100%': { transform: [x(0), y(0), rot(0)] } }, animationDuration: 1700, animationTimingFunction: b(0.45, 0, 0.3, 1) },
  // the cosy house on the loading screen
  hat: { animationName: { '0%': { transform: [rot(-1.6), y(0)] }, '50%': { transform: [rot(1.6), y(-3)] }, '100%': { transform: [rot(-1.6), y(0)] } }, animationDuration: 2600, ...loop },
  wake: { animationName: { from: { opacity: 0.52 }, to: { opacity: 0 } }, animationDuration: 1700, animationTimingFunction: b(0.35, 0.1, 0.3, 1), animationDelay: 150, ...both },
  lit: { animationName: { from: { opacity: 0 }, to: { opacity: 1 } }, animationDuration: 550, animationTimingFunction: 'ease-out', ...back },
  pop: { animationName: { from: { transform: [{ scale: 0 }] }, to: { transform: [{ scale: 1 }] } }, animationDuration: 500, animationTimingFunction: b(0.3, 1.4, 0.5, 1), ...back },
} satisfies Record<string, Anim>;

export type AnimName = keyof typeof A;
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function anim(name: AnimName, delay?: number): any {
  if (still) return name === 'outSoft' || name === 'outPush' || name === 'outPop' || name === 'slip' || name === 'lift' || name === 'flash' || name === 'flashEnd' || name === 'wake' || name === 'shadeIn' || name === 'shadeOut' ? { opacity: 0 } : null;
  return delay === undefined ? A[name] : { ...A[name], animationDelay: delay };
}

// A change of style that eases instead of jumping.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function ease(property: string | string[], ms: number | number[], curve: 'ease' | [number, number, number, number] | ('ease' | [number, number, number, number])[] = 'ease', delay = 0): any {
  if (still) return null;
  const one = (c: 'ease' | number[]) => (c === 'ease' ? c : b(c[0], c[1], c[2], c[3]));
  const list = Array.isArray(curve) && typeof curve[0] !== 'number';
  return { transitionProperty: property, transitionDuration: ms, transitionTimingFunction: list ? (curve as ('ease' | number[])[]).map(one) : one(curve as 'ease' | number[]), transitionDelay: delay };
}
export const screenH = DH;
