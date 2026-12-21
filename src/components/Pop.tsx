import {CSSProperties, ReactNode} from 'react';
import {spring, useCurrentFrame, useVideoConfig} from 'remotion';

// Animasi muncul yang bisa dipakai ulang.
export const Pop = ({children, delay = 0, style}: {children: ReactNode; delay?: number; style?: CSSProperties}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const p = spring({frame: frame - delay, fps, config: {damping: 14}});
  return <div style={{opacity: p, transform: `translateY(${(1 - p) * 60}px)`, ...style}}>{children}</div>;
};
