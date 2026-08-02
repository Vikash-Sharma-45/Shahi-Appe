import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';

/* ---------- Single Appe Sphere ---------- */
function AppeSphere({ position, scale, speed, distort }) {
  const meshRef = useRef();
  const { pointer } = useThree();

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.elapsedTime;

    // Subtle rotation
    meshRef.current.rotation.x = Math.sin(t * speed * 0.3) * 0.15;
    meshRef.current.rotation.y += 0.003;

    // Subtle mouse follow
    meshRef.current.position.x = position[0] + pointer.x * 0.15;
    meshRef.current.position.y = position[1] + pointer.y * 0.1;
  });

  return (
    <Float speed={speed} rotationIntensity={0.3} floatIntensity={0.5}>
      <mesh ref={meshRef} position={position} scale={scale} castShadow>
        <sphereGeometry args={[1, 32, 32]} />
        <MeshDistortMaterial
          color="#C4873B"
          roughness={0.55}
          metalness={0.15}
          distort={distort}
          speed={1.5}
          envMapIntensity={0.5}
        />
      </mesh>
    </Float>
  );
}

/* ---------- Appe Cluster ---------- */
function AppeCluster() {
  const groupRef = useRef();
  const { pointer } = useThree();

  // Generate sphere positions in a clustered plate-like arrangement
  const spheres = useMemo(() => [
    { pos: [0, 0, 0], scale: 0.55, speed: 1.2, distort: 0.2 },
    { pos: [1.1, 0.2, 0.3], scale: 0.48, speed: 1.5, distort: 0.25 },
    { pos: [-1.0, 0.1, 0.2], scale: 0.5, speed: 1.3, distort: 0.18 },
    { pos: [0.5, -0.9, 0.1], scale: 0.45, speed: 1.6, distort: 0.22 },
    { pos: [-0.6, -0.8, -0.1], scale: 0.47, speed: 1.4, distort: 0.2 },
    { pos: [0.9, 0.9, -0.3], scale: 0.42, speed: 1.7, distort: 0.15 },
    { pos: [-0.9, 0.8, -0.2], scale: 0.44, speed: 1.1, distort: 0.23 },
    { pos: [0.1, 1.0, 0.4], scale: 0.4, speed: 1.8, distort: 0.19 },
    { pos: [-0.2, -0.3, 0.6], scale: 0.38, speed: 1.5, distort: 0.17 },
  ], []);

  useFrame(() => {
    if (!groupRef.current) return;
    // Subtle group rotation following mouse
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      pointer.x * 0.3,
      0.02
    );
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      -pointer.y * 0.2,
      0.02
    );
  });

  return (
    <group ref={groupRef}>
      {spheres.map((s, i) => (
        <AppeSphere
          key={i}
          position={s.pos}
          scale={s.scale}
          speed={s.speed}
          distort={s.distort}
        />
      ))}
    </group>
  );
}

/* ---------- Lights ---------- */
function Lighting() {
  return (
    <>
      <ambientLight intensity={0.6} color="#FBF1DD" />
      <directionalLight
        position={[5, 5, 5]}
        intensity={1.2}
        color="#FFEECA"
        castShadow
      />
      <pointLight position={[-3, 2, 4]} intensity={0.5} color="#DD8A3C" />
      <pointLight position={[3, -2, -3]} intensity={0.3} color="#B8862F" />
    </>
  );
}

/* ---------- Main Scene Export ---------- */
export default function AppeScene() {
  // Graceful degradation for low-end devices
  const isLowEnd = typeof navigator !== 'undefined' &&
    navigator.hardwareConcurrency && navigator.hardwareConcurrency < 4;

  const prefersReducedMotion = typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (isLowEnd || prefersReducedMotion) {
    return (
      <div style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '6rem',
        opacity: 0.3,
        userSelect: 'none',
      }}>
        🟤
      </div>
    );
  }

  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 45 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true }}
      style={{ pointerEvents: 'auto' }}
    >
      <Lighting />
      <AppeCluster />
    </Canvas>
  );
}
