import React from 'react';
import { View, type ViewStyle } from 'react-native';
import Animated from 'react-native-reanimated';
import { ease } from '../anim';
import { Pic } from '../art/Pic';
import { DH, DW, k, s, shadow } from '../scale';
import { bringBack, forget, go, planOk, retry, say, set, to, useStore, you, type Screen } from '../store';
import { FRIEND, MEMORIES } from '../words';
import { CREAM, INK, PAPER, SOFT } from '../theme';
import { B, Card, Friend, H1, Move, Nav, Note, P, Pill, Press, Row, Strong, Title, Wall, useTheme } from '../ui';
import { Wood } from './Daily';

export function You() {
  const q = useStore(), th = useTheme(), nm = FRIEND[q.pet], said = q.say.trim();
  const rows: [string, string, Screen][] = [[`Your friend: ${nm}`, 'Visit the others, or swap', 'choose'], [`What ${nm} remembers`, 'See it, or make it forget', 'mem'], ['Saying hello', q.hello ? ['In the morning', 'At lunch', 'In the evening'][q.tm] : 'Switched off', 'checkins'], ['Your name and how it sounds', `${you(q)}${said ? `, “${said}”` : ''}`, 'name'], ['Price', 'Talking is free', 'plan'], ['Without internet', 'What still works', 'offline'], ['Talk to a person', 'Numbers and people you trust', 'help']];
  return (
    <>
      <Wood id="wood2" /><Wall h={236} id="wyou" />
      <View style={[s({ position: 'absolute', left: 20, top: 74, width: 202, paddingVertical: 14, paddingHorizontal: 16, borderRadius: 20 }), { backgroundColor: '#FFFDF7', boxShadow: [shadow(0, 6, 14, 'rgba(0,0,0,.16)')] }]}><H1 size={28}>{q.name.trim() || 'You'}</H1>{!!said && <P size={15} style={{ marginTop: 4 * k }}>{`said “${said}”`}</P>}</View>
      <Friend w={196} mood="listen" at={{ left: 190, top: 46 }} />
      <View style={[s({ position: 'absolute', left: 14, right: 14, top: 226, borderRadius: 18 }), { backgroundColor: PAPER, boxShadow: [shadow(0, 6, 0, th.ed)] }]}>
        {rows.map(([a, b, on], i) => <Press key={on} onPress={go(on)} label={`${a}. ${b}`} style={[s({ minHeight: i ? 62 : 60, paddingTop: 7, paddingRight: 14, paddingBottom: 7, paddingLeft: 16, gap: 10, borderTopWidth: i ? 2 : 0 }), { borderColor: '#EFE2C8', flexDirection: 'row', alignItems: 'center' }]}><View style={{ flex: 1, gap: 2 * k }}><P bold size={17} lh={1.2}>{a}</P><P size={15} lh={1.25} color={SOFT}>{b}</P></View><Pic n="go" w={18} c={INK} /></Press>)}
      </View>
      <Nav cur="you" />
    </>
  );
}

function Sub({ title, children, foot }: { title: string; children: React.ReactNode; foot?: React.ReactNode }) {
  const q = useStore();
  return <View style={{ width: DW * k, height: DH * k, backgroundColor: PAPER }}>{children}<Title on={() => to(q.back)}>{title}</Title>{foot && <View style={s({ position: 'absolute', left: 24, right: 24, bottom: 28, gap: 12 })}>{foot}</View>}</View>;
}
const at = (top: number, more = {}): ViewStyle => s({ position: 'absolute', left: 24, right: 24, top, ...more });
const Bullets = ({ items, size, lh }: { items: string[]; size: number; lh: number }) => <View>{items.map((t) => <Row key={t}><P size={size} lh={lh} style={{ width: 20 * k, textAlign: 'center', transform: [{ scale: 1.5 }] }}>•</P><P size={size} lh={lh} style={{ flex: 1 }}>{t}</P></Row>)}</View>;

