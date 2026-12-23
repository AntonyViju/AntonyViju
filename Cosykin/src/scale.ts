import { Dimensions, type TextStyle, type ViewStyle } from 'react-native';
import { initialWindowMetrics } from 'react-native-safe-area-context';

// The design is drawn on a 390 x 844 screen. Everything is multiplied by `k` to fit the phone it runs on,
// so text and drawings are laid out at their real size and stay sharp.
const { width, height } = Dimensions.get('window');
export const k = height / width > 1.9 ? width / 390 : Math.min(width / 390, height / 844);
export const DW = 390;
export const DH = height / k; // a point or two more than 844 on some phones
export const sideGap = (width - DW * k) / 2; // only on short, wide phones such as iPhone SE

// Phones with a Dynamic Island need the middle of the top edge a little clearer than the design had it.
export const topGap = Math.max(0, Math.min(14, ((initialWindowMetrics?.insets.top ?? 0) / k) - 46));

const RAW = new Set(['flex', 'flexGrow', 'flexShrink', 'opacity', 'zIndex', 'aspectRatio']);
export function s(o: TextStyle): ViewStyle & TextStyle {
  const r: Record<string, unknown> = {};
  for (const [key, v] of Object.entries(o)) r[key] = typeof v === 'number' && !RAW.has(key) ? v * k : v;
  return r as ViewStyle & TextStyle;
}

export const shadow = (x: number, y: number, blur: number, color: string, inset = false) => ({ offsetX: x * k, offsetY: y * k, blurRadius: blur * k, color, inset });
export const spread = (width: number, color: string) => ({ offsetX: 0, offsetY: 0, blurRadius: 0, spreadDistance: width * k, color, inset: true });
