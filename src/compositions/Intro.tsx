import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {BRAND} from '../brand';
import {Background} from '../components/Background';
import {Pop} from '../components/Pop';

export const Intro = () => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
  const fade = interpolate(frame, [durationInFrames - 15, durationInFrames - 1], [1, 0], clamp);
  const line = interpolate(frame, [15, 40], [0, 900], clamp);
  return (
    <AbsoluteFill style={{opacity: fade, fontFamily: BRAND.font}}>
      <Background />
      <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', color: BRAND.colors.text}}>
        <Pop style={{fontSize: 140, fontWeight: 900}}>{BRAND.name}</Pop>
        <div style={{height: 10, width: line, background: BRAND.colors.accent, margin: '24px 0'}} />
        <Pop delay={25} style={{fontSize: 48, color: BRAND.colors.primary}}>{BRAND.tagline}</Pop>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
