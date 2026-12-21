import {AbsoluteFill, Img, staticFile} from 'remotion';
import {BRAND} from '../brand';
import {Background} from '../components/Background';

export const Thumbnail = ({headline, sub, image}: {headline: string; sub: string; image: string}) => (
  <AbsoluteFill style={{fontFamily: BRAND.font, color: BRAND.colors.text}}>
    <Background />
    {image ? <Img src={staticFile(image)} style={{position: 'absolute', right: 40, bottom: 0, height: 660}} /> : null}
    <div style={{position: 'absolute', left: 60, top: 60, fontSize: 36, color: BRAND.colors.primary}}>{BRAND.name}</div>
    <div style={{position: 'absolute', left: 60, top: 180, width: 700, fontSize: 150, lineHeight: 1}}>{headline}</div>
    <div style={{position: 'absolute', left: 60, bottom: 70, fontSize: 52, background: BRAND.colors.accent, padding: '12px 32px'}}>{sub}</div>
  </AbsoluteFill>
);
