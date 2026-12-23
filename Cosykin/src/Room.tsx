import React, { memo, useEffect, useRef, useState } from 'react';
import { View } from 'react-native';
import Animated from 'react-native-reanimated';
import Svg, { Ellipse, G, Path, Rect } from 'react-native-svg';
import { anim, ease } from './anim';
import { Piece } from './art/Pic';
import type { PicName } from './art/pics';
import { DH, DW, k, s } from './scale';
import { LEVEL, useStore, type Screen, type State } from './store';
import { dull, THEMES, type Theme } from './theme';
import { FILL, Joint, Move, themeOf } from './ui';

// Where the camera stands on each screen: [across, up, closer]
const CAM = { up: [0, -210, 1], box: [-58.5, -262, 1.3], call: [-29, -84, 1.15], desk: [-97, -300, 1.5], home: [0, 0, 1] };
const ALONG: Partial<Record<Screen, keyof typeof CAM>> = { box: 'up', name: 'up', about: 'up', q1: 'up', q2: 'up', q3: 'up', portrait: 'up', days: 'up', note: 'up', open: 'box', call: 'call', after: 'up', write: 'desk', jar: 'desk' };
const DIM: Partial<Record<Screen, number>> = { loading: 0.7, intro: 0.52, box: 0.12, name: 0.12, write: 0.18, jar: 0.12 };
const BOX = [['#8F8A88', '#7E7977'], ['#B39A7E', '#9C8468'], ['#C49F71', '#AC8759'], ['#D2A267', '#B98A50'], ['#DDA65C', '#C48E46'], ['#E6AA52', '#CC913C']];
export const levelOf = (q: State) => (q.met ? 9 : q.scr === 'welcome' ? 0 : LEVEL[q.scr] ?? 9);

const dullTheme = Object.fromEntries(Object.entries(THEMES.empty).map(([n, c]) => [n, dull(c)])) as Theme;

// Something that grows into its place when an answer adds it to the room.
function It({ on, x, y, children }: { on: boolean; x: number; y: number; children: React.ReactNode }) {
  return <Joint x={x} y={y} style={[{ opacity: on ? 1 : 0, transform: [{ translateY: on ? 0 : 16 * k }, { scale: on ? 1 : 0.86 }] }, ease(['opacity', 'transform'], [500, 850], ['ease', [0.25, 1.45, 0.45, 1]], 250)]}>{children}</Joint>;
}
const Fades = ({ on, ms, children }: { on: boolean; ms: number; children: React.ReactNode }) => <Animated.View pointerEvents="none" style={[FILL, { opacity: on ? 1 : 0 }, ease('opacity', ms)]}>{children}</Animated.View>;

const BodyShape = ({ c }: { c: string }) => <Svg width={132 * k} height={76 * k} viewBox="-66 -71 132 76" style={s({ position: 'absolute', left: -66, top: -71 })}><Path d="M-66 -70H66V0C66 4 -66 4 -66 0Z" fill={c} /></Svg>;
const LidShape = ({ c }: { c: string }) => <View style={[s({ position: 'absolute', left: -74, top: -92, width: 148, height: 22 }), { backgroundColor: c }]} />;
// Two pictures of the same shape, the new colour fading in over the old one.
function Recolour({ c, S }: { c: string; S: (p: { c: string }) => React.JSX.Element }) {
  const old = useRef(c), [under, setUnder] = useState(c);
  useEffect(() => { setUnder(old.current); old.current = c; }, [c]);
  return <><S c={under} /><Move key={c} a={under === c && old.current === c ? 'fadeIn' : 'recolour'} style={s({ position: 'absolute', left: 0, top: 0 })}><S c={c} /></Move></>;
}
const STICKERS: [PicName, number, number, number, number][] = [['st_n1', -38, -26, -12, 1], ['st_n2', 36, -18, 10, 2], ['st_n3', -34, 8, 8, 3], ['st_n4', 38, 14, -8, 5]];
function Box({ lvl, opening }: { lvl: number; opening: boolean }) {
  const [a, b] = (lvl === 0 ? BOX[0].map((c) => dull(c)) : BOX[Math.min(lvl, 5)]) as [string, string];
  const grey = (c: string) => (lvl === 0 ? dull(c) : c); // before the lights are on
  return (
    <View style={s({ position: 'absolute', left: 195, top: 541 })}>
      <Svg width={160 * k} height={24 * k} viewBox="-80 -8 160 24" style={s({ position: 'absolute', left: -80, top: -8 })}><Ellipse cy={4} rx={78} ry={10} fill="#000" opacity={0.2} /></Svg>
      <Joint x={0} y={3} style={anim(opening ? 'shake' : 'wobble')}>
        <Recolour c={a} S={BodyShape} />
        <Svg width={132 * k} height={76 * k} viewBox="-66 -71 132 76" style={s({ position: 'absolute', left: -66, top: -71 })}><Path d="M-66 -70H66V-56H-66Z" fill="#000" opacity={0.1} /><Path d="M-9 -70H9V2H-9Z" fill={grey('#FFF3D6')} opacity={0.55} /><Rect x={-24} y={-47} width={48} height={22} rx={11} fill={grey('#2A1420')} /></Svg>
        <Move a="peek" style={s({ position: 'absolute', left: 0, top: -37, width: 0, height: 0 })}><Move a="blink" style={s({ position: 'absolute', left: 0, top: 0, width: 0, height: 0 })}><Svg width={30 * k} height={14 * k} viewBox="-15 -7 30 14" style={s({ position: 'absolute', left: -15, top: -7 })}><G fill={grey('#ffffff')}><Ellipse cx={-9} rx={4.5} ry={6} /><Ellipse cx={9} rx={4.5} ry={6} /></G></Svg></Move></Move>
        {STICKERS.map(([n, x, y, r, at]) => <View key={n} style={[s({ position: 'absolute', left: x, top: y - 34, width: 0, height: 0 }), { transform: [{ rotate: `${r}deg` }] }]}><It on={lvl >= at} x={0} y={12}><Piece n={n} /></It></View>)}
        <Joint x={opening ? -74 : 0} y={-70} style={anim(opening ? 'lift' : 'lid')}><Recolour c={b} S={LidShape} /><View style={[s({ position: 'absolute', left: -9, top: -92, width: 18, height: 22 }), { backgroundColor: grey('#FFF3D6'), opacity: 0.7 }]} /></Joint>
      </Joint>
    </View>
  );
}

