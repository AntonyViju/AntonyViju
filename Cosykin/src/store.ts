import AsyncStorage from '@react-native-async-storage/async-storage';
import { useSyncExternalStore } from 'react';
import { isStill } from './anim';
import { DAYS_IN, FIT, FRIEND, KIND_OF, MONTHS, NAMES_LIST, OLD, PAGES, QUESTIONS, REPLY, YOU, type Page } from './words';
import type { Kind } from './theme';

export type Screen = 'welcome' | 'loading' | 'intro' | 'box' | 'name' | 'about' | 'q1' | 'q2' | 'q3' | 'portrait' | 'days' | 'note' | 'open' | 'choose' | 'details' | 'ring' | 'home' | 'call' | 'after' | 'write' | 'jar' | 'diary' | 'page' | 'you' | 'mem' | 'checkins' | 'plan' | 'help' | 'offline';
export type How = 'soft' | 'push' | 'pop' | 'glow';
export type Msg = { me?: boolean; t: string };

// Kept on the phone.
const saved = {
  scr: 'welcome' as Screen, pet: 'capling' as Kind, met: false,
  name: '', say: '', bd: 13, bm: 2, by: 18, pron: -1, q: {} as Record<string, number>, days: -1, mind: '', note: '',
  msgs: [{ t: 'You were up late last night. Want to tell me about it?' }, { me: true, t: 'Couldn’t sleep. Kept thinking about the interview.' }, { t: 'Which bit kept coming back?' }] as Msg[],
  rep: 0, draft: '', good: '', jar: [] as string[], pages: PAGES as Page[], gone: [] as number[], hello: true, tm: 0, plan: 0,
};
// Forgotten when the app closes.
const passing = {
  prev: null as Screen | null, how: 'soft' as How, moved: false, sign: false, beat: 0, lines: 0, hear: false, wheel: false, rmv: false, rec: false,
  ph: 'talk' as 'talk' | 'listen' | 'think' | 'end', turn: 0, heard: 0, typing: false, jarS: 'open' as 'open' | 'drop' | 'done', old: -1, pageI: 0, edit: false,
  undo: null as number | null, off: 0, toast: '', pokes: 0, back: 'you' as Screen, dm: 'talk' as 'talk' | 'rest', wake: 0, sug: null as Kind | null,
};
export type State = typeof saved & typeof passing;

export const LEVEL: Partial<Record<Screen, number>> = { loading: 0, intro: 0, box: 0, name: 0, about: 1, q1: 2, q2: 3, q3: 4, portrait: 5, days: 5, note: 5, open: 5 };
const SUB: Screen[] = ['mem', 'checkins', 'plan', 'help', 'offline', 'page'];
const KEY = 'cosykin.v1';
const SAVED_KEYS = Object.keys(saved) as (keyof typeof saved)[];

let state: State = { ...saved, ...passing };
const listeners = new Set<() => void>();
export const get = () => state;
export function useStore() { return useSyncExternalStore((f) => { listeners.add(f); return () => listeners.delete(f); }, get, get); }

let saving: ReturnType<typeof setTimeout> | undefined;
export function saveNow() {
  clearTimeout(saving); saving = undefined;
  return AsyncStorage.setItem(KEY, JSON.stringify(Object.fromEntries(SAVED_KEYS.map((n) => [n, state[n]])))).catch(() => {});
}
export function set(o: Partial<State>) {
  const keep = SAVED_KEYS.some((n) => n in o && o[n] !== state[n]);
  state = { ...state, ...o };
  listeners.forEach((f) => f());
  if (keep && !saving) saving = setTimeout(saveNow, 250);
}

// Opens where you left off. Moments that play by themselves start again from a calm place.
const RESUME: Partial<Record<Screen, Screen>> = { loading: 'welcome', open: 'note', details: 'choose' };
export async function load() {
  try {
    const raw = await AsyncStorage.getItem(KEY);
    if (raw) {
      const o = JSON.parse(raw) as Partial<State>, scr = o.scr ?? 'welcome';
      state = { ...state, ...o, scr: o.met ? (scr === 'ring' ? 'ring' : 'home') : RESUME[scr] ?? scr };
    }
  } catch { /* unreadable save: start fresh */ }
  if (state.scr === 'choose') state.sug = best().sug;
  enter(state.scr); listeners.forEach((f) => f());
}

