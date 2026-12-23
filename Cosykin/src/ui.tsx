import React, { useEffect, useRef, useState } from 'react';
import { Keyboard, Pressable, Text, TextInput, View, type StyleProp, type TextInputProps, type TextStyle, type ViewStyle } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg';
import { anim, ease, isStill, type AnimName } from './anim';
import type { PicName } from './art/pics';
import { Pic } from './art/Pic';
import type { Mood } from './pet/engine';
import { Pet } from './pet/Pet';
import { DH, DW, k, s, shadow, spread, topGap } from './scale';
import { go, poke, useStore, type Screen } from './store';
import { CREAM, INK, PAPER, SAND, SOFT, THEMES, type Kind, type Theme } from './theme';

export const SERIF = 'YoungSerif_400Regular', F5 = 'Figtree_500Medium', F6 = 'Figtree_600SemiBold', F7 = 'Figtree_700Bold';
export const FILL: ViewStyle = { position: 'absolute', left: 0, top: 0, width: DW * k, height: DH * k };
type VS = StyleProp<ViewStyle>;

// ---------- words
export function P({ children, size = 16, lh = 1.4, color = INK, style, bold }: { children: React.ReactNode; size?: number; lh?: number; color?: string; style?: StyleProp<TextStyle>; bold?: boolean }) {
  return <Text allowFontScaling={false} style={[{ fontFamily: bold ? F6 : F5, fontSize: size * k, lineHeight: size * lh * k, color }, style]}>{children}</Text>;
}
export const Strong = ({ children }: { children: React.ReactNode }) => <Text style={{ fontFamily: F7 }}>{children}</Text>;
export function H1({ children, size = 25, lh = 1.2, color = INK, style, center }: { children: React.ReactNode; size?: number; lh?: number; color?: string; style?: StyleProp<TextStyle>; center?: boolean }) {
  return <Text allowFontScaling={false} accessibilityRole="header" style={[{ fontFamily: SERIF, fontSize: size * k, lineHeight: size * lh * k, color, textAlign: center ? 'center' : 'left' }, style]}>{children}</Text>;
}

// ---------- moving boxes
export function Move({ a, delay, style, children, ...rest }: { a: AnimName; delay?: number; style?: VS; children?: React.ReactNode; pointerEvents?: 'none' | 'auto' | 'box-none' }) {
  return <Animated.View {...rest} style={[style, anim(a, delay)]}>{children}</Animated.View>;
}
// Draws its children in the coordinates of the room, but turns and stretches them around (x, y).
export function Joint({ x, y, style, children }: { x: number; y: number; style?: VS; children: React.ReactNode }) {
  return <Animated.View pointerEvents="none" style={[{ position: 'absolute', left: x * k, top: y * k, width: 0, height: 0 }, style]}><View style={{ position: 'absolute', left: -x * k, top: -y * k, width: 0, height: 0 }}>{children}</View></Animated.View>;
}

