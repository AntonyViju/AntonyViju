import React, { memo, useEffect, useMemo, useState } from 'react';
import { Pressable, View, type StyleProp, type ViewStyle } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import Animated, { useAnimatedProps, useAnimatedReaction, useAnimatedStyle, useFrameCallback, useReducedMotion, useSharedValue, type SharedValue, type Value3D } from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';
import { Art } from '../art/Art';
import { k } from '../scale';
import { NAMES, type Kind } from '../theme';
import { ART, type Node } from './art';
import { draw, feel, JOINTS, newRig, settled, step, type Frame, type Mood, type Rig } from './engine';

const APath = Animated.createAnimatedComponent(Path);
type Ctx = { f: SharedValue<Frame>; z: number; seat: boolean };
const DOT: ViewStyle = { position: 'absolute', left: 0, top: 0, width: 0, height: 0 };

// A part hangs from a point with no size, so turning or stretching it always happens around its own joint.
function Part({ n, c, children }: { n: string; c: Ctx; children: React.ReactNode }) {
  const { f, z } = c;
  const st = useAnimatedStyle(() => {
    const q = f.value.T[n];
    return { opacity: q[5], transform: [{ translateX: q[0] * z }, { translateY: q[1] * z }, { rotate: `${q[2]}deg` }, { scaleX: q[3] }, { scaleY: q[4] }] };
  });
  return <Animated.View style={[DOT, st]}>{children}</Animated.View>;
}

function Lines({ box, z, children }: { box: number[]; z: number; children: React.ReactNode }) {
  return <Svg style={{ position: 'absolute', left: box[0] * z, top: box[1] * z }} width={box[2] * z} height={box[3] * z} viewBox={box.join(' ')}>{children}</Svg>;
}

// Room for an arm or leg to swing about its shoulder or hip.
const REACH: Record<string, number[]> = { armL: [44, 135, 210, 225], armR: [146, 135, 210, 225], legL: [98, 285, 112, 82], legR: [190, 285, 112, 82] };
function Limb({ n, c, strokes }: { n: string; c: Ctx; strokes: Extract<Node, { t: 'limb' }>['strokes'] }) {
  return <Lines box={REACH[n]} z={c.z}>{strokes.map((q, i) => <Bone key={i} n={n} f={c.f} q={q} />)}</Lines>;
}
function Bone({ n, f, q }: { n: string; f: SharedValue<Frame>; q: Extract<Node, { t: 'limb' }>['strokes'][number] }) {
  const p = useAnimatedProps(() => ({ d: f.value.arm[n] }));
  return <APath animatedProps={p} fill="none" stroke={q.c} strokeWidth={q.w} opacity={q.o} strokeLinecap="round" transform={`translate(${q.x} ${q.y})`} />;
}

const EYE = [-20, -24, 40, 48];
function Eye({ e, c }: { e: Extract<Node, { t: 'eye' }>; c: Ctx }) {
  const { f, z } = c;
  const open = useAnimatedStyle(() => ({ opacity: f.value.eyeOpen, transform: [{ scale: f.value.eyeWide }] }));
  const shut = useAnimatedStyle(() => ({ opacity: 1 - f.value.eyeOpen }));
  const rim = useAnimatedProps(() => ({ d: f.value.rimL })), lid = useAnimatedProps(() => ({ d: f.value.lidL })), line = useAnimatedProps(() => ({ d: f.value.shut }));
  return (
    <View style={[DOT, { left: e.x * z, top: e.y * z }]}>
      <Animated.View style={[DOT, open]}>
        <Art box={EYE} xml={e.xml} z={z} />
        <Lines box={EYE} z={z}><APath animatedProps={rim} fill={e.rim} /><APath animatedProps={lid} fill={e.lid} /></Lines>
      </Animated.View>
      <Animated.View style={[DOT, shut]}><Lines box={EYE} z={z}><APath animatedProps={line} fill="none" stroke={e.ink} strokeWidth={e.w} strokeLinecap="round" /></Lines></Animated.View>
    </View>
  );
}

function Mouth({ m, c }: { m: Extract<Node, { t: 'mouth' }>; c: Ctx }) {
  const { f, z } = c;
  const a = useAnimatedProps(() => ({ d: f.value.mouth })), b = useAnimatedProps(() => ({ d: f.value.tongue }));
  return (
    <View style={[DOT, { left: m.x * z, top: m.y * z }]}>
      <Lines box={[-28, -10, 56, 66]} z={z}>
        <APath animatedProps={a} fill={m.fill} stroke={m.ink} strokeWidth={m.w} strokeLinejoin="round" />
        <APath animatedProps={b} fill={m.tongue} />
      </Lines>
    </View>
  );
}

