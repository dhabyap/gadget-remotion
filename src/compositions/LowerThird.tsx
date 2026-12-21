import {AbsoluteFill, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {BRAND} from '../brand';

// Latar transparan, tinggal ditumpuk di atas footage.
export const LowerThird = ({title, subtitle}: {title: string; subtitle: string}) => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  const enter = spring({frame, fps, config: {damping: 200}});
  const exit = spring({frame: frame - (durationInFrames - 20), fps, config: {damping: 200}, durationInFrames: 19});
  return (
    <AbsoluteFill style={{fontFamily: BRAND.font}}>
      <div style={{position: 'absolute', left: 100, bottom: 120, transform: `translateX(${(enter - exit - 1) * 1400}px)`, borderLeft: `16px solid ${BRAND.colors.accent}`, background: `${BRAND.colors.bg}EE`, padding: '24px 48px'}}>
        <div style={{fontSize: 64, color: BRAND.colors.text}}>{title}</div>
        <div style={{fontSize: 36, color: BRAND.colors.primary}}>{subtitle}</div>
      </div>
    </AbsoluteFill>
  );
};
