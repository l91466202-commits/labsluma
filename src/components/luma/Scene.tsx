import { Canvas, useFrame } from '@react-three/fiber';
import { Center, Environment, Lightformer, Text3D } from '@react-three/drei';
import { Suspense, useEffect, useMemo, useRef } from 'react';
import { Color, Group, type Points, type ShaderMaterial } from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import font from '@/assets/luma-typeface.asset.json';

type Palette = { green: string; chrome: string; forest: string };

const PARTICLE_VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform vec3 uMouse;
  attribute float aSize;
  attribute float aPhase;
  attribute float aBand;
  attribute float aGreen;
  varying float vGlow;
  varying float vGreen;
  varying float vDepth;

  void main() {
    vec3 p = position;
    float t = uTime;
    float broadFold = sin(atan(p.y, p.x) * 3.0 + p.z * 4.1 + t * 0.26);
    float smallFold = sin(atan(p.y, p.x) * 7.0 - p.z * 3.0 - t * 0.14);
    float breathing = sin(t * 0.56 + aPhase) * 0.024;
    float current = sin(p.y * 8.0 + p.x * 3.0 + p.z * 2.5 - t * 1.6 + aPhase);
    float ridge = 0.065 * broadFold + 0.028 * smallFold + 0.012 * current;
    vec3 normal = normalize(p);
    p += normal * (ridge + breathing);
    p.x += sin(p.y * 2.4 + t * 0.23 + aPhase) * 0.018;
    p.y += cos(p.x * 2.8 - t * 0.19 + aPhase) * 0.014;
    p.xy += uMouse.xy * (0.02 + aBand * 0.018);

    vec4 viewPosition = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * viewPosition;
    gl_PointSize = aSize * (1.0 + 0.42 * current) * (8.0 / max(1.0, -viewPosition.z));
    vGlow = 0.52 + 0.48 * sin(aPhase + t * 1.15 + aBand * 4.0);
    vGreen = aGreen * (0.58 + 0.42 * max(0.0, current));
    vDepth = smoothstep(-0.9, 0.7, normal.z);
  }
