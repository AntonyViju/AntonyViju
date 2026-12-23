import React, { useMemo } from 'react';
import { Pressable, View } from 'react-native';
import Svg, { Defs, RadialGradient, Rect, Stop } from 'react-native-svg';
import Animated from 'react-native-reanimated';
import { ease } from '../anim';
import { Pic } from '../art/Pic';
import { k, s, shadow, topGap } from '../scale';
import { choose, go, hear, on as picked, to, useStore, wakeUp } from '../store';
import { FRIEND, FIT, KIND_OF, ASK, QUESTIONS, STORY, TAGLINE, TRAITS, WAKE_LINE } from '../words';
import { CREAM, KINDS, SAND, SOFT, THEMES } from '../theme';
import { B, Bubble, Friend, H1, Logo, Move, P, Press, Round, Row, Stripes, Strong, Wall, Wave, useTheme } from '../ui';
import { Pet } from '../pet/Pet';
import { Planks } from './Arrive';

const FLOOR = { capling: '#A8623C', dozzo: '#4C3B6C', woolby: '#B98250' };
const LOGO = { capling: 30 * 767 / 164, dozzo: 30 * 444 / 131, woolby: 30 * 521 / 169 };
export function Choose() {
  const q = useStore(), nm = FRIEND[q.pet];
  const why = useMemo(() => {
    if (q.met) return 'You can swap whenever you like. Your diary stays with you.';
    const tags = QUESTIONS.flatMap((x) => { const i = [0, 1, 2, 3].find((j) => picked(x + 'abcd'[j], q)); return i === undefined ? [] : [{ t: ASK[x].options[i], fits: KIND_OF[FIT[x][i]] === q.pet }]; });
    const hit = tags.filter((t) => t.fits).map((t) => t.t);
    return hit.length ? `A good match: you picked “${hit.join('” and “')}”.` : tags.length ? 'Not the closest match to your answers, but it’s your choice.' : 'Take your time. You can always swap later.';
  }, [q]);
  const pop = ease(['opacity', 'transform'], [380, 450], ['ease', [0.25, 1.45, 0.45, 1]]);
  return (
    <>
      <Planks />
      <View style={s({ position: 'absolute', left: q.met ? 62 : 20, right: 20, top: 48 + topGap * 0.4 })}><H1 size={q.met ? 23 : 25} color={CREAM} center>Tap a room to wake it up</H1><P color={CREAM} style={{ textAlign: 'center', marginTop: 5 * k }}>They’re all yours to visit. Who moves in?</P></View>
      {q.met && <Round icon="back" on={go('you')} label="Back" style={s({ position: 'absolute', left: 12, top: 44 + topGap * 0.4 })} />}
      {KINDS.map((kind, j) => {
        const me = kind === q.pet, t = THEMES[kind];
        return (
          <Pressable key={kind} onPress={() => wakeUp(kind)} accessibilityRole="button" accessibilityLabel={`Wake ${FRIEND[kind]}`} accessibilityState={{ selected: me }}
            style={[s({ position: 'absolute', left: 14, top: 128 + topGap * 0.3 + j * 176, width: 362, height: 168, borderWidth: 7, borderRadius: 18 }), { borderColor: CREAM, overflow: 'hidden' }]}>
            <View pointerEvents="none" style={{ flex: 1 }}>
              <Stripes id={`wall${kind}`} w={348} h={154} gap={16} pitch={34} a={t.w1} b={t.w2} st={t.wst} />
              <View style={[s({ position: 'absolute', left: 0, right: 0, bottom: 0, height: 46, borderTopWidth: 6 }), { backgroundColor: FLOOR[kind], borderColor: CREAM }]} />
              <Animated.View style={[s({ position: 'absolute', left: -10, top: -30, width: 210, height: 210 }), { opacity: me ? 1 : 0, transform: [{ scale: me ? 1 : 0.8 }] }, pop]}><Svg width="100%" height="100%" viewBox="0 0 210 210"><Defs><RadialGradient id={`halo${kind}`}><Stop offset="0" stopColor="#FFF7D6" stopOpacity={0.95} /><Stop offset="1" stopColor="#FFF7D6" stopOpacity={0} /></RadialGradient></Defs><Rect width={210} height={210} fill={`url(#halo${kind})`} /></Svg></Animated.View>
              <Pet kind={kind} mood={me ? (q.wake ? 'talk' : 'rest') : 'sleepy'} w={158} style={s({ position: 'absolute', left: 8, top: 2 })} />
              <Animated.View style={[{ position: 'absolute', left: 0, right: 0, top: 0, bottom: 0, backgroundColor: 'rgba(28,14,36,.58)', opacity: me ? 0 : 1 }, ease('opacity', 380)]} />
              <View style={[s({ position: 'absolute', left: 172, right: 10, top: 14, gap: 8 }), { alignItems: 'flex-start' }]}>
                <View style={[s({ paddingVertical: 7, paddingHorizontal: 11, borderRadius: 10 }), { backgroundColor: t.sg, boxShadow: [shadow(0, 2, 0, 'rgba(0,0,0,.22)')] }]}><Pic n={`logo_${kind}`} w={LOGO[kind]} /></View>
                <Animated.View style={[s({ paddingTop: 8, paddingHorizontal: 11, paddingBottom: 9, borderRadius: 14 }), { transformOrigin: 'top left', backgroundColor: '#FFFDF7', opacity: me ? 1 : 0, transform: [{ scale: me ? 1 : 0.8 }] }, pop]}><P bold size={15} lh={1.25}>{WAKE_LINE[kind]}</P></Animated.View>
              </View>
              <Animated.View style={[s({ position: 'absolute', left: 128, top: 10 }), { opacity: me ? 0 : 1, transform: [{ scale: me ? 0.8 : 1 }] }, pop]}><Move a="snooze"><H1 size={24} color={CREAM}>z z</H1></Move></Animated.View>
            </View>
          </Pressable>
        );
      })}
      <View style={[s({ position: 'absolute', left: 0, right: 0, bottom: 0, height: 186, paddingTop: 16, paddingHorizontal: 20, paddingBottom: 24, borderTopLeftRadius: 28, borderTopRightRadius: 28, gap: 10 }), { backgroundColor: '#FFFBF2' }]}>
        <P lh={1.35}><Strong>{TAGLINE[q.pet]}</Strong></P><P size={15} lh={1.35} color={SOFT}>{why}</P>
        <Row style={{ marginTop: 'auto', gap: 10 * k }}><B t={`About ${nm}`} on={go('details')} kind="sec" pad={8} style={{ flex: 1 }} /><B t={`Choose ${nm}`} on={choose} pad={8} style={{ flex: 1.15 }} /></Row>
      </View>
    </>
  );
}

