import React, { useEffect, useRef, useState } from 'react';
import { ScrollView, View, type ViewStyle } from 'react-native';
import Animated, { SensorType, useAnimatedSensor } from 'react-native-reanimated';
import { ease, isStill } from '../anim';
import { Pic } from '../art/Pic';
import { DH, DW, k, s, shadow, spread, topGap } from '../scale';
import { callButton, dropIt, dropNote, editToday, fromJar, go, keepIt, openPage, openYesterday, poke, removePage, savePage, send, set, setPage, useStore, you } from '../store';
import { FRIEND, PAGES, PET, YOU } from '../words';
import { CREAM, INK, SAND, SOFT, THEMES, type Theme } from '../theme';
import { B, Bubble, Fade, Field, Friend, H1, Label, Logo, Move, Nav, P, Press, Round, Row, Sheet, Strong, Tag, Wall, Wave, useTheme } from '../ui';
import { Pet } from '../pet/Pet';

const Thing = ({ x, w, t, size, on, children }: { x: number; w: number; t: string; size: number; on: () => void; children: React.ReactNode }) => <Press onPress={on} label={t.replace('\n', ' ')} style={[s({ position: 'absolute', left: x, top: 594, width: w, height: 168, gap: 6 }), { alignItems: 'center' }]}>{children}<Tag t={t} size={size} /></Press>;
export function Home() {
  const q = useStore(), th = useTheme();
  const tilt = useAnimatedSensor(SensorType.GRAVITY, { interval: 16 });
  return (
    <>
      <Logo /><Bubble t={`Hi ${you(q)}. How did the interview go?`} />
      <Pet kind={q.pet} mood="rest" w={296} pokes={q.pokes} onPress={poke} gravity={tilt.sensor} style={s({ position: 'absolute', left: 34, top: 288 })} />
      <Press onPress={openYesterday} label="Read yesterday’s page" style={s({ position: 'absolute', left: 292, top: 268, width: 84, height: 100 })}><View style={{ position: 'absolute', left: 0, bottom: 0, width: 110 * k, alignItems: 'flex-start' }}><Tag t="Yesterday" size={14} /></View></Press>
      <Thing x={8} w={138} t="Talk" size={19} on={go('call')}><Pic n="phone" w={134} t={th} /></Thing>
      <Thing x={142} w={138} t="Write" size={19} on={go('write')}><Pic n="nb" w={134} t={th} /></Thing>
      <Thing x={276} w={112} t={'One good\nthing'} size={14} on={go('jar')}><Pic n="jar" w={86} t={th} /></Thing>
      <Nav cur="home" />
    </>
  );
}

const light: ViewStyle = { backgroundColor: CREAM, boxShadow: [shadow(0, 2, 0, 'rgba(0,0,0,.25)')] };
export function Call() {
  const q = useStore(), th = useTheme(), nm = FRIEND[q.pet], words = YOU[Math.min(q.turn, 2)].split(' ').slice(0, q.heard).join(' ');
  const c = ({
    talk: { mood: 'talk', label: `${nm} is talking`, head: 'Your turn is next', text: 'I’ll wait until you’ve finished.', btn: 'Let me jump in' },
    listen: { mood: 'listen', label: 'Listening', head: 'I heard', text: words || 'Take your time.', btn: 'I’ve finished, your turn' },
    think: { mood: 'remember', label: 'Thinking', head: 'I heard', text: words, btn: 'Wait, one more thing' },
    end: { mood: 'rest', label: 'Listening', head: 'Still here', text: 'Say more, or hang up whenever you like.', btn: 'I’m done for now' } } as const)[q.ph];
  return (
    <>
      <Row style={[s({ position: 'absolute', left: 16, right: 16, top: 50 + topGap * 0.6 }), { justifyContent: 'space-between' }]}>
        <View accessible accessibilityLiveRegion="polite" style={[s({ height: 44, paddingHorizontal: 14, borderRadius: 14, gap: 10 }), light, { flexDirection: 'row', alignItems: 'center' }]}>{(q.ph === 'listen' || q.ph === 'end') && <Wave n={5} c={th.pri} />}<P bold size={15} lh={1.2}>{c.label}</P></View>
        <Press onPress={go('help')} label="Talk to a person" style={[s({ height: 44, paddingHorizontal: 14, borderRadius: 14 }), light, { justifyContent: 'center' }]}><P bold size={15} lh={1.2}>Talk to a person</P></Press>
      </Row>
      <Bubble t={PET[q.turn].replace('{n}', you(q))} top={110} size={23} x={30} />
      <Friend w={326} mood={c.mood} at={{ left: 32, top: 262 }} />
      <View style={[s({ position: 'absolute', left: 16, right: 16, top: 584, minHeight: 92, paddingTop: 12, paddingHorizontal: 16, paddingBottom: 14, borderRadius: 20 }), { backgroundColor: '#FFFDF7', boxShadow: [shadow(0, 6, 14, 'rgba(0,0,0,.2)')] }]}>
        <P bold size={14} lh={1.2} color={SOFT}>{c.head}</P>
        <P size={18} lh={1.32} style={{ marginTop: 5 * k }}>{c.text}{q.ph === 'listen' && <Move a="caret" style={[s({ width: 3, height: 18, marginLeft: 4, borderRadius: 2 }), { backgroundColor: th.pri }]} />}</P>
      </View>
      <View style={s({ position: 'absolute', left: 16, right: 16, bottom: 28, gap: 12 })}><B t={c.btn} on={callButton} kind="gold" h={60} /><Row style={{ gap: 10 * k }}><B t="Write instead" on={go('write')} kind="sec" h={50} pad={8} style={{ flex: 1 }} /><B t="Hang up" icon="hang" on={go('after')} kind="red" h={50} pad={8} style={{ flex: 1 }} /></Row></View>
    </>
  );
}
export function AfterCall() {
  const q = useStore(), today = q.pages.find((p) => p.day === 'Today') ?? PAGES[0];
  return (
    <>
      <Friend w={270} mood="comfort" sit={false} at={{ left: 60, top: 74 }} />
      <Sheet top={352} style={s({ padding: 24, gap: 12 })}>
        <H1 size={27}>{`Good talking, ${you(q)}`}</H1><P>I wrote this down for your diary. Shall I keep it?</P>
        <View style={[s({ paddingVertical: 16, paddingHorizontal: 18, borderRadius: 16 }), { backgroundColor: '#FFFDF5', boxShadow: [spread(2, '#E5D5B7')] }]}><H1 size={18} lh={1.45}>{today.t}</H1></View>
        <View style={{ marginTop: 'auto', gap: 12 * k }}><B t="Keep it in my diary" on={keepIt} /><B t="Change the words first" on={editToday} kind="sec" /><B t="Don’t keep it" on={dropIt} kind="txt" /></View>
      </Sheet>
    </>
  );
}

