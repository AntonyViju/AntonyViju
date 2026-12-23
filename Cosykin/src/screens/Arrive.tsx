import React from 'react';
import { View } from 'react-native';
import Svg, { Defs, RadialGradient, Rect, Stop, Path } from 'react-native-svg';
import Animated from 'react-native-reanimated';
import { anim, ease } from '../anim';
import { Pic } from '../art/Pic';
import type { PicName } from '../art/pics';
import { k, s, shadow, topGap } from '../scale';
import { fromAbout, go, hear, set, to, useStore, dictate, meet, on as picked, toggle, birthday, tooYoung, closeWheel } from '../store';
import { ASK, HEAD, P1, P2, P3, QUESTIONS, WHEEL, type Q } from '../words';
import { CREAM, INK, SAND, SOFT, type Kind } from '../theme';
import { B, Card, Fade, Field, FILL, Friend, H1, Joint, Label, Move, P, Pill, Press, Round, Row, Sheet, Sign, Wave, fieldBox, useTheme } from '../ui';
import { Wheel } from '../Wheel';

export const Planks = () => <View style={[FILL, { backgroundColor: '#1F5E63' }]}><Pic n="house" w={390} /></View>;

const Curtain = ({ side }: { side: 'left' | 'right' }) => (
  <Move a="curtain" style={[s({ position: 'absolute', [side]: -6, top: -4, width: 26, height: 360 }), { transformOrigin: side === 'left' ? 'top left' : 'top right', overflow: 'hidden', borderBottomRightRadius: side === 'left' ? 26 * k : 0, borderBottomLeftRadius: side === 'right' ? 26 * k : 0 }]}>
    <Row style={{ flex: 1 }}>{[0, 1, 2].map((i) => <View key={i} style={{ width: 9 * k, backgroundColor: i % 2 ? '#B83A62' : '#DB4F78' }} />)}</Row>
  </Move>
);
export function Welcome() {
  const q = useStore(), wm = ([['happy', 'rest', 'talk'], ['talk', 'happy', 'rest'], ['rest', 'talk', 'happy']] as const)[q.beat % 3];
  return (
    <>
      <Planks />
      <Sign bg="#FFE1CF" fr={CREAM}><Pic n="word" w={142} style={{ marginTop: -1 * k }} /></Sign>
      <View style={[s({ position: 'absolute', left: 22, top: 116 + topGap * 0.6, width: 346, height: 352, borderRadius: 26 }), { boxShadow: [shadow(0, 8, 0, 'rgba(0,0,0,.2)')] }]}>
        <View style={[s({ width: 346, height: 352, borderRadius: 26, borderWidth: 11 }), { borderColor: CREAM, overflow: 'hidden' }]}>
          <Fade id="glass" a="#FFD98A" b="#F6B95E" w={324} h={330} />
          <View style={[s({ position: 'absolute', left: 0, right: 0, bottom: 0, height: 83, borderTopWidth: 9 }), { backgroundColor: '#B97C55', borderColor: CREAM }]} />
          <Pic n="bunting" w={324} style={s({ position: 'absolute', left: 0, top: 26 })} />
          <Friend w={172} mood={wm[0]} kind="capling" sit={false} at={{ left: 2, top: 150 }} /><Friend w={172} mood={wm[2]} kind="woolby" sit={false} at={{ left: 150, top: 150 }} /><Friend w={180} mood={wm[1]} kind="dozzo" sit={false} at={{ left: 72, top: 162 }} />
          <Curtain side="left" /><Curtain side="right" />
        </View>
      </View>
      <Pic n="flowers" w={348} style={s({ position: 'absolute', left: 21, top: 446 + topGap * 0.6 })} />
      <View style={s({ position: 'absolute', left: 24, right: 24, top: 517 + topGap * 0.4 })}><H1 size={28} color={CREAM} center>A friend who listens, and remembers.</H1><P color={CREAM} style={{ marginTop: 6 * k, textAlign: 'center' }}>Talk or write about your day. Talking is free, with no message limit.</P></View>
      {!q.sign ? (
        <Move key="start" a="rise" style={s({ position: 'absolute', left: 24, right: 24, bottom: 24, gap: 10 })}><B t="Get started" on={() => set({ sign: true })} kind="sec" size={18} /><B t="I already have a room" on={() => set({ sign: true })} kind="txt" color={CREAM} /></Move>
      ) : (
        <Move key="sign" a="rise" style={s({ position: 'absolute', left: 24, right: 24, bottom: 22, gap: 10 })}><B t="Continue with Apple" on={go('loading')} kind="black" h={50} /><B t="Continue with Google" on={go('loading')} kind="sec" h={50} /><B t="Use my email" on={go('loading')} kind="sec" h={50} /></Move>
      )}
    </>
  );
}

