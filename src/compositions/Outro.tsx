import {AbsoluteFill} from 'remotion';
import {BRAND} from '../brand';
import {Background} from '../components/Background';
import {Pop} from '../components/Pop';

// Kotak kosong = tempat elemen End Screen YouTube.
const box = {position: 'absolute', top: 360, width: 640, height: 360, border: `6px solid ${BRAND.colors.primary}`, borderRadius: 24} as const;

export const Outro = () => (
  <AbsoluteFill style={{fontFamily: BRAND.font, color: BRAND.colors.text}}>
    <Background />
    <Pop style={{position: 'absolute', top: 140, width: '100%', textAlign: 'center', fontSize: 80}}>MAKASIH SUDAH NONTON!</Pop>
    <Pop delay={10}><div style={{...box, left: 220}} /></Pop>
    <Pop delay={18}><div style={{...box, right: 220}} /></Pop>
    <Pop delay={30} style={{position: 'absolute', bottom: 140, width: '100%', textAlign: 'center', fontSize: 52}}>
      <span style={{background: BRAND.colors.accent, padding: '16px 40px', borderRadius: 60}}>SUBSCRIBE {BRAND.handle}</span>
    </Pop>
  </AbsoluteFill>
);