// ---------- timers
let timers: { id: string; h: ReturnType<typeof setTimeout> }[] = [];
let leaving: ReturnType<typeof setTimeout> | undefined;
const after = (id: string, ms: number, f: () => void) => { timers.push({ id, h: setTimeout(f, ms) }); };
const stop = (id?: string) => { timers = timers.filter((x) => { if (id && x.id !== id) return true; clearTimeout(x.h); return false; }); };

// ---------- moving around
export function to(k: Screen, how?: How, more: Partial<State> = {}) {
  const s = state; if (s.scr === k) return;
  stop(); clearTimeout(leaving);
  if (!how) {
    how = k === 'details' ? 'push' : s.scr === 'details' && k === 'choose' ? 'pop'
      : SUB.includes(k) || (s.met && (k === 'choose' || k === 'name')) ? 'push'
      : (SUB.includes(s.scr) && ['you', 'diary', 'home'].includes(k)) || (s.met && ['name', 'choose'].includes(s.scr) && k === 'you') ? 'pop' : 'soft';
  }
  if (s.scr === 'open' && k === 'choose') how = 'glow';
  const back = ['help', 'plan', 'mem', 'checkins', 'offline'].includes(k) ? { back: s.scr } : {};
  set({ prev: s.scr, scr: k, how, moved: true, rmv: false, wheel: false, edit: false, rec: false, hear: false, toast: '', undo: null, ...back, ...more });
  enter(k);
  leaving = setTimeout(() => set({ prev: null }), how === 'glow' ? 1150 : 480);
}
export const go = (k: Screen) => () => to(k);

function enter(k: Screen) {
  const fast = isStill();
  if (k === 'welcome') { const beat = () => after('b', 3600, () => { set({ beat: state.beat + 1 }); beat(); }); beat(); }
  if (k === 'loading') after('l', 2400, () => to('intro'));
  if (k === 'intro') { set({ lines: fast ? 3 : 0 }); if (!fast) [450, 1550, 2650].forEach((ms, i) => after('i', ms, () => set({ lines: i + 1 }))); }
  if (k === 'open') after('o', fast ? 300 : 3200, meet);
  if (k === 'choose') { set({ wake: 1 }); after('w', 3600, () => set({ wake: 0 })); }
  if (k === 'details') { set({ dm: 'talk' }); after('d', 4200, () => set({ dm: 'rest' })); }
  if (k === 'call') { set({ ph: 'talk', turn: 0, heard: 0 }); after('c', 2600, listen); }
  if (k === 'jar') set({ jarS: 'open', old: -1 });
  if (k === 'offline') set({ off: 0 });
}

// ---------- the questions
export const on = (id: string, s = state) => (s.q[id] ?? -1) !== -1;
export function toggle(id: string, i: number) { set({ q: { ...state.q, [id]: on(id) ? -1 : i } }); }
function best() {
  const n: Record<Kind, number> = { capling: 0, dozzo: 0, woolby: 0 };
  for (const q of QUESTIONS) for (let i = 0; i < 4; i++) if (on(q + 'abcd'[i])) n[KIND_OF[FIT[q][i]]] += 1;
  const pet = NAMES_LIST.slice().sort((a, b) => n[b] - n[a])[0];
  return { pet, sug: n[pet] ? pet : null };
}
export function meet() { const b = best(); set(b); to('choose'); }
export function wakeUp(k: Kind) { stop('w'); set({ pet: k, wake: 1 }); after('w', 3200, () => set({ wake: 0 })); }
export function choose() { if (state.met) to('home', 'soft'); else to('ring', 'soft', { met: true }); }
export const birthday = (s = state) => `${s.bd + 1} ${MONTHS[s.bm]} ${2016 - s.by}`;
export function tooYoung(s = state) {
  const now = new Date(), y = 2016 - s.by, had = now.getMonth() > s.bm || (now.getMonth() === s.bm && now.getDate() >= s.bd + 1);
  return now.getFullYear() - y - (had ? 0 : 1) < 16;
}
export function closeWheel() { set({ wheel: false, bd: Math.min(state.bd, DAYS_IN(state.bm, 2016 - state.by) - 1) }); }
export function fromAbout() { if (tooYoung()) say('Cosykin is for people aged 16 and over.'); else to('q1'); }