// The cosy house waking up: the drawing is 744 x 1030 inside a 210 x 291 space.
export function House() {
  const Z = 210 / 744, L = (n: PicName) => <Pic n={n} w={210} style={{ position: 'absolute', left: 0, top: 0 }} />;
  const pt = (x: number, y: number) => ({ x: (x - 140) * Z, y: (y - 30) * Z }), hat = pt(512, 604 + 1.1 * (470 - 512) - 1.1 * 2.92 * 10);
  const eye = (i: 0 | 1) => pt(512 + 1.1 * ((i ? 618 : 406) + 14 - 512), 604 + 1.1 * (646 - 26 - 512));
  return (
    <View style={s({ width: 210, height: 291 })}>
      <Move a="glow" style={s({ position: 'absolute', left: -45, top: -10, width: 300, height: 300 })}><Svg width="100%" height="100%" viewBox="0 0 300 300"><Defs><RadialGradient id="lampglow" cx="150" cy="150" r="212" gradientUnits="userSpaceOnUse"><Stop offset="0" stopColor="#FFD678" stopOpacity={0.75} /><Stop offset="0.68" stopColor="#FFD678" stopOpacity={0} /></RadialGradient></Defs><Rect width={300} height={300} rx={150} fill="url(#lampglow)" /></Svg></Move>
      {L('hBody')}
      {([0, 1] as const).map((i) => <React.Fragment key={i}><Move a="lit" delay={i ? 1000 : 550} style={{ position: 'absolute', left: 0, top: 0 }}>{L(i ? 'hLight2' : 'hLight1')}</Move><Joint {...eye(i)} style={anim('pop', i ? 1150 : 700)}>{L(i ? 'hShine2' : 'hShine1')}</Joint></React.Fragment>)}
      <Move a="lit" delay={1350} style={{ position: 'absolute', left: 0, top: 0 }}>{L('hSmile')}</Move>
      <Move a="wake" style={{ position: 'absolute', left: 0, top: 0 }}>{L('hDark')}</Move>
      <Joint {...hat} style={anim('hat')}>{L('hHat')}<Move a="wake" style={{ position: 'absolute', left: 0, top: 0 }}>{L('hHatDark')}</Move></Joint>
    </View>
  );
}

export function Loading() {
  return (
    <>
      <View style={s({ position: 'absolute', left: 90, top: 188 })}><House /></View>
      <View style={[s({ position: 'absolute', left: 32, right: 32, top: 510, gap: 12 }), { alignItems: 'center' }]}>
        <H1 size={27} color={CREAM} center>Switching on the lights</H1><P color={CREAM}>This takes about two seconds.</P>
        <View style={[s({ width: 200, height: 10, borderRadius: 5 }), { backgroundColor: 'rgba(255,248,236,.25)', overflow: 'hidden' }]}><Move a="load" style={[s({ width: 200, height: 10, borderRadius: 5 }), { backgroundColor: '#FFD36B', transformOrigin: 'left' }]} /></View>
      </View>
      <B t="Too slow? Go in now" on={go('intro')} kind="txt" color={CREAM} style={s({ position: 'absolute', left: 24, right: 24, bottom: 28 })} />
    </>
  );
}

const HELLO: { kind: Kind; y: number; left: boolean; bg: string; t: string }[] = [
  { kind: 'capling', y: 62, left: true, bg: '#FFE1CF', t: 'Hello! I’m Capling.' }, { kind: 'dozzo', y: 272, left: false, bg: '#DDE1FF', t: 'I’m Dozzo. We’re all good listeners.' }, { kind: 'woolby', y: 482, left: true, bg: '#D5F2EA', t: 'And I’m Woolby. One of us will be your friend.' }];
