import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Lightformer, Text3D, Center } from '@react-three/drei';
import { Suspense, useEffect, useMemo, useRef } from 'react';
import { Group, Mesh, Points, MathUtils, SphereGeometry, Vector3, Quaternion, type MeshBasicMaterial, type MeshStandardMaterial } from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import font from '@/assets/luma-typeface.asset.json';

type Palette = { green: string; chrome: string; forest: string };
type V3 = [number, number, number];

const STEEL = '#c7cdd5';

const TRACES: V3[][] = [
  [[1.28, 0.42, 0], [1.72, 0.42, 0], [1.72, 0.92, 0]],
  [[1.28, -0.18, 0], [1.92, -0.18, 0]],
  [[1.28, -0.62, 0], [1.62, -0.62, 0], [1.62, -1.05, 0]],
  [[0.92, 0.66, 0], [0.92, 1.02, 0]],
  [[0.92, -0.66, 0], [0.92, -1.02, 0]],
];

const NODES: V3[] = [
  [1.72, 0.92, 0], [1.92, -0.18, 0], [1.62, -1.05, 0], [0.92, 1.02, 0], [0.92, -1.02, 0],
];

function alongPath(path: V3[], u: number, out: Vector3) {
  let total = 0;
  const segs: number[] = [];
  for (let i = 1; i < path.length; i++) {
    const l = new Vector3(...path[i]).distanceTo(new Vector3(...path[i - 1]));
    segs.push(l);
    total += l;
  }
  let d = Math.min(Math.max(u, 0), 1) * total;
  for (let i = 0; i < segs.length; i++) {
    if (d <= segs[i] || i === segs.length - 1) {
      out.copy(new Vector3(...path[i])).lerp(new Vector3(...path[i + 1]), segs[i] === 0 ? 0 : d / segs[i]);
      return;
    }
    d -= segs[i];
  }
}

function Seg({ a, b }: { a: V3; b: V3 }) {
  const { pos, quat, len } = useMemo(() => {
    const av = new Vector3(...a);
    const bv = new Vector3(...b);
    const dir = bv.clone().sub(av);
    const len = dir.length();
    const quat = new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), dir.normalize());
    return { pos: av.lerp(bv, 0.5), quat, len };
  }, [a, b]);
  return <mesh position={pos} quaternion={quat}>
    <cylinderGeometry args={[0.026, 0.026, len, 6]} />
    <meshStandardMaterial color={STEEL} metalness={1} roughness={0.28} />
  </mesh>;
}

function BrainCircuit({ palette }: { palette: Palette }) {
  const emblem = useRef<Group>(null);
  const glows = useRef<Array<MeshStandardMaterial | null>>([]);
  const pulses = useRef<Array<Mesh | null>>([]);
  const hemi = useMemo(() => {
    const geo = new SphereGeometry(1.2, 44, 30, Math.PI * 1.5, Math.PI);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const z = pos.getZ(i);
      const fold = 1 + 0.075 * Math.sin(6 * x + 4 * z) * Math.sin(5 * y + 3 * x) + 0.045 * Math.sin(9 * y + 7 * z);
      pos.setXYZ(i, x * fold, y * 0.9 * fold, z * 1.2 * fold);
    }
    geo.computeVertexNormals();
    return geo;
  }, []);
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (emblem.current) {
      emblem.current.rotation.y = Math.sin(t * 0.25) * 0.5;
      emblem.current.rotation.x = Math.sin(t * 0.19) * 0.12;
      emblem.current.position.y = Math.sin(t * 0.6) * 0.06;
    }
    glows.current.forEach((m, i) => { if (m) m.emissiveIntensity = 1.3 + Math.sin(t * 2.4 + i * 1.35) * 1.0; });
    const tmp = new Vector3();
    pulses.current.forEach((mesh, i) => {
      if (!mesh) return;
      const u = (t * 0.32 + i * 0.21) % 1;
      alongPath(TRACES[i % TRACES.length], u, tmp);
      mesh.position.copy(tmp);
      (mesh.material as MeshBasicMaterial).opacity = Math.sin(Math.PI * u) * 0.95;
    });
  });
  return <group ref={emblem} scale={0.95}>
    <mesh geometry={hemi}>
      <meshBasicMaterial color={STEEL} wireframe transparent opacity={0.34} />
    </mesh>
    <mesh position={[1.0, 0, 0]}>
      <boxGeometry args={[0.52, 1.34, 0.18]} />
      <meshStandardMaterial color={STEEL} metalness={1} roughness={0.22} />
    </mesh>
    <mesh position={[1.0, 0, 0.02]}>
      <boxGeometry args={[0.34, 1.14, 0.2]} />
      <meshStandardMaterial color="#0c140e" metalness={0.4} roughness={0.55} emissive={palette.green} emissiveIntensity={0.3} />
    </mesh>
    {TRACES.flatMap((path, i) => path.slice(1).map((b, j) => <Seg key={`${i}-${j}`} a={path[j]} b={b} />))}
    {NODES.map((p, i) => <group key={i} position={p}>
      <mesh><sphereGeometry args={[0.07, 16, 16]} /><meshStandardMaterial color={STEEL} metalness={1} roughness={0.24} /></mesh>
      <mesh ref={m => { glows.current[i] = m ? m.material as MeshStandardMaterial : null; }}><sphereGeometry args={[0.036, 12, 12]} /><meshStandardMaterial color={palette.green} emissive={palette.green} emissiveIntensity={1.2} /></mesh>
    </group>)}
    {TRACES.map((path, i) => <mesh key={`pulse-${i}`} ref={m => { pulses.current[i] = m; }}>
      <sphereGeometry args={[0.05, 10, 10]} />
      <meshBasicMaterial color={palette.green} transparent opacity={0.9} />
    </mesh>)}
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
      <BrainCircuit palette={palette} />
      <group position={[-0.28, 0, 0]} scale={0.4}>
        <mesh ref={knot}>
          <torusKnotGeometry args={[1.42, 0.39, 160, 24, 2, 3]} />
          <meshPhysicalMaterial color={palette.green} metalness={0.62} roughness={0.14} clearcoat={1} clearcoatRoughness={0.08} />
        </mesh>
        <mesh ref={ring} rotation={[0, 0.6, 0.2]} scale={0.85}>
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