// ---------- things to tap
const APress = Animated.createAnimatedComponent(Pressable);
export function Press({ onPress, style, children, label, role = 'button', state, off }: { onPress: () => void; style?: VS; children?: React.ReactNode; label?: string; role?: 'button' | 'switch' | 'radio' | 'tab'; state?: object; off?: boolean }) {
  const [d, setD] = useState(false);
  return (
    <APress onPress={onPress} disabled={off} onPressIn={() => setD(true)} onPressOut={() => setD(false)} accessibilityRole={role} accessibilityLabel={label} accessibilityState={state}
      style={[style, { transform: [{ translateY: d ? 3 * k : 0 }, { scale: d ? 0.985 : 1 }] }, ease('transform', 160, [0.3, 0.7, 0.3, 1])]}>{children}</APress>
  );
}
type BKind = 'pri' | 'sec' | 'red' | 'txt' | 'gold' | 'black';
export function B({ t, on, kind = 'pri', h = 54, style, size, icon, children, color, pad = 16 }: { t?: string; on: () => void; kind?: BKind; h?: number; style?: VS; size?: number; icon?: PicName; children?: React.ReactNode; color?: string; pad?: number }) {
  const th = useTheme();
  const c = { pri: [th.pri, CREAM, th.prid, 18], sec: [CREAM, INK, '#D9C4A3', 17], red: ['#B3362B', CREAM, '#7A1F17', 17], gold: ['#FFD36B', INK, '#B0781A', 18], black: ['#141118', '#FFFFFF', '#000000', 17], txt: ['transparent', color ?? INK, '', 16] }[kind] as [string, string, string, number];
  const boxShadow = kind === 'txt' ? undefined : kind === 'sec' ? [spread(2, '#D9C4A3'), shadow(0, 4, 0, c[2])] : [shadow(0, 4, 0, c[2])];
  return (
    <Press onPress={on} label={t} style={[s({ minHeight: kind === 'txt' ? 44 : h, paddingHorizontal: pad, borderRadius: 16, gap: 9 }), { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: c[0], boxShadow }, style]}>
      {icon && <Pic n={icon} w={24} c={c[1]} />}
      {children ?? <Text allowFontScaling={false} style={{ fontFamily: F6, fontSize: (size ?? c[3]) * k, lineHeight: (size ?? c[3]) * 1.2 * k, color: c[1], textAlign: 'center', textDecorationLine: kind === 'txt' ? 'underline' : 'none', flexShrink: 1 }}>{t}</Text>}
    </Press>
  );
}
export function Round({ icon, on, label, plain, style, children, color = INK, w = 22 }: { icon?: PicName; on: () => void; label: string; plain?: boolean; style?: VS; children?: React.ReactNode; color?: string; w?: number }) {
  return <Press onPress={on} label={label} style={[s({ width: 44, height: 44, borderRadius: 14 }), { alignItems: 'center', justifyContent: 'center' }, !plain && { backgroundColor: CREAM, boxShadow: [shadow(0, 2, 0, 'rgba(0,0,0,.25)')] }, style]}>{children ?? (icon && <Pic n={icon} w={w} c={color} />)}</Press>;
}
export function Pill({ t, sel, on }: { t: string; sel: boolean; on: () => void }) {
  const th = useTheme();
  return <Card sel={sel} on={on} label={t} style={s({ minHeight: 46, paddingHorizontal: 14, borderRadius: 14, borderWidth: 2.5, flexGrow: 1 })} th={th}><P bold lh={1.2}>{t}</P></Card>;
}
export function Card({ sel, on, children, style, label, th }: { sel: boolean; on: () => void; children: React.ReactNode; style?: VS; label?: string; th: Theme }) {
  const [n, setN] = useState(0), was = useRef(sel);
  useEffect(() => { if (was.current !== sel) { was.current = sel; setN((x) => x + 1); } }, [sel]);
  return (
    <APress onPress={on} accessibilityRole="button" accessibilityLabel={label} accessibilityState={{ selected: sel }}
      style={[{ alignItems: 'center', justifyContent: 'center', backgroundColor: sel ? th.sel : '#FFFFFF', borderColor: sel ? th.pri : '#E5D5B7' }, style, ease(['borderColor', 'backgroundColor'], 300), n > 0 && anim(sel ? 'dip' : 'dip2')]}>{children}</APress>
  );
}

// ---------- writing
const field: TextStyle = { ...s({ fontSize: 18, borderWidth: 2, borderRadius: 14, paddingHorizontal: 14, height: 52 }), fontFamily: F5, color: INK, backgroundColor: '#FFFFFF', borderColor: '#A98F6B' };
export const fieldBox = field;
export function Field({ label, style, multiline, ...p }: Omit<TextInputProps, 'style'> & { label: string; style?: StyleProp<TextStyle> }) {
  return <TextInput {...p} multiline={multiline} allowFontScaling={false} accessibilityLabel={label} placeholderTextColor="#8D7A66" autoCorrect returnKeyType={p.returnKeyType ?? 'done'} submitBehavior={p.submitBehavior ?? 'blurAndSubmit'}
    style={[field, multiline && { ...s({ paddingTop: 12, paddingBottom: 12, lineHeight: 25.2 }), textAlignVertical: 'top' }, style]} />;
}
export const Label = ({ children }: { children: string }) => <P bold lh={1.25}>{children}</P>;