export function Intro() {
  const q = useStore();
  return (
    <>
      {HELLO.map((h, i) => {
        const awake = q.lines > i, mood = q.lines === i + 1 ? 'talk' : awake ? 'rest' : 'sleepy';
        return (
          <React.Fragment key={h.kind}>
            <View style={[s({ position: 'absolute', width: 190, top: h.y + 154, height: 14, borderRadius: 4 }), h.left ? { left: 0 } : { right: 0 }, { backgroundColor: '#B0714B' }]} />
            <Animated.View style={[s({ position: 'absolute', left: h.left ? 8 : 212, top: h.y }), { opacity: awake ? 1 : 0.42 }, ease('opacity', 380)]}><Friend w={170} mood={mood} kind={h.kind} at={{ position: 'relative' }} /></Animated.View>
            <Animated.View style={[s({ position: 'absolute', left: h.left ? 176 : 18, right: h.left ? 18 : 176, top: h.y + 36, paddingTop: 14, paddingHorizontal: 16, paddingBottom: 15, borderRadius: 22 }), { backgroundColor: h.bg, opacity: awake ? 1 : 0, transform: [{ translateY: awake ? 0 : 12 * k }] }, ease(['opacity', 'transform'], [900, 900], ['ease', [0.22, 0.8, 0.3, 1]])]}><H1 size={21} lh={1.25}>{h.t}</H1></Animated.View>
          </React.Fragment>
        );
      })}
      <B t="Nice to meet you" on={go('box')} kind="sec" style={s({ position: 'absolute', left: 24, right: 24, bottom: 32 })} />
    </>
  );
}

export function EmptyRoom() {
  return (
    <Sheet top={362} style={s({ paddingTop: 28, paddingHorizontal: 24, paddingBottom: 24, gap: 14 })}>
      <H1 size={27}>This will be your room</H1><P>It’s empty for now. Every answer you give adds something to it.</P><P>And someone is waiting in that box. When the room is ready, you can open it.</P><P color={SOFT}>It takes about a minute. Skip anything you like, except your age.</P>
      <B t="Start with the lights" on={go('name')} style={{ marginTop: 'auto' }} />
    </Sheet>
  );
}

function Step({ n, back, skip, title, children, button, on, chip, gap = 12, plain }: { n: number; back: () => void; skip?: () => void; title: string; children: React.ReactNode; button: string; on: () => void; chip?: string; gap?: number; plain?: boolean }) {
  const th = useTheme();
  return (
    <>
      {chip && <Move a="chip" pointerEvents="none" style={[s({ position: 'absolute', left: 0, right: 0, top: 54 + topGap * 0.7 }), { alignItems: 'center' }]}><View style={[s({ paddingVertical: 8, paddingHorizontal: 14, borderRadius: 12 }), { backgroundColor: CREAM, boxShadow: [shadow(0, 2, 0, 'rgba(0,0,0,.2)')] }]}><P bold size={15} lh={1.2}>{chip}</P></View></Move>}
      <Sheet top={362} style={s({ paddingTop: 14, paddingHorizontal: 20, paddingBottom: 24, gap })}>
        <Row style={[s({ height: 44, marginHorizontal: -8 }), { alignItems: 'center' }]}>
          <Round icon="back" on={back} label="Back" plain />
          <View accessible accessibilityLabel={plain ? '' : `Step ${n} of 7`} style={{ flex: 1, alignItems: 'center', gap: 6 * k }}>{!plain && <><Row style={{ gap: 5 * k }}>{[0, 1, 2, 3, 4, 5, 6].map((j) => <View key={j} style={[s({ width: 18, height: 8, borderRadius: 3 }), { backgroundColor: j < n ? th.pri : '#E2D2B4' }]} />)}</Row><P size={14} lh={1.1}>{`${n} of 7`}</P></>}</View>
          {skip ? <B t="Skip" on={skip} kind="txt" pad={8} /> : <View style={{ width: 47 * k }} />}
        </Row>
        <H1 size={23}>{title}</H1>{children}
        <B t={button} on={on} style={{ marginTop: 'auto' }} />
      </Sheet>
    </>
  );
}
const Group = ({ children, gap = 7 }: { children: React.ReactNode; gap?: number }) => <View style={{ gap: gap * k }}>{children}</View>;
const Small = ({ children }: { children: string }) => <P size={15} color={SOFT}>{children}</P>;

