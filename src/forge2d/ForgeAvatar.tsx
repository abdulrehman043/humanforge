// <ForgeAvatar config={...} /> renders the avatar inline as SVG (web).
import React, { useMemo } from 'react';
import { renderAvatarSvg, RenderOptions } from './render';
import type { AvatarConfig } from './types';
import { withMood } from './defaults';
import type { MoodId } from '../mood';

export interface ForgeAvatarProps extends Omit<RenderOptions, 'width'> {
  config: AvatarConfig;
  /** Show this mood instead of `config.expression` (e.g. 'joy', 'smiling', 'sad', 'angry'). */
  mood?: MoodId;
  width?: number | string;
  className?: string;
  style?: React.CSSProperties;
}

export function ForgeAvatar({ config: base, mood, width = '100%', className, style, ...opts }: ForgeAvatarProps) {
  const config = mood ? withMood(base, mood) : base;
  const key = JSON.stringify(config);
  const svg = useMemo(() => renderAvatarSvg(config, { ...opts, width: 400 }), [key, JSON.stringify(opts.viewBox), opts.fast, opts.uid]);
  return <div className={className} style={{ width, lineHeight: 0, ...style }} dangerouslySetInnerHTML={{ __html: svg }} />;
}
