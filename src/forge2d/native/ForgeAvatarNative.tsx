// <ForgeAvatarNative config={...} /> for React Native: renders the avatar with react-native-svg using the portable
// (filter-free) renderer. `react-native-svg` is an optional peer dependency (>= 13).
import React, { useMemo } from 'react';
import type { StyleProp, ViewStyle } from 'react-native';
import { SvgXml } from 'react-native-svg';
import { renderAvatarSvg } from '../render';
import { CANVAS, hashId } from '../geom';
import type { AvatarConfig } from '../types';
import { withMood } from '../defaults';
import type { MoodId } from '../../mood';

/** Crop windows in canvas units. */
export const FRAMES = {
  full: undefined,
  upper: [30, 6, 340, 440] as [number, number, number, number],
  bust: [60, 8, 280, 300] as [number, number, number, number],
  head: [100, 14, 200, 210] as [number, number, number, number],
};
export type Framing = keyof typeof FRAMES;

export interface ForgeAvatarNativeProps {
  config: AvatarConfig;
  /** Show this mood instead of `config.expression` (e.g. 'joy', 'smiling', 'sad', 'angry'). */
  mood?: MoodId;
  /** width in dp; height follows the framing */
  width?: number;
  framing?: Framing;
  /** a custom crop (canvas units), overrides `framing` */
  viewBox?: [number, number, number, number];
  /** skip soft blurs and shadows: cheaper to render, slightly flatter. Defaults to on for small crops (< 300 units tall). */
  fast?: boolean;
  style?: StyleProp<ViewStyle>;
}

export function ForgeAvatarNative({ config: base, mood, width = 160, framing = 'full', viewBox, fast, style }: ForgeAvatarNativeProps) {
  const config = mood ? withMood(base, mood) : base;
  const vb = viewBox ?? FRAMES[framing];
  const isFast = fast ?? (!!vb && vb[3] < 300);
  const key = JSON.stringify(config) + (vb ? vb.join(',') : '') + (isFast ? 'f' : '');
  const xml = useMemo(() => renderAvatarSvg(config, { portable: true, fast: isFast, viewBox: vb, width: 400, uid: `n${hashId(key)}` }), [key]);
  const aspect = vb ? vb[3] / vb[2] : CANVAS.h / CANVAS.w;
  return <SvgXml xml={xml} width={width} height={width * aspect} style={style} />;
}