export function Name() {
  const q = useStore(), done = () => to(q.met ? 'you' : 'about');
  return (
    <Step n={1} plain={q.met} back={() => to(q.met ? 'you' : 'box')} skip={q.met ? undefined : go('about')} title="What should your friend call you?" button={q.met ? 'Save' : 'Turn on the light'} on={done}>
      <Group><Label>Your name</Label><Field label="Your name" value={q.name} onChangeText={(name) => set({ name })} placeholder="Maya" autoComplete="given-name" maxLength={24} /></Group>
      <Group><Label>How do you say it?</Label><Row style={{ gap: 10 * k }}><Field label="How do you say it?" value={q.say} onChangeText={(say) => set({ say })} placeholder="MY-uh" autoCorrect={false} autoCapitalize="none" maxLength={30} style={{ flex: 1, minWidth: 0 }} /><B t="Hear it" on={hear} kind="sec" h={52} style={{ width: 104 * k }}>{q.hear ? <Wave n={5} c={INK} /> : undefined}</B></Row><Small>Write it how it sounds. We’ll get it right every time.</Small></Group>
    </Step>
  );
}
export function About() {
  const q = useStore();
  return (
    <>
      <Step n={2} back={go('name')} title="A little about you" button="Put in a window" on={fromAbout} chip="The light is on">
        <Group><Label>When’s your birthday?</Label><Press onPress={() => set({ wheel: true })} label={`Birthday, ${birthday(q)}`} style={[fieldBox as object, { justifyContent: 'center' }]}><P size={18} lh={1.2}>{birthday(q)}</P></Press><Small>{tooYoung(q) ? 'Sorry, Cosykin is for people aged 16 and over.' : 'So we can check your age, and wish you a happy one.'}</Small></Group>
        <Group gap={8}><Label>How should your friend talk about you?</Label><Row style={{ gap: 8 * k, flexWrap: 'wrap' }}>{['She', 'He', 'They', 'Just my name'].map((t, i) => <Pill key={t} t={t} sel={q.pron === i} on={() => set({ pron: i })} />)}</Row></Group>
      </Step>
      {q.wheel && (
        <>
          <Move a="fadeIn" style={[FILL, { backgroundColor: 'rgba(42,20,32,.45)' }]}><Press onPress={closeWheel} label="Close" style={{ flex: 1 }} /></Move>
          <Sheet plain style={s({ paddingTop: 20, paddingHorizontal: 20, paddingBottom: 26, gap: 12 })}>
            <H1 size={23} center>Your birthday</H1>
            <View style={{ flexDirection: 'row', justifyContent: 'center', gap: 6 * k }}>
              <View style={[s({ position: 'absolute', left: 10, right: 10, top: 88, height: 44, borderRadius: 12 }), { backgroundColor: SAND }]} />
              <Wheel label="Day" items={WHEEL.bd} value={q.bd} on={(bd) => set({ bd })} w={70} /><Wheel label="Month" items={WHEEL.bm} value={q.bm} on={(bm) => set({ bm })} w={140} /><Wheel label="Year" items={WHEEL.by} value={q.by} on={(by) => set({ by })} w={96} />
            </View>
            <B t="Done" on={closeWheel} />
          </Sheet>
        </>
      )}
    </>
  );
}

export function Question({ q: id }: { q: Q }) {
  const q = useStore(), th = useTheme(), a = ASK[id];
  return (
    <Step n={a.n} back={go(a.back)} skip={go(a.next)} title={a.title} button={a.button} on={go(a.next)} chip={a.chip} gap={8}>
      <View style={[s({ gap: 10 }), { flexDirection: 'row', flexWrap: 'wrap' }]}>
        {a.options.map((o, j) => {
          const key = id + 'abcd'[j], yes = picked(key, q);
          return (
            <Card key={key} sel={yes} on={() => toggle(key, j)} label={o} th={th} style={s({ width: 170, height: 108, borderRadius: 18, borderWidth: 3, gap: 8, paddingHorizontal: 8 })}>
              <Pic n={`a${id[1]}${'abcd'[j]}` as PicName} w={50} /><P bold lh={1.15} style={{ textAlign: 'center' }}>{o}</P>
              <Animated.View style={[s({ position: 'absolute', right: 8, top: 8, width: 24, height: 24, borderRadius: 8 }), { backgroundColor: th.pri, alignItems: 'center', justifyContent: 'center', opacity: yes ? 1 : 0, transform: [{ scale: yes ? 1 : 0.3 }] }, ease(['opacity', 'transform'], [200, 400], ['ease', [0.25, 1.7, 0.45, 1]], 140)]}><Pic n="tick" w={16} c="#fff" /></Animated.View>
            </Card>
          );
        })}
      </View>
    </Step>
  );
}