// Slides the screen up just enough to keep what you are writing above the keyboard.
export function useKeyboardLift() {
  const y = useSharedValue(0);
  useEffect(() => {
    const move = (v: number, ms = 250) => { y.value = isStill() ? v : withTiming(v, { duration: ms, easing: Easing.out(Easing.cubic) }); };
    const a = Keyboard.addListener('keyboardWillShow', (e) => {
      const f = TextInput.State.currentlyFocusedInput?.(); if (!f) return;
      f.measureInWindow((_x, top, _w, h) => { const low = top - y.value + h + 14 * k; move(Math.min(0, e.endCoordinates.screenY - low), e.duration || 250); });
    });
    const b = Keyboard.addListener('keyboardWillHide', (e) => move(0, e.duration || 250));
    return () => { a.remove(); b.remove(); };
  }, [y]);
  return useAnimatedStyle(() => ({ transform: [{ translateY: y.value }] }));
}

// ---------- shared pieces of the design
export const useTheme = () => { const q = useStore(); return THEMES[themeOf(q.scr, q.met, q.pet)]; };
const EMPTY: Screen[] = ['welcome', 'loading', 'intro', 'box', 'name', 'about', 'q1', 'q2', 'q3', 'portrait', 'days', 'note', 'open'];
export const themeOf = (scr: Screen, met: boolean, pet: Kind) => (scr === 'welcome' || (!met && EMPTY.includes(scr)) ? 'empty' : pet);

export function Friend({ w, mood, at, kind, sit = true, tap = true }: { w: number; mood: Mood; at: ViewStyle; kind?: Kind; sit?: boolean; tap?: boolean }) {
  const q = useStore();
  return <Pet kind={kind ?? q.pet} mood={mood} w={w} sit={sit} pokes={q.pokes} onPress={tap ? poke : undefined} style={[{ position: 'absolute' }, s(at)]} />;
}
export function Sign({ children, bg, fr }: { children: React.ReactNode; bg?: string; fr?: string }) {
  const th = useTheme(), f = fr ?? th.fr, strap = { position: 'absolute' as const, backgroundColor: f, ...s({ top: -76, width: 4, height: 72.5 }) };
  return (
    <View pointerEvents="none" style={{ position: 'absolute', left: 0, right: 0, top: 0, alignItems: 'center' }}>
      <View style={[s({ marginTop: 46 + topGap, height: 56, paddingHorizontal: 20, borderRadius: 12, borderWidth: 4 }), { backgroundColor: bg ?? th.sg, borderColor: f, boxShadow: [shadow(0, 5, 10, 'rgba(0,0,0,.2)')], justifyContent: 'center' }]}>
        <View style={[strap, { left: 26 * k }]} /><View style={[strap, { right: 26 * k }]} />{children}
      </View>
    </View>
  );
}
export function Logo() { const q = useStore(); const n = `logo_${q.pet}` as const; const w = { capling: 38 * 767 / 164, dozzo: 38 * 444 / 131, woolby: 38 * 521 / 169 }[q.pet]; return <Sign><Pic n={n} w={w} /></Sign>; }
export function Bubble({ t, top = 118, size = 25, x = 42 }: { t: string; top?: number; size?: number; x?: number }) {
  return (
    <Move a="rise" pointerEvents="none" style={[s({ position: 'absolute', left: x, right: x, top: top + topGap * 0.6, paddingTop: 15, paddingHorizontal: 18, paddingBottom: 17, borderRadius: 26 }), { backgroundColor: '#FFFDF7', boxShadow: [shadow(0, 6, 14, 'rgba(0,0,0,.16)')] }]}>
      <H1 size={size} lh={1.22} center>{t}</H1>
      <View style={{ position: 'absolute', left: 0, right: 0, bottom: -18 * k, alignItems: 'center' }}><Pic n="tail" w={34} /></View>
    </Move>
  );
}
// Striped wallpaper behind a page.
export function Stripes({ h, a, b, st, gap = 22, pitch = 44, w = DW, id }: { h: number; a: string; b: string; st: string; gap?: number; pitch?: number; w?: number; id: string }) {
  return (
    <Svg width={w * k} height={h * k} viewBox={`0 0 ${w} ${h}`} style={{ position: 'absolute', left: 0, top: 0 }}>
      <Defs><LinearGradient id={id} x1="0" y1="0" x2="0" y2="1"><Stop offset="0" stopColor={a} /><Stop offset="1" stopColor={b} /></LinearGradient></Defs>
      <Rect width={w} height={h} fill={`url(#${id})`} />
      {Array.from({ length: Math.ceil(w / pitch) }, (_, i) => <Rect key={i} x={i * pitch} width={gap} height={h} fill={st} />)}
    </Svg>
  );
}
export function Wall({ h, id }: { h: number; id: string }) { const t = useTheme(); return <Stripes h={h} a={t.w1} b={t.w2} st={t.wst} id={id} />; }
export function Fade({ a, b, w = DW, h, id, style }: { a: string; b: string; w?: number; h: number; id: string; style?: VS }) {
  return <Svg width={w * k} height={h * k} style={[{ position: 'absolute', left: 0, top: 0 }, style]}><Defs><LinearGradient id={id} x1="0" y1="0" x2="0" y2="1"><Stop offset="0" stopColor={a} /><Stop offset="1" stopColor={b} /></LinearGradient></Defs><Rect width="100%" height="100%" fill={`url(#${id})`} /></Svg>;
}
export function Wave({ n, c }: { n: number; c: string }) {
  return <View accessible={false} style={[s({ gap: 4, height: 26 }), { flexDirection: 'row', alignItems: 'center' }]}>{[10, 18, 26, 14, 22, 12, 24, 16, 9].slice(0, n).map((h, i) => <Move key={i} a="wave" delay={(i + 1) % 3 === 0 ? -550 : (i + 1) % 2 === 0 ? -300 : 0} style={[s({ width: 4, height: h, borderRadius: 2 }), { backgroundColor: c }]} />)}</View>;
}
export const Tag = ({ t, size, lh = 1.2 }: { t: string; size: number; lh?: number }) => <View style={[s({ paddingTop: 5, paddingHorizontal: 12, paddingBottom: 6, borderRadius: 8 }), { backgroundColor: CREAM, boxShadow: [shadow(0, 2, 0, 'rgba(0,0,0,.25)')] }]}><P bold size={size} lh={lh} style={{ textAlign: 'center' }}>{t}</P></View>;