// ---------- small talk
export function say(t: string) { stop('t'); set({ toast: t }); after('t', 2800, () => set({ toast: '' })); }
export const poke = () => set({ pokes: state.pokes + 1 });
export function hear() { stop('e'); set({ hear: true, dm: 'talk' }); after('e', 2200, () => set({ hear: false, dm: 'rest' })); }
export function dictate() {
  stop('r'); if (state.rec) return set({ rec: false });
  set({ rec: true }); after('r', 2400, () => set({ rec: false, note: (state.note + ' And I like being asked about it.').trim() }));
}

function listen() {
  const n = YOU[Math.min(state.turn, 2)].split(' ').length;
  set({ ph: 'listen', heard: 0 });
  const next = (i: number) => { if (i <= n) after('h', i === 1 ? 700 : 190 + 110 * (i % 3), () => { set({ heard: i }); next(i + 1); }); };
  next(1);
}
export function callButton() {
  if (state.ph === 'end') return to('after');
  if (state.ph !== 'listen') { stop(); return listen(); }
  stop('h'); set({ heard: 99, ph: 'think' });
  after('c', 1100, () => {
    set({ turn: Math.min(state.turn + 1, 3), ph: 'talk' });
    after('c', 2800, () => (state.turn >= 3 ? set({ ph: 'end' }) : listen()));
  });
}

export function keepIt() { if (!state.pages.some((p) => p.day === 'Today')) set({ pages: [PAGES[0], ...state.pages] }); to('home', 'soft'); }
export function dropIt() { set({ pages: state.pages.filter((p) => p.day !== 'Today') }); to('home', 'soft'); }
export function editToday() { if (!state.pages.some((p) => p.day === 'Today')) set({ pages: [PAGES[0], ...state.pages] }); to('page', 'push', { pageI: 0 }); }
export function openPage(i: number) { to('page', 'push', { pageI: i }); }
export function openYesterday() { if (state.pages.length) openPage(Math.max(0, state.pages.findIndex((p) => p.day === 'Yesterday'))); else to('diary'); }
export function savePage() { set({ edit: false }); say('Saved in your words.'); }
export function setPage(t: string) { set({ pages: state.pages.map((p, i) => (i === state.pageI ? { ...p, t } : p)) }); }
export function removePage() {
  if (!state.rmv) return set({ rmv: true });
  const i = state.pageI; to('diary', 'pop');
  setTimeout(() => { set({ pages: state.pages.filter((_, j) => j !== i) }); say('That page is gone for good.'); }, 500);
}

export function send() {
  const t = state.draft.trim(); if (!t) return;
  set({ msgs: [...state.msgs, { me: true, t }], draft: '' }); stop('m');
  after('m', 600, () => { set({ typing: true }); after('m', 1700, () => set({ typing: false, rep: state.rep + 1, msgs: [...state.msgs, { t: REPLY[state.rep % 4] }] })); });
}
export function dropNote() {
  const t = state.good.trim(); if (state.jarS !== 'open') return;
  if (!t) return say('Write a few words first. Anything counts.');
  set({ jarS: 'drop' }); after('j', 1250, () => set({ jarS: 'done', jar: [...state.jar, t], good: '', old: -1 }));
}
export const fromJar = (s = state) => { const own = s.jar.slice(0, -1).reverse(), all = [...own, ...OLD]; return all[s.old % all.length]; };

export function forget(i: number) { set({ gone: [...state.gone, i], undo: i }); }
export function bringBack() { set({ gone: state.gone.filter((x) => x !== state.undo), undo: null }); }
export function planOk() { if (state.plan) say('This is a sample, so nothing is charged.'); else to(state.back); }
export function retry() { if (state.off === 2) return to('home', 'soft'); set({ off: 1 }); after('f', 1500, () => set({ off: 2 })); }
export const you = (s = state) => s.name.trim() || 'you';
export const friend = (s = state) => FRIEND[s.pet];

// Lets the picture checks jump to a screen. Left out of finished builds.
if (__DEV__) (globalThis as Record<string, unknown>).cosykin = { get, set, to, stop };
