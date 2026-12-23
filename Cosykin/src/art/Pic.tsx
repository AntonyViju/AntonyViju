import React, { memo, useMemo } from 'react';
import type { StyleProp, ViewStyle } from 'react-native';
import { View } from 'react-native';
import { k } from '../scale';
import type { Theme } from '../theme';
import { Art } from './Art';
import { PICS, type PicName } from './pics';

const paint = (n: PicName, t?: Partial<Theme>, c?: string, view?: PicName) => PICS[n].xml.replace(/\{(\w+)\}/g, (_, key: string) => key === 'view' ? (view ? PICS[view].xml : '') : (key === 'c' ? c : t?.[key as keyof Theme]) ?? '#3A1F1A');

// A drawing `w` wide, taking up room in the layout.
export const Pic = memo(function Pic({ n, w, t, c, style, opacity }: { n: PicName; w: number; t?: Partial<Theme>; c?: string; style?: StyleProp<ViewStyle>; opacity?: number }) {
  const xml = useMemo(() => paint(n, t, c), [n, t, c]), box = PICS[n].box as unknown as number[], z = (w / box[2]) * k;
  return <View pointerEvents="none" style={[{ width: w * k, height: box[3] * z }, style]}><Art box={box} at={[0, 0]} xml={xml} z={z} opacity={opacity} /></View>;
});

// A drawing at its own place in the room.
export const Piece = memo(function Piece({ n, t, c, view }: { n: PicName; t?: Partial<Theme>; c?: string; view?: PicName }) {
  const xml = useMemo(() => paint(n, t, c, view), [n, t, c, view]);
  return <Art box={PICS[n].box as unknown as number[]} xml={xml} />;
});
