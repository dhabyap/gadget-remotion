import {ThreeCanvas} from '@remotion/three';
import {AbsoluteFill, Easing, interpolate, random, Sequence, useCurrentFrame, useVideoConfig} from 'remotion';
import {BRAND} from '../brand';
import {Pop} from '../components/Pop';

const ramp = (frame: number, from: number, to: number, a: number, b: number) =>
  interpolate(frame, [from, to], [a, b], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic)});

const Phone = () => {
  const f = useCurrentFrame();
  const x = f < 200 ? ramp(f, 78, 105, 0, 2.7) : ramp(f, 204, 234, 2.7, -3.6);
  const y = ramp(f, 0, 42, -8, 0);
  const spin = ramp(f, 0, 75, -9, 0) + ramp(f, 108, 144, 0, Math.PI) - ramp(f, 171, 207, 0, Math.PI);
  return (
    <group position={[x, y + Math.sin(f / 15) * 0.08, 0]} rotation={[0, spin + Math.sin(f / 23) * 0.22, -0.08]}>
      <mesh>
        <boxGeometry args={[2.2, 4.5, 0.28]} />
        <meshStandardMaterial color="#1f2638" metalness={0.6} roughness={0.35} />
      </mesh>
      <mesh position={[0, 0, 0.145]}>
        <planeGeometry args={[2.04, 4.34]} />
        <meshBasicMaterial color="#005b77" />
      </mesh>
      <mesh position={[0.48, 1.56, -0.2]}>
        <boxGeometry args={[0.95, 0.95, 0.12]} />
        <meshStandardMaterial color="#141a26" />
      </mesh>
      {[[0.69, 1.77], [0.27, 1.77], [0.69, 1.35]].map(([cx, cy]) => (
        <mesh key={`${cx}${cy}`} position={[cx, cy, -0.3]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.17, 0.17, 0.08, 32]} />
          <meshStandardMaterial color="#8a94a8" metalness={0.8} roughness={0.2} />
        </mesh>
      ))}
    </group>
  );
};

const Cubes = () => {
  const f = useCurrentFrame();
  return (
    <>
      {new Array(50).fill(0).map((_, i) => (
        <mesh key={i} position={[random(`x${i}`) * 18 - 9, ((random(`y${i}`) * 10 + (f / 30) * (0.2 + random(`s${i}`) * 0.5)) % 10) - 5, -random(`z${i}`) * 7 - 1]} rotation={[f / 40 + i, f / 30 + i, 0]}>
          <boxGeometry args={[0.16, 0.16, 0.16]} />
          <meshStandardMaterial color={i % 3 ? BRAND.colors.primary : BRAND.colors.accent} />
        </mesh>
      ))}
    </>
  );
};

export const Opening3D = () => {
  const {width, height, fps} = useVideoConfig();
  const title = {position: 'absolute', left: 140, fontSize: 170} as const;
  return (
    <AbsoluteFill style={{background: `radial-gradient(circle, #16223d, ${BRAND.colors.bg})`, fontFamily: BRAND.font, color: BRAND.colors.text}}>
      <ThreeCanvas width={width} height={height} camera={{fov: 40, position: [0, 0, 11]}}>
        <ambientLight intensity={1} />
        <directionalLight position={[-5, 6, 8]} intensity={2.5} />
        <pointLight position={[5, -1, 2]} intensity={30} color={BRAND.colors.accent} />
        <gridHelper args={[30, 30, '#00798a', '#00798a']} position={[0, -3.3, -5]} />
        <Cubes />
        <Phone />
      </ThreeCanvas>
      <Sequence from={3 * fps} durationInFrames={4 * fps}>
        <Pop style={{...title, top: 300}}>GADGET</Pop>
        <Pop delay={6} style={{...title, top: 480, color: BRAND.colors.primary}}>WARRIOR</Pop>
        <Pop delay={18} style={{position: 'absolute', left: 146, top: 710, fontSize: 50, color: BRAND.colors.accent}}>Gadget terkini, dibahas tuntas</Pop>
      </Sequence>
      <Sequence from={7.5 * fps}>
        {['REVIEW SMARTPHONE', 'UNBOXING', 'TIPS & TRIK', 'REKOMENDASI GADGET'].map((s, i) => (
          <Pop key={s} delay={i * 6} style={{position: 'absolute', left: 870, top: 240 + i * 125, fontSize: 64}}>{s}</Pop>
        ))}
        <Pop delay={30} style={{position: 'absolute', left: 870, top: 810, fontSize: 52, color: BRAND.colors.primary}}>SUBSCRIBE {BRAND.handle}</Pop>
      </Sequence>
    </AbsoluteFill>
  );
};
