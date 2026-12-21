import {AbsoluteFill, Img, staticFile} from 'remotion';
import {BRAND} from '../brand';
import {Background} from '../components/Background';
import {Pop} from '../components/Pop';

type Props = {product: string; specs: string[]; price: string; image: string};

export const ShortSpek = ({product, specs, price, image}: Props) => (
  <AbsoluteFill style={{fontFamily: BRAND.font, color: BRAND.colors.text}}>
    <Background />
    <AbsoluteFill style={{padding: '140px 90px 320px', alignItems: 'center', gap: 32}}>
      <Pop style={{fontSize: 96, textAlign: 'center'}}>{product}</Pop>
      <Pop delay={10}>
        {image ? (
          <Img src={staticFile(image)} style={{height: 600, objectFit: 'contain'}} />
        ) : (
          <div style={{width: 320, height: 600, border: `6px dashed ${BRAND.colors.muted}`, borderRadius: 48}} />
        )}
      </Pop>
      {specs.map((s, i) => (
        <Pop key={s} delay={30 + i * 25} style={{width: '100%', fontSize: 44, background: '#FFFFFF14', borderLeft: `10px solid ${BRAND.colors.primary}`, padding: '20px 32px'}}>{s}</Pop>
      ))}
      <Pop delay={30 + specs.length * 25} style={{fontSize: 72, color: BRAND.colors.accent}}>{price}</Pop>
    </AbsoluteFill>
  </AbsoluteFill>
);