const cap = (t: string) => (t ? t[0].toUpperCase() + t.slice(1) + '.' : '');
export function Portrait() {
  const q = useStore(), f = QUESTIONS.map((x) => [0, 1, 2, 3].find((i) => picked(x + 'abcd'[i], q)));
  const lead = [f[0] !== undefined && P1[f[0]], f[1] !== undefined && P2[f[1]]].filter(Boolean).join(', and ');
  const text = (cap(lead) + (f[2] !== undefined ? ` You’d like ${P3[f[2]]}.` : '')).trim() || 'You skipped the questions, and that’s fine. Your friend will get to know you as you talk.';
  const tags = f.flatMap((i, j) => (i === undefined ? [] : [ASK[QUESTIONS[j]].options[i]]));
  return (
    <>
      <Move a="drop" pointerEvents="none" style={[s({ position: 'absolute', left: 118, top: 36 + topGap * 1.5, width: 154, height: 106, borderWidth: 9, borderRadius: 10, gap: 4 }), { transformOrigin: ['50%', -30 * k, 0], borderColor: '#8A4E30', backgroundColor: '#FFFDF5', boxShadow: [shadow(0, 6, 10, 'rgba(0,0,0,.22)')], flexDirection: 'row', alignItems: 'center', justifyContent: 'center' }]}>
        {f.map((i, j) => i !== undefined && <Pic key={j} n={`a${j + 1}${'abcd'[i]}` as PicName} w={42} />)}
      </Move>
      <Sheet top={362} style={s({ paddingTop: 26, paddingHorizontal: 24, paddingBottom: 18, gap: 12 })}>
        <P bold size={15} color={SOFT}>A first guess about you</P><H1 size={27}>{f[1] === undefined ? 'Someone still working it out' : HEAD[f[1]]}</H1><P>{text}</P>
        <Row style={{ gap: 8 * k, flexWrap: 'wrap' }}>{tags.map((t) => <View key={t} style={[s({ paddingTop: 8, paddingHorizontal: 13, paddingBottom: 9, borderRadius: 10 }), { backgroundColor: SAND }]}><P bold size={15} lh={1.2}>{t}</P></View>)}</Row>
        <P size={15} color={SOFT}>It’s only from three answers. You can change it whenever you like.</P>
        <View style={{ marginTop: 'auto', gap: 6 * k }}><B t="That’s about right" on={go('days')} /><B t="Not quite, let me change it" on={go('q1')} kind="txt" /></View>
      </Sheet>
    </>
  );
}

export function Days() {
  const q = useStore();
  return (
    <Step n={6} back={go('portrait')} skip={go('note')} title="What are your days like?" button="Next" on={go('note')}>
      <Group gap={8}><Label>What fills most of them?</Label><Row style={{ gap: 8 * k, flexWrap: 'wrap' }}>{['Studying', 'Working', 'Looking after someone', 'In between things'].map((t, i) => <Pill key={t} t={t} sel={q.days === i} on={() => set({ days: i })} />)}</Row></Group>
      <Group><Label>What’s been on your mind?</Label><Field label="What’s been on your mind?" value={q.mind} onChangeText={(mind) => set({ mind })} placeholder="An interview on Wednesday" /></Group>
    </Step>
  );
}
export function LastThing() {
  const q = useStore(), th = useTheme();
  return (
    <Step n={7} back={go('days')} skip={go('open')} title="Anything your friend should know first?" button="Open the box" on={go('open')}>
      <View style={{ gap: 7 * k }}><Label>Write it, or say it out loud</Label><Field label="Anything your friend should know first?" multiline value={q.note} onChangeText={(note) => set({ note })} placeholder="I keep going over my answers in my head, mostly at night." style={s({ height: 124, paddingRight: 64 })} />
        <Round icon="mic" on={dictate} label="Say it out loud" color={CREAM} style={[s({ position: 'absolute', right: 8, bottom: 8, width: 48, height: 48 }), { backgroundColor: th.pri }]}>{q.rec ? <Wave n={4} c={CREAM} /> : undefined}</Round></View>
      <Small>Only your friend reads this. You can make it forget.</Small>
    </Step>
  );
}
export function Opening() {
  return <><View style={s({ position: 'absolute', left: 24, right: 24, top: 600 })}><H1 size={34} color={CREAM} center>Here we go</H1></View><B t="Skip" on={meet} kind="txt" color={CREAM} style={s({ position: 'absolute', left: 24, right: 24, bottom: 28 })} /></>;
}
export function Flash() {
  const q = useStore(), a = q.scr === 'open' ? 'flash' : q.prev === 'open' && q.scr === 'choose' ? 'flashEnd' : null;
  if (!a) return null;
  return <Move key={a} a={a} pointerEvents="none" style={s({ position: 'absolute', left: -405, top: -208, width: 1200, height: 1200 })}><Svg width="100%" height="100%" viewBox="0 0 1200 1200"><Defs><RadialGradient id="burst" cx="600" cy="600" r="600" gradientUnits="userSpaceOnUse"><Stop offset="0" stopColor="#FFFBEA" /><Stop offset="0.52" stopColor="#FFFBEA" /><Stop offset="0.74" stopColor="#FFF0C4" stopOpacity={0.85} /><Stop offset="1" stopColor="#FFF0C4" stopOpacity={0} /></RadialGradient></Defs><Path d="M0 600A600 600 0 1 1 1200 600A600 600 0 1 1 0 600Z" fill="url(#burst)" /></Svg></Move>;
}
