import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Lightformer, Text3D, Center } from '@react-three/drei';
import { Suspense, useEffect, useMemo, useRef } from 'react';
import { Group, IcosahedronGeometry, Mesh, Points, MathUtils, type PointsMaterial } from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import font from '@/assets/luma-typeface.asset.json';

type Palette = { green: string; chrome: string; forest: string };

function Brain({ palette }: { palette: Palette }) {
  const shell = useRef<Group>(null);
  const neurons = useRef<Points>(null);
  const hemis = useMemo(() => {
    const make = (sign: number) => {
      const geo = new IcosahedronGeometry(1, 3);
      const pos = geo.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        const x = pos.getX(i);
        const y = pos.getY(i);
        const z = pos.getZ(i);
        const fold = 1 + 0.13 * Math.sin(x * 8 + z * 5) * Math.cos(y * 7 + sign * x * 4);
        pos.setXYZ(i, x * 1.06 * fold + sign * 0.3, y * 0.72 * fold, z * 1.02 * fold);
      }
      geo.computeVertexNormals();
      return geo;
    };
    return [make(1), make(-1)];
  }, []);
  const nodePositions = useMemo(() => {
    const data = new Float32Array(84 * 3);
    for (let i = 0; i < 84; i++) {
      const a = Math.acos(1 - (2 * (i + 0.5)) / 84);
      const b = Math.PI * (1 + Math.sqrt(5)) * i;
      data[i * 3] = Math.cos(b) * Math.sin(a) * 2.05;
      data[i * 3 + 1] = Math.sin(a) * 1.45;
      data[i * 3 + 2] = Math.sin(b) * Math.sin(a) * 1.9;
    }
    return data;
  }, []);
  useFrame(({ clock }, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05);
    const t = clock.getElapsedTime();
    if (shell.current) {
      shell.current.rotation.y += dt * 0.07;
      shell.current.rotation.z = Math.sin(t * 0.4) * 0.03;
    }
    if (neurons.current) (neurons.current.material as PointsMaterial).opacity = 0.55 + Math.sin(t * 2.2) * 0.3;
  });
  return <group ref={shell}>
    {hemis.map((geo, i) => (
      <mesh key={i} geometry={geo} scale={1.55}>
        <meshBasicMaterial color={palette.green} wireframe transparent opacity={0.14} />
      </mesh>
    ))}
    <points ref={neurons}>
      <bufferGeometry><bufferAttribute attach="attributes-position" args={[nodePositions, 3]} /></bufferGeometry>
      <pointsMaterial color={palette.green} size={0.05} transparent opacity={0.6} sizeAttenuation />
    </points>
  </group>;
}

function Sculpture({ miniature = false }: { miniature?: boolean }) {
  const group = useRef<Group>(null);
  const knot = useRef<Mesh>(null);
  const ring = useRef<Mesh>(null);
  const particles = useRef<Points>(null);
  const scroll = useRef({ value: 0 });
  const palette = useMemo(() => {
    const css = getComputedStyle(document.documentElement);
    return { green: css.getPropertyValue('--scene-green').trim(), chrome: css.getPropertyValue('--scene-chrome').trim(), forest: css.getPropertyValue('--scene-forest').trim() };
  }, []);
  const positions = useMemo(() => {
    const data = new Float32Array(150 * 3);
    for (let i = 0; i < 150; i++) {
      data[i * 3] = Math.sin(i * 127.1) * 9;
      data[i * 3 + 1] = Math.cos(i * 311.7) * 5;
      data[i * 3 + 2] = Math.sin(i * 74.7) * 5 - 3;
    }
    return data;
  }, []);
  useEffect(() => {
    if (miniature) return;
    gsap.registerPlugin(ScrollTrigger);
    const tween = gsap.to(scroll.current, { value: 1, ease: 'none', scrollTrigger: { trigger: '#home', start: 'top top', end: 'bottom top', scrub: 1 } });
    return () => { tween.scrollTrigger?.kill(); tween.kill(); };
  }, [miniature]);
  useFrame(({ clock, pointer }, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05);
    if (!group.current || !knot.current) return;
    const t = clock.getElapsedTime();
    group.current.rotation.y = MathUtils.damp(group.current.rotation.y, pointer.x * 0.3 + scroll.current.value * 1.8, 3, dt);
    group.current.rotation.x = MathUtils.damp(group.current.rotation.x, -pointer.y * 0.18 + scroll.current.value * 0.8, 3, dt);
    group.current.position.y = Math.sin(t * 0.65) * 0.12;
    const scale = 1 - scroll.current.value * 0.25;
    group.current.scale.setScalar(scale);
    const speed = miniature ? 0.85 : 0.5;
    knot.current.rotation.y += dt * speed;
    knot.current.rotation.x += dt * speed * 0.38;
    knot.current.rotation.z += dt * speed * 0.16;
    if (ring.current) ring.current.rotation.z -= dt * speed * 0.55;
    if (particles.current) particles.current.rotation.z += dt * 0.008;
  });
  return <>
    <group ref={group} rotation={[0.3, 0, -0.2]}>
      <Brain palette={palette} />
      <group scale={0.62}>
        <mesh ref={knot}>
          <torusKnotGeometry args={[1.42, 0.39, 160, 24, 2, 3]} />
          <meshPhysicalMaterial color={palette.green} metalness={0.62} roughness={0.14} clearcoat={1} clearcoatRoughness={0.08} />
        </mesh>
        <mesh ref={ring} rotation={[0, 0.6, 0.2]} scale={1.08}>
          <torusGeometry args={[2.18, 0.065, 12, 100]} />
          <meshStandardMaterial color={palette.chrome} metalness={1} roughness={0.1} />
        </mesh>
        <mesh position={[1.65, 1.3, 0.6]}>
          <sphereGeometry args={[0.21, 24, 24]} />
          <meshStandardMaterial color={palette.chrome} metalness={1} roughness={0.1} />
        </mesh>
      </group>
    </group>
    {!miniature && <>
      <points ref={particles}>
        <bufferGeometry><bufferAttribute attach="attributes-position" args={[positions, 3]} /></bufferGeometry>
        <pointsMaterial color={palette.green} size={0.018} transparent opacity={0.65} sizeAttenuation />
      </points>
      <Suspense fallback={null}>
        <Center position={[0, -2.55, -2]}><Text3D font={font.url} size={0.7} height={0.08} bevelEnabled bevelSize={0.012} bevelThickness={0.02}>MADLAB<meshStandardMaterial color={palette.forest} metalness={0.5} roughness={0.45} /></Text3D></Center>
      </Suspense>
    </>}
    <ambientLight intensity={0.65} />
    <directionalLight position={[4, 5, 5]} intensity={2.5} />
    <Environment resolution={128}>
      <Lightformer intensity={3} position={[0, 4, 3]} scale={[8, 5, 1]} />
      <Lightformer intensity={2} position={[-4, 0, 2]} rotation-y={Math.PI / 2} scale={[6, 3, 1]} />
      <Lightformer intensity={2} color={palette.green} position={[4, -2, 0]} rotation-y={-Math.PI / 2} scale={[6, 2, 1]} />
    </Environment>
  </>;
}

export default function Scene({ miniature = false }: { miniature?: boolean }) {
  return <Canvas dpr={1} camera={{ position: [0, 0, miniature ? 6.3 : 7.3], fov: 42 }} gl={{ alpha: true, antialias: true, powerPreference: 'low-power' }} aria-label="Floating green and chrome Luma sculpture">
    <Suspense fallback={null}><Sculpture miniature={miniature} /></Suspense>
  </Canvas>;
}