// Notebook lines, one every 35 points.
const Lines = ({ from, to }: { from: number; to: number }) => <>{Array.from({ length: Math.max(0, Math.ceil((to - from) / 35)) }, (_, i) => <View key={i} pointerEvents="none" style={[s({ position: 'absolute', left: 0, right: 0, top: from + i * 35, height: 2 }), { backgroundColor: '#DCE5F4' }]} />)}</>;
export function Write() {
  const q = useStore(), th = useTheme(), ref = useRef<React.ComponentRef<typeof ScrollView>>(null), first = useRef(true), [h, setH] = useState(700);
  return (
    <>
      <Friend w={196} mood={q.typing ? 'remember' : 'listen'} at={{ left: 97, top: 40 }} />
      <Round icon="back" on={go('home')} label="Back to my room" style={s({ position: 'absolute', left: 16, top: 50 })} /><Round icon="call" w={24} on={go('call')} label="Talk instead" style={s({ position: 'absolute', right: 16, top: 50 })} />
      <Move a="up" style={{ position: 'absolute', left: 0, right: 0, top: 192 * k, bottom: 0 }}>
        <View style={[s({ position: 'absolute', left: 0, right: 0, top: 0, bottom: -400, borderTopLeftRadius: 26, borderTopRightRadius: 26 }), { backgroundColor: th.n2 }]} />
        <View style={[s({ position: 'absolute', left: 8, right: 8, top: 10, bottom: 0, borderTopLeftRadius: 20, borderTopRightRadius: 20 }), { backgroundColor: '#FFFDF5', overflow: 'hidden' }]}>
          <ScrollView ref={ref} style={{ position: 'absolute', left: 0, right: 0, top: 0, bottom: 92 * k }} contentContainerStyle={s({ paddingTop: 20, paddingHorizontal: 18, paddingBottom: 10, gap: 14, flexGrow: 1 })} showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled" keyboardDismissMode="interactive"
            onContentSizeChange={(_w, ch) => { setH(Math.max(700, ch / k + 40)); ref.current?.scrollToEnd({ animated: !first.current && !isStill() }); first.current = false; }}>
            <View pointerEvents="none" style={{ position: 'absolute', left: 0, right: 0, top: 0, bottom: 0, overflow: 'hidden' }}><Lines from={12} to={h} /></View>
            {q.msgs.map((m, i) => <Move key={i} a="rise" style={{ alignSelf: m.me ? 'flex-end' : 'flex-start', maxWidth: (m.me ? 310 : 282) * k }}><View style={[s({ borderRadius: 14, paddingHorizontal: m.me ? 14 : 0 }), m.me && { backgroundColor: th.sg2, transform: [{ rotate: i % 4 === 1 ? '-0.6deg' : '0.5deg' }] }]}><P size={18} lh={35 / 18}>{m.t}</P></View></Move>)}
            {q.typing && <Row style={[s({ gap: 6, height: 35 }), { alignItems: 'center' }]}>{[0, 1, 2].map((i) => <Move key={i} a="dots" delay={i * 150} style={[s({ width: 10, height: 10, borderRadius: 4 }), { backgroundColor: '#8A6A4E' }]} />)}</Row>}
          </ScrollView>
          <Row style={[s({ position: 'absolute', left: 0, right: 0, bottom: 0, height: 92, paddingTop: 12, paddingHorizontal: 12, paddingBottom: 28, gap: 8 }), { backgroundColor: '#F3E9D6' }]}>
            <Field label={`Write to ${FRIEND[q.pet]}`} placeholder="Write anything" value={q.draft} onChangeText={(draft) => set({ draft })} onSubmitEditing={send} returnKeyType="send" submitBehavior="submit" style={{ flex: 1, minWidth: 0 }} />
            <Press onPress={send} label="Send" style={[s({ width: 52, height: 52, borderRadius: 14 }), { backgroundColor: th.pri, boxShadow: [shadow(0, 4, 0, th.prid)], alignItems: 'center', justifyContent: 'center' }]}><Pic n="send" w={22} c={CREAM} /></Press>
          </Row>
        </View>
      </Move>
    </>
  );
}

