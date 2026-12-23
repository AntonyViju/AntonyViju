import { Figtree_500Medium } from '@expo-google-fonts/figtree/500Medium';
import { Figtree_600SemiBold } from '@expo-google-fonts/figtree/600SemiBold';
import { Figtree_700Bold } from '@expo-google-fonts/figtree/700Bold';
import { YoungSerif_400Regular } from '@expo-google-fonts/young-serif/400Regular';
import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import React, { memo, useEffect, useState } from 'react';
import { AppState, Keyboard, View } from 'react-native';
import Animated, { useReducedMotion } from 'react-native-reanimated';
import { anim, setStill, type AnimName } from './src/anim';
import { Room } from './src/Room';
import { DH, DW, k, s, shadow, sideGap, topGap } from './src/scale';
import { About, Days, EmptyRoom, Flash, Intro, LastThing, Loading, Name, Opening, Portrait, Question, Welcome } from './src/screens/Arrive';
import { AfterCall, Call, Diary, Home, Jar, OnePage, Write } from './src/screens/Daily';
import { Choose, Details, Ring } from './src/screens/Meet';
import { Hello, Offline, Person, Price, Remembers, You } from './src/screens/Yours';
import { load, saveNow, useStore, type How, type Screen } from './src/store';
import { CREAM, INK } from './src/theme';
import { FILL, Move, P, themeOf, useKeyboardLift } from './src/ui';

SplashScreen.preventAutoHideAsync().catch(() => {});

const SCREENS: Record<Screen, React.ComponentType> = {
  welcome: Welcome, loading: Loading, intro: Intro, box: EmptyRoom, name: Name, about: About, q1: () => <Question q="q1" />, q2: () => <Question q="q2" />, q3: () => <Question q="q3" />, portrait: Portrait, days: Days, note: LastThing, open: Opening,
  choose: Choose, details: Details, ring: Ring, home: Home, call: Call, after: AfterCall, write: Write, jar: Jar, diary: Diary, page: OnePage, you: You, mem: Remembers, checkins: Hello, plan: Price, help: Person, offline: Offline,
};
const IN: Record<How, AnimName> = { soft: 'inSoft', push: 'inPush', pop: 'inPop', glow: 'inGlow' }, OUT: Record<How, AnimName> = { soft: 'outSoft', push: 'outPush', pop: 'outPop', glow: 'outSoft' };

const Layer = memo(function Layer({ id, how, leaving }: { id: Screen; how: How | null; leaving: boolean }) {
  const S = SCREENS[id], a = how && (leaving ? OUT[how] : IN[how]);
  return (
    <Animated.View pointerEvents={leaving ? 'none' : 'box-none'} accessibilityElementsHidden={leaving} style={[FILL, { zIndex: (how === 'push' && !leaving) || (how === 'pop' && leaving) ? 3 : 2 }, a && anim(a)]}>
      <S />
      {(a === 'outPush' || a === 'inPop') && <Move a={a === 'outPush' ? 'shadeIn' : 'shadeOut'} pointerEvents="none" style={[FILL, { backgroundColor: '#000' }]} />}
    </Animated.View>
  );
});

const DARK_TOP: Screen[] = ['welcome', 'loading', 'intro', 'choose'], PAPER_TOP: Screen[] = ['mem', 'checkins', 'plan', 'help', 'offline', 'page'];
function Stage() {
  const q = useStore(), lift = useKeyboardLift();
  const pale = !PAPER_TOP.includes(q.scr) && (DARK_TOP.includes(q.scr) || themeOf(q.scr, q.met, q.pet) === 'dozzo');
  return (
    <View style={{ flex: 1, backgroundColor: '#1C0E24' }}>
      <StatusBar style={pale ? 'light' : 'dark'} />
      <View onStartShouldSetResponder={() => { if (Keyboard.isVisible?.()) Keyboard.dismiss(); return false; }} style={{ width: DW * k, height: DH * k, marginLeft: sideGap, overflow: 'hidden' }}>
        <Animated.View style={[FILL, lift]}>
          <Room />
          {q.prev && <Layer key={q.prev} id={q.prev} how={q.how} leaving />}
          <Layer key={q.scr} id={q.scr} how={q.moved ? q.how : null} leaving={false} />
          <View pointerEvents="none" style={[FILL, { zIndex: 6 }]}><Flash /></View>
        </Animated.View>
        {!!q.toast && <Move key={q.toast} a="toast" pointerEvents="none" style={[s({ position: 'absolute', left: 24, right: 24, top: 104 + topGap * 0.5, zIndex: 8, paddingVertical: 13, paddingHorizontal: 18, borderRadius: 16 }), { backgroundColor: INK, boxShadow: [shadow(0, 6, 14, 'rgba(0,0,0,.3)')] }]}><P bold lh={1.35} color={CREAM}>{q.toast}</P></Move>}
      </View>
    </View>
  );
}

export default function App() {
  const calm = useReducedMotion(); setStill(calm);
  const [fonts, broken] = useFonts({ YoungSerif_400Regular, Figtree_500Medium, Figtree_600SemiBold, Figtree_700Bold }), [ready, setReady] = useState(false);
  useEffect(() => { load().then(() => setReady(true)); const a = AppState.addEventListener('change', (v) => { if (v !== 'active') saveNow(); }); return () => a.remove(); }, []);
  const go = ready && (fonts || !!broken);
  useEffect(() => { if (go) SplashScreen.hideAsync().catch(() => {}); }, [go]);
  return go ? <Stage /> : null;
}
