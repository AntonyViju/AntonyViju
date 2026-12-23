export type Kind = 'capling' | 'dozzo' | 'woolby';
export const KINDS: Kind[] = ['capling', 'dozzo', 'woolby'];

const KEYS = ['w1', 'w2', 'wst', 'f1', 'f2', 'r1', 'r2', 's1', 's2', 'fr', 'd1', 'd2', 'ed', 'p1', 'p2', 'n1', 'n2', 'b1', 'b2', 'pri', 'prid', 'sg', 'sg2', 'sel'] as const;
export type Theme = Record<(typeof KEYS)[number], string>;
const make = (v: string) => Object.fromEntries(v.split(' ').map((c, i) => [KEYS[i], c])) as Theme;

// `empty` is the room before anyone has moved in.
export const THEMES: Record<Kind | 'empty', Theme> = {
  empty: make('#F4D58C #E9BF66 #FBE6B4 #C08A5E #9A6540 #7A6FC2 #CFC8F2 #BFE6FF #FDF3D0 #FFFDF5 #9A5B3C #7B4229 #5E2F1B #3BA9AD #14646B #FFD36B #E09A1E #E8725A #A93D2C #5A3B78 #3A2352 #FFE1CF #FFE1CF #F3ECFA'),
  capling: make('#F9BE9C #F2A57F #FFD0B4 #C98257 #A8623C #2A9196 #8FD0CC #FFE1A0 #FF9E6B #8A4E30 #9A5B3C #7B4229 #5E2F1B #3BA9AD #14646B #FFD36B #E09A1E #E8725A #A93D2C #14646B #0B4247 #FFCDB2 #FFE1CF #E4F3F2'),
  dozzo: make('#5561BE #3D489C #6370CC #6E5A8E #4C3B6C #FFD766 #FFF0B8 #141B52 #39439A #E9D9B8 #8B5F7C #653F5C #472842 #FFDF7A #D99A22 #F58CA8 #C43F6A #8FD0CC #2F8586 #3D489C #262F73 #2C3680 #DDE1FF #ECEEFF'),
  woolby: make('#A9DCCF #86C6B7 #BDE7DC #D9A877 #B98250 #E85F88 #FFC3D3 #BFE6FF #FDF3D0 #FFFDF5 #B97C55 #925837 #6D3C22 #F0638A #A62F57 #5BC1B4 #1D7C70 #FFCF5A #C98C14 #A62F57 #711B38 #BFE6DC #D5F2EA #FDEBF0'),
};

export const INK = '#3A1F1A', SOFT = '#6B4A3C', CREAM = '#FFF8EC', PAPER = '#FFFBF2', SAND = '#F3E1BE';
export const NAMES: Record<Kind, string> = { capling: 'Capling', dozzo: 'Dozzo', woolby: 'Woolby' };

// The dusty, unlit look: the same colours with most of the saturation and some light taken out.
export function dull(hex: string, sat = 0.25, light = 0.72) {
  const c = hex.length === 4 ? hex.slice(1).split('').map((x) => x + x).join('') : hex.slice(1);
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(c.slice(i, i + 2), 16));
  const l = 0.213 * r + 0.715 * g + 0.072 * b;
  return '#' + [r, g, b].map((v) => Math.max(0, Math.min(255, Math.round((l + (v - l) * sat) * light))).toString(16).padStart(2, '0')).join('');
}