export function Jar() {
  const q = useStore(), th = useTheme(), done = q.jarS === 'done', n = 6 + q.jar.length;
  const paper: ViewStyle = { ...s({ position: 'absolute', left: 28, right: 28, top: 268, padding: 18, gap: 12 }), backgroundColor: '#FFFDF5', boxShadow: [shadow(0, 8, 18, 'rgba(0,0,0,.22)')] };
  return (
    <>
      <Round icon="back" on={go('home')} label="Back to my room" style={s({ position: 'absolute', left: 16, top: 50 })} />
      <Friend w={204} mood={done ? 'happy' : 'rest'} at={{ left: 93, top: 86 }} />
      <Pic n="bigjar" w={178} t={th} style={s({ position: 'absolute', left: 106, top: 560 })} />
      <View pointerEvents="none" style={[s({ position: 'absolute', left: 106 + 26 * 178 / 90, top: 560 + 70 * 178 / 90, width: 0, height: 0 }), { transform: [{ rotate: '16deg' }] }]}>
        <Animated.View style={[s({ position: 'absolute', left: -19.8, top: -13.8, width: 39.6, height: 27.7, borderRadius: 6 }), { backgroundColor: th.n2, opacity: done ? 1 : 0, transform: [{ translateY: done ? 0 : 32 * k }, { scale: done ? 1 : 0.86 }] }, ease(['opacity', 'transform'], [500, 850], ['ease', [0.25, 1.45, 0.45, 1]], 250)]} />
      </View>
      <Move key={q.jarS === 'drop' ? 'opening' : 'shut'} a={q.jarS === 'drop' ? 'jarLid' : 'fadeIn'} pointerEvents="none" style={[s({ position: 'absolute', left: 132, top: 586 }), { transformOrigin: 'bottom right' }]}><Pic n="lid" w={127} t={th} /></Move>
      {!done ? (
        <Move a={q.jarS === 'drop' ? 'slip' : 'rise'} pointerEvents={q.jarS === 'drop' ? 'none' : 'auto'} style={[paper, { borderRadius: 10 * k }]}>
          <H1 size={23}>What was one good thing today?</H1><Field label="One good thing" multiline value={q.good} onChangeText={(good) => set({ good })} placeholder="The bus driver waited for me." style={{ height: 88 * k }} /><B t="Drop it in the jar" on={dropNote} /><P size={15} color={SOFT} style={{ textAlign: 'center' }}>Small counts. There’s no streak to keep.</P>
        </Move>
      ) : (
        <Move a="rise" style={[paper, { borderRadius: 18 * k, paddingVertical: 20 * k }]}>
          <H1 size={23} center>{q.old < 0 ? 'In it goes' : 'From the jar'}</H1><P style={{ textAlign: 'center' }}>{q.old < 0 ? `That’s ${n} good things in your jar.` : `“${fromJar(q)}”`}</P>
          <Row style={{ gap: 10 * k }}><B t="Read an old one" on={() => set({ old: q.old + 1 })} kind="sec" pad={8} style={{ flex: 1 }} /><B t="My room" on={go('home')} pad={8} style={{ flex: 1 }} /></Row>
        </Move>
      )}
    </>
  );
}

