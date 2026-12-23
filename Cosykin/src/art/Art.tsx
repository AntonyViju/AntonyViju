import React, { memo, useId, useMemo } from 'react';
import { SvgXml } from 'react-native-svg';
import { k } from '../scale';

// Draws a piece of the design's artwork at its own place: `box` is [x, y, width, height] in the drawing's units.
type Props = { box: number[]; xml: string; z?: number; at?: [number, number]; opacity?: number };
export const Art = memo(function Art({ box, xml, z = k, at, opacity }: Props) {
  const id = useId().replace(/\W/g, '');
  const src = useMemo(() => `<svg viewBox="${box.join(' ')}">${xml.replace(/ id="/g, ` id="${id}`).replace(/url\(#/g, `url(#${id}`)}</svg>`, [box, xml, id]);
  return <SvgXml xml={src} width={box[2] * z} height={box[3] * z} opacity={opacity} style={{ position: 'absolute', left: (at ? at[0] : box[0]) * z, top: (at ? at[1] : box[1]) * z }} />;
});