export function Remembers() {
  const q = useStore(), nm = FRIEND[q.pet];
  return (
    <Sub title={`What ${nm} remembers`} foot={<Note><P><Strong>This stays between you. </Strong>Never sold, and never used for adverts.</P></Note>}>
      <Friend w={168} mood="remember" at={{ left: 111, top: 100 }} />
      <View style={at(268)}>
        {MEMORIES.map((t, i) => {
          const gone = q.gone.includes(i);
          return <Animated.View key={t} pointerEvents={gone ? 'none' : 'auto'} accessibilityElementsHidden={gone} style={[{ height: gone ? 0 : 58 * k, opacity: gone ? 0 : 1, overflow: 'hidden' }, ease(['height', 'opacity'], [400, 250])]}><Row style={[s({ height: 58, gap: 10, borderBottomWidth: 2 }), { alignItems: 'center', borderColor: '#EFE2C8' }]}><P size={17} lh={1.3} style={{ flex: 1 }}>{t}</P><B t="Forget" on={() => forget(i)} kind="txt" pad={4} color="#A8302A" /></Row></Animated.View>;
        })}
        {q.gone.length === MEMORIES.length && <P color={SOFT} style={{ textAlign: 'center', marginTop: 40 * k }}>{`${nm} is starting fresh.`}</P>}
      </View>
      {q.undo !== null && <Move key={q.undo} a="rise" style={[at(650, { paddingVertical: 4, paddingRight: 8, paddingLeft: 16, borderRadius: 14 }), { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: INK }]}><P color={CREAM}>Forgotten.</P><B t="Bring it back" on={bringBack} kind="txt" color={CREAM} /></Move>}
    </Sub>
  );
}
export function Hello() {
  const q = useStore(), th = useTheme(), nm = FRIEND[q.pet], n = you(q);
  const msg = [`Morning, ${n}. Big day. I’m around if you want me.`, `Hi ${n}. Have you eaten something nice?`, `Evening, ${n}. How did the interview go?`][q.tm];
  return (
    <Sub title="Saying hello" foot={<Note><P bold style={{ marginBottom: 6 * k }}>{`${nm} will never`}</P><Bullets size={16} lh={1.5} items={['say it misses you, or ask you to promise anything', 'keep messaging after two hellos you don’t answer', 'ask you to rate the app']} /></Note>}>
      <Friend w={176} mood={q.hello ? 'talk' : 'rest'} at={{ left: 107, top: 104 }} />
      <View style={at(280, { gap: 16 })}>
        <Row style={{ alignItems: 'center', gap: 14 * k }}><P bold size={18} lh={1.3} style={{ flex: 1 }}>{`Let ${nm} say hello first`}</P>
          <Press onPress={() => set({ hello: !q.hello })} role="switch" label="Let your friend say hello first" state={{ checked: q.hello }} style={s({ width: 64, height: 44, paddingVertical: 4 })}><Animated.View style={[s({ width: 64, height: 36, borderRadius: 12 }), { backgroundColor: q.hello ? th.pri : '#8D7A66' }, ease('backgroundColor', 300)]}><Animated.View style={[s({ position: 'absolute', left: 4, top: 4, width: 28, height: 28, borderRadius: 9 }), { backgroundColor: '#FFFDF5', boxShadow: [shadow(0, 2, 0, 'rgba(0,0,0,.25)')], transform: [{ translateX: q.hello ? 28 * k : 0 }] }, ease('transform', 350, [0.3, 1.3, 0.5, 1])]} /></Animated.View></Press></Row>
        <Row style={{ gap: 8 * k }}>{['Morning', 'Lunch', 'Evening'].map((t, i) => <Pill key={t} t={t} sel={q.tm === i} on={() => set({ tm: i })} />)}</Row>
        <View><P bold size={15} color={SOFT} style={{ marginBottom: 7 * k }}>It will look like this</P><Animated.View style={[s({ paddingVertical: 14, paddingHorizontal: 16, borderRadius: 18 }), { backgroundColor: th.sg2, opacity: q.hello ? 1 : 0.45 }, ease('opacity', 300)]}><P bold size={15}>{nm}</P><P size={17} lh={1.35} style={{ marginTop: 3 * k }}>{msg}</P></Animated.View></View>
      </View>
    </Sub>
  );
}
export function Price() {
  const q = useStore(), th = useTheme(), nm = FRIEND[q.pet];
  const card = (i: number, t: string, price: string, lines: string) => <Card sel={q.plan === i} on={() => set({ plan: i })} label={`${t}, ${price}`} th={th} style={[s({ paddingVertical: 16, paddingHorizontal: 18, borderRadius: 20, borderWidth: 3 }), { alignItems: 'stretch' }]}><Row style={{ justifyContent: 'space-between', alignItems: 'baseline', gap: 10 * k }}><H1 size={22}>{t}</H1><P bold>{price}</P></Row><P lh={1.5} style={{ marginTop: 8 * k }}>{lines}</P></Card>;
  return (
    <Sub title="Talking is free" foot={<B t={q.plan ? 'Add the extras' : 'Stay on free'} on={planOk} />}>
      <Friend w={150} mood="rest" at={{ left: 120, top: 612 }} />
      <View style={at(116, { gap: 14 })}>
        <P size={17}>{`As long as you like, as often as you like. ${nm} will never stop you mid-sentence to talk about money.`}</P>
        {card(0, 'Everyone', 'Free', 'Calls and writing, with no limit\nYour diary and the jar\nAll three friends')}{card(1, 'Extras', '[YOUR PRICE] / month', 'New rooms and outfits\nYour diary as a printed book\nHelps keep talking free for everyone')}
        <P size={15} color={SOFT}>One price. No coins, no adverts, no surprise boxes. Stop any time with one tap.</P>
      </View>
    </Sub>
  );
}
export function Person() {
  const q = useStore(), nm = FRIEND[q.pet];
  return (
    <Sub title="You deserve a person too" foot={<Note><P>{`${nm} is an app. It cares how it talks to you, but it can’t call for help on its own.`}</P></Note>}>
      <Friend w={250} mood="comfort" sit={false} at={{ left: 70, top: 112 }} />
      <View style={at(358, { gap: 12 })}>
        <P size={18}>If things feel too heavy, or you’re not safe, please talk to someone who can be there with you.</P>
        <B t="Call [LOCAL HELPLINE]" icon="call" kind="red" h={58} on={() => say('In the real app, this opens your phone.')} /><B t="Message someone I trust" kind="sec" on={() => say('In the real app, this opens your messages.')} /><B t={`Back to ${nm}`} kind="sec" on={() => to(q.back)} />
      </View>
    </Sub>
  );
}
export function Offline() {
  const q = useStore(), th = useTheme(), nm = FRIEND[q.pet];
  return (
    <Sub title="No internet right now" foot={<><B t={['Try again', 'Looking for a connection', 'Back online. Go to my room'][q.off]} on={retry} /><B t="Write something" on={go('write')} kind="sec" /></>}>
      <View style={[s({ position: 'absolute', left: 0, right: 0, top: 116, height: 270 }), { overflow: 'hidden' }]}>
        <Wall h={270} id="woff" /><View style={[s({ position: 'absolute', left: 0, right: 0, bottom: 0, height: 66, borderTopWidth: 10 }), { backgroundColor: th.f2, borderColor: CREAM }]} />
        <Animated.View pointerEvents="none" style={[{ position: 'absolute', left: 0, right: 0, top: 0, bottom: 0, backgroundColor: 'rgba(28,14,36,.5)', opacity: q.off === 2 ? 0 : 1 }, ease('opacity', 380)]} />
        <Friend w={250} mood={q.off === 2 ? 'talk' : 'sleepy'} at={{ left: 70, top: 34 }} />
      </View>
      <View style={at(412, { gap: 10 })}><P size={18}>{`${nm} is having a nap until you’re back online. Nothing is lost.`}</P><Bullets size={17} lh={1.6} items={['You can still write in your notebook', 'You can read your whole diary', 'You can drop a note in the jar']} /></View>
    </Sub>
  );
}