const SPINES: (keyof Theme)[] = ['b1', 'p1', 'n1', 'b2', 'p2'];
export function Wood({ id }: { id: string }) { const t = useTheme(); return <Fade a={t.d1} b={t.d2} h={DH} id={id} />; }
export function Diary() {
  const q = useStore(), th = THEMES[q.pet];
  return (
    <>
      <Wood id="wood1" /><Wall h={236} id="wdiary" />
      <View style={[s({ position: 'absolute', left: 20, top: 62, width: 208, paddingVertical: 14, paddingHorizontal: 16, borderRadius: 20 }), { backgroundColor: '#FFFDF7', boxShadow: [shadow(0, 6, 14, 'rgba(0,0,0,.16)')] }]}><H1 size={26}>Your diary</H1><P size={15} style={{ marginTop: 6 * k }}>{`${FRIEND[q.pet]} writes it from your chats. The last word is yours.`}</P></View>
      <Friend w={196} mood="remember" at={{ left: 194, top: 52 }} />
      <View style={[s({ position: 'absolute', left: 0, right: 0, top: 228, height: 14 }), { backgroundColor: CREAM }]} />
      <View style={s({ position: 'absolute', left: 20, right: 20, top: 262, gap: 17 })}>
        {q.pages.length === 0 && <P size={18} color={CREAM} style={{ textAlign: 'center', marginTop: 60 * k }}>No pages yet. The next time you talk, there will be one to keep.</P>}
        {q.pages.map((p, i) => (
          <Press key={p.day} onPress={() => openPage(i)} label={`${p.day}. ${p.title}`} style={[s({ height: 80, borderTopLeftRadius: 6, borderBottomLeftRadius: 6, borderTopRightRadius: 12, borderBottomRightRadius: 12 }), { boxShadow: [shadow(0, 7, 0, th.ed), shadow(0, 10, 10, 'rgba(0,0,0,.25)')] }]}>
            <Row style={[s({ flex: 1, paddingRight: 16, gap: 14, borderTopLeftRadius: 6, borderBottomLeftRadius: 6, borderTopRightRadius: 12, borderBottomRightRadius: 12 }), { alignItems: 'center', overflow: 'hidden', backgroundColor: '#FFFDF5' }]}>
              <View style={[{ alignSelf: 'stretch', width: 26 * k, backgroundColor: th[SPINES[i % 5]], alignItems: 'flex-end' }]}><View style={{ width: 5 * k, height: '100%', backgroundColor: 'rgba(0,0,0,.16)' }} /></View>
              <View style={{ flex: 1, gap: 4 * k }}><P bold size={15} lh={1.2} color={SOFT}>{p.day}</P><H1 size={20}>{p.title}</H1></View><Pic n="go" w={18} c={INK} />
            </Row>
          </Press>
        ))}
      </View>
      <Nav cur="diary" />
    </>
  );
}
export function OnePage() {
  const q = useStore(), p = q.pages[q.pageI] ?? PAGES[0], keep = useRef(p);
  useEffect(() => { if (q.scr === 'page') keep.current = p; });
  const pg = q.scr === 'page' ? p : keep.current;
  return (
    <View style={{ width: DW * k, height: DH * k, backgroundColor: '#FFFDF5' }}>
      <Lines from={24} to={DH} /><View style={[s({ position: 'absolute', left: 22, top: 108, bottom: 84, width: 3 }), { backgroundColor: '#F2C3CC' }]} />
      <Friend w={190} mood="remember" at={{ right: 10, bottom: 16 }} />
      <Row style={[s({ position: 'absolute', left: 16, right: 16, top: 50 + topGap * 0.5 }), { justifyContent: 'space-between' }]}><Round icon="back" on={go('diary')} label="Back to the diary" />{q.edit ? <B t="Save" on={savePage} h={44} size={18} /> : <B t="Change the words" on={() => set({ edit: true })} kind="sec" h={44} />}</Row>
      <View style={s({ position: 'absolute', left: 42, right: 26, top: 118, gap: 12 })}>
        <P bold size={15} color={SOFT}>{pg.day}</P><H1 size={30}>{pg.title}</H1>
        {q.edit ? <><Label>Your words</Label><Field label="Your words" multiline value={pg.t} onChangeText={setPage} submitBehavior="newline" returnKeyType="default" style={{ height: 200 * k }} /></> : <P size={18} lh={1.55}>{pg.t}</P>}
        <View style={[s({ paddingVertical: 10, paddingHorizontal: 14, borderRadius: 12 }), { backgroundColor: SAND }]}><P lh={1.35}><Strong>One good thing: </Strong>{pg.good}</P></View><P size={15} color={SOFT}>{pg.from}</P>
      </View>
      <B t={q.rmv ? 'Tap again to remove it' : 'Remove this page'} on={removePage} kind="txt" pad={8} style={s({ position: 'absolute', left: 24, bottom: 28 })} />
    </View>
  );
}