`;

const PARTICLE_FRAGMENT_SHADER = /* glsl */ `
  uniform vec3 uSilver;
  uniform vec3 uGreen;
  uniform float uTime;
  varying float vGlow;
  varying float vGreen;
  varying float vDepth;

  void main() {
    vec2 point = gl_PointCoord - 0.5;
    float distanceToCenter = length(point);
    float softDot = 1.0 - smoothstep(0.13, 0.5, distanceToCenter);
    float core = 1.0 - smoothstep(0.0, 0.19, distanceToCenter);
    if (softDot < 0.025) discard;

    vec3 color = mix(uSilver * (0.42 + 0.52 * vDepth), uGreen, clamp(vGreen, 0.0, 0.82));
    float travelingPulse = 0.82 + 0.18 * sin(uTime * 1.4 + gl_FragCoord.x * 0.017 + gl_FragCoord.y * 0.012);
    float alpha = softDot * (0.5 + 0.5 * vGlow) * travelingPulse;
    float brightness = 0.62 + core * 1.55 + vGreen * 0.55;
    gl_FragColor = vec4(color * brightness, alpha);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

function makeBrainParticles(count: number) {
  const positions = new Float32Array(count * 3);
  const sizes = new Float32Array(count);
  const phases = new Float32Array(count);
  const bands = new Float32Array(count);
  const green = new Float32Array(count);
  let seed = 5193;
  const random = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  for (let i = 0; i < count; i++) {
    const vertical = random() * 2 - 1;
    const angle = random() * Math.PI * 2;
    const shell = Math.sqrt(1 - vertical * vertical);
    const foldA = Math.sin(angle * 3 + vertical * 4.2);
    const foldB = Math.sin(angle * 6 - vertical * 3.4 + 0.8);
    const lobe = Math.cos(angle * 2 + vertical * 1.8);
    const radius = 1.18 + foldA * 0.105 + foldB * 0.055 + lobe * 0.035 + (random() - 0.5) * 0.06;
    const brainSplit = 0.055 * Math.cos(angle * 2);

    positions[i * 3] = Math.cos(angle) * shell * radius + Math.sign(Math.cos(angle)) * brainSplit;
    positions[i * 3 + 1] = vertical * radius * 0.89;
    positions[i * 3 + 2] = Math.sin(angle) * shell * radius * 0.79;
    sizes[i] = 1.25 + Math.pow(random(), 3.0) * 2.6;
    phases[i] = random() * Math.PI * 2;
    bands[i] = (foldA + 1) * 0.5;
    green[i] = random() > 0.91 && (Math.abs(foldA) > 0.53 || Math.abs(foldB) > 0.72) ? 0.62 + random() * 0.34 : random() * 0.1;
  }

  return { positions, sizes, phases, bands, green };
}

function ParticleBrain({ palette }: { palette: Palette }) {
  const points = useRef<Points>(null);
  const material = useRef<ShaderMaterial>(null);
  const particleData = useMemo(() => makeBrainParticles(17500), []);
  const uniforms = useMemo(() => ({
    uTime: { value: 0 },
    uMouse: { value: { x: 0, y: 0, z: 0 } },
    uSilver: { value: new Color(palette.chrome) },
    uGreen: { value: new Color(palette.green) },
  }), [palette.chrome, palette.green]);

  useFrame(({ clock, pointer }) => {
    const t = clock.getElapsedTime();
    if (material.current) {
      material.current.uniforms.uTime.value = t;
      material.current.uniforms.uMouse.value.x += (pointer.x - material.current.uniforms.uMouse.value.x) * 0.035;
      material.current.uniforms.uMouse.value.y += (pointer.y - material.current.uniforms.uMouse.value.y) * 0.035;
    }
    if (points.current) {
      points.current.rotation.y = Math.sin(t * 0.18) * 0.19 + t * 0.065;
      points.current.rotation.x = Math.sin(t * 0.21) * 0.075;
      points.current.rotation.z = Math.sin(t * 0.12) * 0.035;
      points.current.position.y = Math.sin(t * 0.65) * 0.045;
    }
  });

  return <points ref={points}>
    <bufferGeometry>
      <bufferAttribute attach="attributes-position" args={[particleData.positions, 3]} />
      <bufferAttribute attach="attributes-aSize" args={[particleData.sizes, 1]} />
      <bufferAttribute attach="attributes-aPhase" args={[particleData.phases, 1]} />
      <bufferAttribute attach="attributes-aBand" args={[particleData.bands, 1]} />
      <bufferAttribute attach="attributes-aGreen" args={[particleData.green, 1]} />
    </bufferGeometry>
    <shaderMaterial
      ref={material}
      uniforms={uniforms}
      vertexShader={PARTICLE_VERTEX_SHADER}
      fragmentShader={PARTICLE_FRAGMENT_SHADER}
      transparent
      depthWrite={false}
    />
  </points>;
}

function AmbientDust({ palette }: { palette: Palette }) {
  const dust = useRef<Points>(null);
  const data = useMemo(() => makeBrainParticles(1150), []);
  const dustPositions = useMemo(() => data.positions.map((value, index) => value * (index % 3 === 2 ? 1.52 : 1.42)), [data.positions]);
  useFrame(({ clock, pointer }) => {
    if (!dust.current) return;
    const t = clock.getElapsedTime();
    dust.current.rotation.y = t * 0.035;
    dust.current.rotation.x = Math.sin(t * 0.16) * 0.025;
    dust.current.position.x += (pointer.x * 0.07 - dust.current.position.x) * 0.025;
    dust.current.position.y += (pointer.y * 0.05 - dust.current.position.y) * 0.025;
  });
  return <points ref={dust}>
    <bufferGeometry>
      <bufferAttribute attach="attributes-position" args={[dustPositions, 3]} />
    </bufferGeometry>
    <pointsMaterial color={palette.forest} size={0.012} transparent opacity={0.3} depthWrite={false} sizeAttenuation />
  </points>;
}

function Sculpture({ miniature = false }: { miniature?: boolean }) {
  const group = useRef<Group>(null);
  const scroll = useRef({ value: 0 });
  const palette = useMemo(() => {
    const css = getComputedStyle(document.documentElement);
    return { green: css.getPropertyValue('--scene-green').trim(), chrome: css.getPropertyValue('--scene-chrome').trim(), forest: css.getPropertyValue('--scene-forest').trim() };
  }, []);

  useEffect(() => {
    if (miniature) return;
    gsap.registerPlugin(ScrollTrigger);
    const tween = gsap.to(scroll.current, { value: 1, ease: 'none', scrollTrigger: { trigger: '#home', start: 'top top', end: 'bottom top', scrub: 1 } });
    return () => { tween.scrollTrigger?.kill(); tween.kill(); };
  }, [miniature]);

  useFrame(({ clock, pointer }, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05);
    if (!group.current) return;
    const t = clock.getElapsedTime();
    group.current.rotation.y += dt * (miniature ? 0.035 : 0.018);
    group.current.rotation.y += (pointer.x * 0.1 + scroll.current.value * 0.24 - group.current.rotation.y) * Math.min(dt, 0.04) * 1.6;
    group.current.rotation.x += (-pointer.y * 0.055 + scroll.current.value * 0.1 - group.current.rotation.x) * Math.min(dt, 0.04) * 1.4;
    group.current.position.y = Math.sin(t * 0.54) * 0.08;
    group.current.scale.setScalar((miniature ? 0.8 : 0.94) * (1 - scroll.current.value * 0.12));
  });

  return <>
    <group ref={group} rotation={[0.08, 0.08, -0.04]}>
      <ParticleBrain palette={palette} />
      {!miniature && <AmbientDust palette={palette} />}
    </group>
    {!miniature && <Suspense fallback={null}>
      <Center position={[0, -2.0, -2]}>
        <Text3D font={font.url} size={0.56} height={0.06} bevelEnabled bevelSize={0.01} bevelThickness={0.015}>
          MADLAB<meshStandardMaterial color={palette.forest} metalness={0.5} roughness={0.45} />
        </Text3D>
      </Center>
    </Suspense>}
    <ambientLight intensity={0.72} />
    <directionalLight position={[4, 5, 5]} intensity={1.8} />
    <Environment resolution={128}>
      <Lightformer intensity={2.5} position={[0, 4, 3]} scale={[8, 5, 1]} />
      <Lightformer intensity={1.5} position={[-4, 0, 2]} rotation-y={Math.PI / 2} scale={[6, 3, 1]} />
      <Lightformer intensity={1.2} color={palette.green} position={[4, -2, 0]} rotation-y={-Math.PI / 2} scale={[6, 2, 1]} />
    </Environment>
  </>;
}

export default function Scene({ miniature = false }: { miniature?: boolean }) {
  return <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, miniature ? 4.4 : 5.5], fov: 42 }} gl={{ alpha: true, antialias: true, powerPreference: 'low-power' }} aria-label="Animated silver and neon-green particle brain">
    <Suspense fallback={null}><Sculpture miniature={miniature} /></Suspense>
  </Canvas>;
}