const BARS: [string, string][] = [['Cheer', '#F2AE2E'], ['Calm', '#5561BE'], ['Courage', '#DB4F78'], ['Patience', '#2A9196'], ['Play', '#E8725A']];
export function Details() {
  const q = useStore(), th = useTheme(), nm = FRIEND[q.pet];
  return (
    <View style={{ flex: 1, backgroundColor: '#FFFBF2' }}>
      <Wall h={380} id="wdet" /><View style={[s({ position: 'absolute', left: 0, right: 0, top: 304, height: 110, borderTopWidth: 10 }), { backgroundColor: th.f2, borderColor: CREAM }]} />
      <Logo /><Round icon="close" on={() => to('choose', 'pop')} label="Close" style={s({ position: 'absolute', left: 16, top: 50 })} />
      <Friend w={262} mood={q.dm} at={{ left: 64, top: 120 }} />
      <View style={[s({ position: 'absolute', left: 0, right: 0, top: 368, bottom: 0, paddingTop: 20, paddingHorizontal: 22, paddingBottom: 24, borderTopLeftRadius: 28, borderTopRightRadius: 28, gap: 12 }), { backgroundColor: '#FFFBF2' }]}>
        <H1 size={24}>{STORY[q.pet][0]}</H1><P>{STORY[q.pet][1]}</P>
        <Row style={{ marginTop: 2 * k }}>{BARS.map(([t, c], i) => (
          <View key={t} accessible accessibilityLabel={`${t}, ${TRAITS[q.pet][i]} out of 100`} style={{ flex: 1, alignItems: 'center', gap: 7 * k }}>
            <View style={{ height: 98 * k, justifyContent: 'flex-end' }}><Move a="grow" delay={300 + i * 80} style={[s({ width: 34, height: TRAITS[q.pet][i], borderTopLeftRadius: 5, borderTopRightRadius: 5, borderBottomLeftRadius: 2, borderBottomRightRadius: 2 }), { backgroundColor: c, transformOrigin: 'bottom', overflow: 'hidden' }]}><View style={{ width: 7 * k, height: '100%', backgroundColor: 'rgba(0,0,0,.16)' }} /></Move></View>
            <View style={{ alignSelf: 'stretch', height: 7 * k, backgroundColor: '#B0714B' }} /><P size={14} lh={1.15}>{t}</P>
          </View>))}</Row>
        <Press onPress={hear} label="Play the voice" style={[s({ borderRadius: 16, paddingVertical: 10, paddingHorizontal: 14, minHeight: 62, gap: 12 }), { backgroundColor: SAND, flexDirection: 'row', alignItems: 'center' }]}>
          <View style={[s({ width: 62, height: 40, borderRadius: 12 }), { backgroundColor: th.pri, alignItems: 'center', justifyContent: 'center' }]}>{q.hear ? <Wave n={6} c={CREAM} /> : <P bold size={15} color={CREAM} lh={1.2}>Play</P>}</View>
          <P size={15} lh={1.3} style={{ flex: 1 }}><Strong>This is the voice you’ll keep.</Strong>{'\n'}The same one in every language.</P>
        </Press>
        <B t={`Choose ${nm}`} on={choose} style={{ marginTop: 'auto' }} />
      </View>
    </View>
  );
}

export function Phone({ w }: { w: number }) {
  const t = useTheme(), z = w / 140;
  return (
    <Move a="ringer" pointerEvents="none" style={{ width: w * k, height: 118 * z * k, transformOrigin: ['50%', '90%', 0] }}>
      <Pic n="phoneBody" w={w} t={t} style={{ position: 'absolute' }} />
      <Move a="handset" style={{ position: 'absolute', left: 0, top: 0, transformOrigin: ['50%', 43 * z * k, 0] }}><Pic n="handset" w={w} t={t} /></Move>
    </Move>
  );
}
export function Ring() {
  return (
    <>
      <Logo /><Bubble t="That’s me calling. Shall we talk?" /><Friend w={296} mood="happy" at={{ left: 47, top: 262 }} />
      <View style={s({ position: 'absolute', left: 110, top: 566 })}><Phone w={170} /></View>
      <View style={s({ position: 'absolute', left: 20, right: 20, bottom: 18, gap: 6 })}><P size={15} color={CREAM} style={{ textAlign: 'center' }}>It’s free, and there’s no time limit.</P><Row style={{ gap: 10 * k }}><B t="Write instead" on={go('write')} kind="sec" pad={8} style={{ flex: 1 }} /><B t="Answer" icon="call" on={go('call')} kind="gold" pad={8} style={{ flex: 1.15 }} /></Row></View>
    </>
  );
}
