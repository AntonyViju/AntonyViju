import React, { useRef, useState } from 'react';
import { ScrollView } from 'react-native';
import Animated from 'react-native-reanimated';
import { ease, isStill } from './anim';
import { k } from './scale';
import { H1, Press } from './ui';

const H = 44 * k;
export function Wheel({ items, value, on, w, label }: { items: string[]; value: number; on: (i: number) => void; w: number; label: string }) {
  const ref = useRef<React.ComponentRef<typeof ScrollView>>(null), [start] = useState(value), ready = useRef(false);
  return (
    <ScrollView ref={ref} accessibilityLabel={label} style={{ width: w * k, height: 220 * k, flexGrow: 0 }} contentContainerStyle={{ paddingVertical: 88 * k }} showsVerticalScrollIndicator={false} snapToInterval={H} decelerationRate="fast" nestedScrollEnabled
      contentOffset={{ x: 0, y: start * H }} onLayout={() => { if (!ready.current) { ready.current = true; ref.current?.scrollTo({ y: start * H, animated: false }); } }} scrollEventThrottle={16}
      onScroll={(e) => { const i = Math.max(0, Math.min(items.length - 1, Math.round(e.nativeEvent.contentOffset.y / H))); if (ready.current && i !== value) on(i); }}>
      {items.map((t, i) => (
        <Animated.View key={t} style={[{ height: H, opacity: i === value ? 1 : 0.55 }, ease('opacity', 200)]}>
          <Press label={t} state={{ selected: i === value }} onPress={() => { ref.current?.scrollTo({ y: i * H, animated: !isStill() }); on(i); }} style={{ flex: 1, justifyContent: 'center' }}><H1 size={22} center>{t}</H1></Press>
        </Animated.View>
      ))}
    </ScrollView>
  );
}