const Furniture = memo(function Furniture({ t, lvl, view }: { t: Theme; lvl: number; view: PicName }) {
  return (
    <>
      <It on={lvl >= 2} x={70} y={374}><Piece n="window" t={t} view={view} /></It>
      <It on={lvl >= 4} x={328} y={352}><Piece n="shelf" t={t} /></It>
      <It on={lvl >= 5} x={369} y={336}><Piece n="plant" t={t} /></It>
      <It on={lvl >= 5} x={195} y={588}><Piece n="rug" t={t} /></It>
    </>
  );
});

export const Room = memo(function Room() {
  const q = useStore(), lvl = levelOf(q), scr = q.scr, kind = themeOf(scr, q.met, q.pet), t = THEMES[kind];
  const cam = CAM[scr === 'name' ? 'up' : ALONG[scr] ?? 'home'], boxOn = !(q.met || scr === 'loading' || scr === 'intro' || LEVEL[scr] === undefined);
  const view = `view_${kind === 'empty' ? 'woolby' : kind}` as PicName, dimmed = DIM[scr] ?? 0;
  const at = [cam[0], cam[1] * (cam === CAM.desk ? DH / 844 : 1)];
  return (
    <View pointerEvents="none" style={FILL}>
      <Animated.View style={[FILL, { transformOrigin: 'top left', transform: [{ translateX: at[0] * k }, { translateY: at[1] * k }, { scale: cam[2] }] }, ease('transform', 950, [0.45, 0.05, 0.2, 1])]}>
        <Piece n="wall" t={t} />
        <It on={lvl >= 3} x={197} y={430}><Piece n="stripe" t={t} /></It>
        <It on={lvl >= 1} x={195} y={520}><Piece n="light" t={t} /></It>
        <Piece n="floor" t={t} />
        <Fades on={lvl === 0} ms={1100}><Piece n="wall" t={dullTheme} /><Piece n="floor" t={dullTheme} /></Fades>
        <Piece n="skirt" t={t} />
        <Fades on={lvl === 0} ms={1100}><View style={[s({ position: 'absolute', left: -80, top: 418, width: 550, height: 17 }), { backgroundColor: 'rgba(0,0,0,.28)' }]} /></Fades>
        <Furniture t={t} lvl={lvl} view={view} />
        <It on={boxOn} x={195} y={551}>{!q.met && <Box lvl={Math.min(lvl, 5)} opening={scr === 'open'} />}</It>
        <Piece n="desk" t={t} /><Fades on={lvl === 0} ms={1100}><Piece n="desk" t={dullTheme} /></Fades>
      </Animated.View>
      <Animated.View style={[FILL, { width: DW * k, backgroundColor: '#1C0E24', opacity: dimmed }, ease('opacity', 900)]} />
    </View>
  );
});
