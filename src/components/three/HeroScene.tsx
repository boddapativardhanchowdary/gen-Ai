import React, { Component, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type { ThemeId } from '../../types';

interface SceneProps {
  theme: ThemeId;
  reducedMotion: boolean;
}

const THEME_PALETTE: Record<ThemeId, { primary: string; secondary: string; core: string }> = {
  obsidian: { primary: '#6366f1', secondary: '#06b6d4', core: '#a855f7' },
  nebula: { primary: '#d946ef', secondary: '#8b5cf6', core: '#f43f5e' },
  aurora: { primary: '#10b981', secondary: '#06b6d4', core: '#3b82f6' },
  solaris: { primary: '#4f46e5', secondary: '#0284c7', core: '#7c3aed' },
};

const NeuralCore: React.FC<SceneProps> = ({ theme, reducedMotion }) => {
  const groupRef = useRef<THREE.Group>(null);
  const innerRef = useRef<THREE.Mesh>(null);
  const cageRef = useRef<THREE.Mesh>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const satellitesRef = useRef<THREE.Group>(null);

  const colors = THEME_PALETTE[theme];

  const satellitePositions = useMemo(
    () => [
      new THREE.Vector3(2.2, 0.7, 0.5),
      new THREE.Vector3(-2.1, -0.6, 0.8),
      new THREE.Vector3(0.7, 1.9, -1.2),
      new THREE.Vector3(-1.1, 1.5, 1.3),
      new THREE.Vector3(1.6, -1.4, -0.9),
    ],
    []
  );

  useFrame((state, delta) => {
    if (reducedMotion) return;
    const t = state.clock.getElapsedTime();

    if (groupRef.current) {
      // Smooth pointer parallax
      const targetX = state.pointer.y * 0.22;
      const targetY = state.pointer.x * 0.35;
      groupRef.current.rotation.x += (targetX - groupRef.current.rotation.x) * (1 - Math.exp(-3.5 * delta));
      groupRef.current.rotation.y += (targetY - groupRef.current.rotation.y) * (1 - Math.exp(-3.5 * delta));
      groupRef.current.position.y = Math.sin(t * 0.85) * 0.14;
    }

    if (innerRef.current) {
      innerRef.current.rotation.y += delta * 0.35;
      innerRef.current.rotation.x += delta * 0.18;
      const pulse = 1 + Math.sin(t * 2.1) * 0.04;
      innerRef.current.scale.setScalar(pulse);
    }

    if (cageRef.current) {
      cageRef.current.rotation.y -= delta * 0.2;
      cageRef.current.rotation.z += delta * 0.12;
    }

    if (ring1Ref.current) {
      ring1Ref.current.rotation.z += delta * 0.32;
    }

    if (ring2Ref.current) {
      ring2Ref.current.rotation.z -= delta * 0.26;
    }

    if (satellitesRef.current) {
      satellitesRef.current.rotation.y += delta * 0.22;
      satellitesRef.current.rotation.x = Math.sin(t * 0.4) * 0.2;
    }
  });

  return (
    <group ref={groupRef} position={[0, 0.05, 0]}>
      {/* Inner faceted luminous core */}
      <mesh ref={innerRef}>
        <icosahedronGeometry args={[1.05, 1]} />
        <meshStandardMaterial
          color={colors.primary}
          emissive={colors.core}
          emissiveIntensity={0.65}
          metalness={0.85}
          roughness={0.18}
          flatShading
        />
      </mesh>

      {/* Outer wireframe geodesic lattice */}
      <mesh ref={cageRef}>
        <icosahedronGeometry args={[1.45, 2]} />
        <meshBasicMaterial
          color={colors.secondary}
          wireframe
          transparent
          opacity={0.28}
        />
      </mesh>

      {/* Tilted orbital ring 1 */}
      <mesh ref={ring1Ref} rotation={[Math.PI / 2.6, 0.35, 0]}>
        <torusGeometry args={[1.92, 0.014, 16, 120]} />
        <meshBasicMaterial color={colors.secondary} transparent opacity={0.62} />
      </mesh>

      {/* Tilted orbital ring 2 */}
      <mesh ref={ring2Ref} rotation={[-Math.PI / 3.2, -0.5, 0.3]}>
        <torusGeometry args={[2.25, 0.011, 16, 120]} />
        <meshBasicMaterial color={colors.primary} transparent opacity={0.45} />
      </mesh>

      {/* Floating geometric satellites */}
      <group ref={satellitesRef}>
        {satellitePositions.map((pos, idx) => (
          <mesh key={idx} position={pos}>
            <octahedronGeometry args={[0.09 + (idx % 2) * 0.03, 0]} />
            <meshStandardMaterial
              color={idx % 2 === 0 ? colors.secondary : colors.core}
              emissive={idx % 2 === 0 ? colors.secondary : colors.core}
              emissiveIntensity={0.9}
              roughness={0.2}
              metalness={0.9}
            />
          </mesh>
        ))}
      </group>
    </group>
  );
};

const StarField: React.FC<{ color: string; reducedMotion: boolean }> = ({
  color,
  reducedMotion,
}) => {
  const pointsRef = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const count = 280;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 3.2 + ((i * 73) % 100) * 0.05;
      const theta = i * 2.39996;
      const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.7;
      arr[i * 3 + 2] = r * Math.cos(phi);
    }
    return arr;
  }, []);

  useFrame((_, delta) => {
    if (reducedMotion || !pointsRef.current) return;
    pointsRef.current.rotation.y += delta * 0.035;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        color={color}
        size={0.038}
        transparent
        opacity={0.65}
        sizeAttenuation
      />
    </points>
  );
};

class WebGLErrorBoundary extends Component<
  { children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex h-full w-full items-center justify-center">
          <div className="h-56 w-56 rounded-full bg-gradient-to-tr from-indigo-500/25 via-cyan-400/20 to-purple-500/25 blur-2xl animate-pulse" />
        </div>
      );
    }
    return this.props.children;
  }
}

export const HeroScene: React.FC<SceneProps & { enabled: boolean }> = ({
  theme,
  reducedMotion,
  enabled,
}) => {
  const colors = THEME_PALETTE[theme];

  if (!enabled) {
    return (
      <div className="pointer-events-none flex h-full w-full items-center justify-center">
        <div
          className="h-64 w-64 rounded-full opacity-40 blur-3xl"
          style={{
            background: `radial-gradient(circle, ${colors.primary}, ${colors.secondary}, transparent)`,
          }}
        />
      </div>
    );
  }

  return (
    <WebGLErrorBoundary>
      <div className="h-full w-full">
        <Canvas
          dpr={[1, 1.75]}
          camera={{ position: [0, 0, 5.8], fov: 44 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        >
          <ambientLight intensity={0.65} />
          <pointLight position={[4, 4, 4]} intensity={2.4} color={colors.secondary} />
          <pointLight position={[-4, -3, 3]} intensity={1.8} color={colors.core} />
          <directionalLight position={[0, 5, 5]} intensity={1.2} color="#ffffff" />

          <NeuralCore theme={theme} reducedMotion={reducedMotion} />
          <StarField color={colors.secondary} reducedMotion={reducedMotion} />
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
};