function Tree({ nodes, c }: { nodes: Node[]; c: Ctx }) {
  const { z } = c;
  return nodes.map((q, i) => {
    if (q.t === 'art') return <Art key={i} box={q.box} xml={q.xml} z={z} />;
    if (q.t === 'shift') return <View key={i} style={[DOT, { left: q.x * z, top: q.y * z }]}><Tree nodes={q.kids} c={c} /></View>;
    if (q.t === 'limb') return <Limb key={q.n} n={q.n} c={c} strokes={q.strokes} />;
    if (q.t === 'eye') return <Eye key={q.n} e={q} c={c} />;
    if (q.t === 'mouth') return <Mouth key="mouth" m={q} c={c} />;
    if (q.n === 'legs') return <View key="legs" style={DOT}><Tree nodes={q.kids} c={c} /></View>;
    if (q.n.startsWith(c.seat ? 'shoe' : 'sole')) return null;
    let kids = q.kids;
    if (q.n === 'root') { // sitting down brings the legs in front of the jumper
      if (c.seat) kids = [kids[1], kids[0], ...kids.slice(2)];
      return <Part key="root" n="root" c={c}><View style={[DOT, { left: -200 * z, top: -354 * z }]}><Tree nodes={kids} c={c} /></View></Part>;
    }
    if (q.n === 'cushion') return <Part key="cushion" n="cushion" c={c}><View style={[DOT, { left: -200 * z, top: -374 * z }]}><Tree nodes={kids} c={c} /></View></Part>;
    return <Part key={q.n} n={q.n} c={c}><Tree nodes={kids} c={c} /></Part>;
  });
}

type Props = { kind: Kind; mood: Mood; w: number; sit?: boolean; pokes?: number; gravity?: SharedValue<Value3D>; onPress?: () => void; style?: StyleProp<ViewStyle> };

const Body = memo(function Body({ kind, mood, w, sit = true, pokes = 0, gravity, onPress, style }: Props) {
  const calm = useReducedMotion(), J = JOINTS[kind], z = (w / 400) * k;
  const first = useMemo(() => settled(mood, sit, J), [kind]); // eslint-disable-line react-hooks/exhaustive-deps
  const f = useSharedValue<Frame>(first), rig = useSharedValue<Rig | null>(null);
  const want = useSharedValue({ mood, sit, pokes });
  const [seat, setSeat] = useState(first.seat === 1);
  useEffect(() => { want.value = { mood, sit, pokes }; if (calm) f.value = settled(mood, sit, J); }, [mood, sit, pokes, calm, J, want, f]);
  useFrameCallback((info) => {
    'worklet';
    const dt = Math.min(0.05, (info.timeSincePreviousFrame ?? 16) / 1000), q = want.value;
    let p = rig.value; if (!p) { p = newRig(q.mood, q.sit); p.pokes = q.pokes; rig.value = p; }
    p.sit = q.sit;
    if (q.mood !== p.mood && !(p.y > 0.5)) { p.mood = q.mood; p.t = 0; p.tapAt = -9; } // never cuts a jump short
    if (q.pokes !== p.pokes) { p.pokes = q.pokes; if (p.mood !== 'sleepy') { p.tapAt = p.t; if (p.s.sy) p.s.sy.v -= 4; } }
    if (gravity) { const g = gravity.value; if (g.x || g.y || g.z) feel(p, g.x, g.z, dt); }
    const n = Math.max(1, Math.round(dt * 120)); for (let i = 0; i < n; i++) step(p, dt / n);
    f.value = draw(p, J);
  }, !calm);
  useAnimatedReaction(() => f.value.seat, (v, old) => { if (v !== old) scheduleOnRN(setSeat, v === 1); });
  const body = <View style={{ position: 'absolute', left: 0, top: -8 * z, width: 0, height: 0 }} pointerEvents="none"><Tree nodes={ART[kind]} c={{ f, z, seat }} /></View>;
  const box = { width: w * k, height: w * 0.9225 * k };
  if (!onPress) return <View style={[box, style]} pointerEvents="none">{body}</View>;
  return <Pressable onPress={onPress} accessibilityRole="button" accessibilityLabel={`Tap ${NAMES[kind]}`} style={[box, style]}>{body}</Pressable>;
});

// A different friend is a different puppet, so it starts afresh.
export const Pet = (p: Props) => <Body key={p.kind} {...p} />;
