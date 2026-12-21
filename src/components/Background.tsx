import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {BRAND} from '../brand';

export const Background = () => {
  const shift = useCurrentFrame() % 80;
  return (
    <AbsoluteFill style={{backgroundColor: BRAND.colors.bg}}>
      <AbsoluteFill
        style={{
          backgroundImage: `linear-gradient(${BRAND.colors.primary}22 1px, transparent 1px), linear-gradient(90deg, ${BRAND.colors.primary}22 1px, transparent 1px)`,
          backgroundSize: '80px 80px',
          backgroundPosition: `${shift}px ${shift}px`,
        }}
      />
      <AbsoluteFill style={{background: `radial-gradient(circle, transparent 20%, ${BRAND.colors.bg} 80%)`}} />
    </AbsoluteFill>
  );
};