export function Nav({ cur }: { cur: 'home' | 'diary' | 'you' }) {
  const th = useTheme();
  return (
    <View accessibilityRole="tablist" style={[s({ position: 'absolute', left: 12, right: 12, bottom: 14, gap: 8 }), { flexDirection: 'row' }]}>
      {([['Today', 'home'], ['Diary', 'diary'], ['You', 'you']] as const).map(([t, g]) => {
        const me = g === cur;
        return <Press key={g} role="tab" onPress={go(g)} label={t} state={{ selected: me }} style={[s({ flex: 1, height: 60, borderRadius: 10, borderWidth: 3, gap: 6 }), { alignItems: 'center', justifyContent: 'center', borderColor: th.ed, backgroundColor: me ? CREAM : th.d2 }]}><P bold lh={1.1} color={me ? INK : CREAM}>{t}</P><View style={[s({ width: 26, height: 6, borderRadius: 3 }), { backgroundColor: me ? '#D9A441' : '#F0C878' }]} /></Press>;
      })}
    </View>
  );
}
export function Sheet({ top, h, children, style, plain }: { top?: number; h?: number; children: React.ReactNode; style?: VS; plain?: boolean }) {
  // the paper carries on below the edge of the screen so no gap shows while it slides up
  return (
    <Move a="up" style={{ position: 'absolute', left: 0, right: 0, top: top === undefined ? undefined : top * k, height: h === undefined ? undefined : h * k, bottom: 0 }}>
      <View style={[{ position: 'absolute', left: 0, right: 0, top: 0, bottom: -400 * k, backgroundColor: PAPER, borderTopLeftRadius: 28 * k, borderTopRightRadius: 28 * k }, !plain && { boxShadow: [shadow(0, -6, 18, 'rgba(0,0,0,.16)')] }]} />
      <View style={[top === undefined ? null : { flex: 1 }, style]}>{children}</View>
    </Move>
  );
}
export const Row = ({ children, style }: { children: React.ReactNode; style?: VS }) => <View style={[{ flexDirection: 'row' }, style]}>{children}</View>;
export const Note = ({ children, style }: { children: React.ReactNode; style?: VS }) => <View style={[s({ paddingVertical: 14, paddingHorizontal: 16, borderRadius: 16 }), { backgroundColor: SAND }, style]}>{children}</View>;
export function Title({ on, children }: { on: () => void; children: string }) {
  return <Row style={[s({ position: 'absolute', left: 16, right: 16, top: 50 + topGap * 0.5, gap: 12 }), { alignItems: 'center' }]}><Round icon="back" on={on} label="Back" /><H1 size={24} style={{ flexShrink: 1 }}>{children}</H1></Row>;
}
export const soft = SOFT;
