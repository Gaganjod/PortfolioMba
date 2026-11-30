'use client';

import { useMemo, useRef, type MutableRefObject } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

interface SceneProps {
  isMobile: boolean;
  scrollProgressRef: MutableRefObject<number>;
}

const NODE_DEFINITIONS = [
  { radius: 1.72, speed: 0.28, phase: 0.2, tiltX: 0.42, tiltZ: 0.24, color: '#22d3ee', size: 0.048 },
  { radius: 1.72, speed: 0.28, phase: 2.3, tiltX: 0.42, tiltZ: 0.24, color: '#60a5fa', size: 0.04 },
  { radius: 1.72, speed: 0.28, phase: 4.4, tiltX: 0.42, tiltZ: 0.24, color: '#22d3ee', size: 0.044 },
  { radius: 2.04, speed: -0.21, phase: 1.0, tiltX: -0.58, tiltZ: 0.35, color: '#3b82f6', size: 0.052 },
  { radius: 2.04, speed: -0.21, phase: 3.1, tiltX: -0.58, tiltZ: 0.35, color: '#22d3ee', size: 0.042 },
  { radius: 2.04, speed: -0.21, phase: 5.2, tiltX: -0.58, tiltZ: 0.35, color: '#93c5fd', size: 0.036 },
  { radius: 2.38, speed: 0.14, phase: 0.7, tiltX: 0.18, tiltZ: -0.62, color: '#22d3ee', size: 0.046 },
  { radius: 2.38, speed: 0.14, phase: 3.8, tiltX: 0.18, tiltZ: -0.62, color: '#60a5fa', size: 0.044 },
];

const BAR_COUNT = 20;

export function FinancialUniverseScene({ isMobile, scrollProgressRef }: SceneProps) {
  const { camera } = useThree();
  const assemblyRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const cageRef = useRef<THREE.Mesh>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const ring3Ref = useRef<THREE.Mesh>(null);
  const nodesRef = useRef<(THREE.Mesh | null)[]>([]);
  const barsRef = useRef<(THREE.Mesh | null)[]>([]);
  const particlesRef = useRef<THREE.Points>(null);

  const particlePositions = useMemo(() => {
    const count = isMobile ? 85 : 230;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      // Deterministic pseudo-random golden spiral + shell distribution
      const seed1 = Math.sin(i * 12.9898) * 43758.5453;
      const r1 = seed1 - Math.floor(seed1);
      const seed2 = Math.sin(i * 78.233) * 43758.5453;
      const r2 = seed2 - Math.floor(seed2);
      const seed3 = Math.sin(i * 45.164) * 43758.5453;
      const r3 = seed3 - Math.floor(seed3);

      const radius = 2.6 + r1 * 4.8;
      const theta = r2 * Math.PI * 2;
      const phi = Math.acos(2 * r3 - 1);

      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta) * 0.72;
      positions[i * 3 + 2] = radius * Math.cos(phi) - 0.8;
    }
    return positions;
  }, [isMobile]);

  const barConfigs = useMemo(() => {
    return Array.from({ length: BAR_COUNT }, (_, i) => {
      const angle = (i / BAR_COUNT) * Math.PI * 1.45 - Math.PI * 0.22;
      const radius = 1.88;
      return {
        x: Math.cos(angle) * radius,
        z: Math.sin(angle) * radius,
        angle,
        baseHeight: 0.24 + ((i * 7) % 11) * 0.048,
        isCyan: i % 3 === 0,
      };
    });
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const scroll = scrollProgressRef.current;
    const targetX = isMobile ? 0 : 1.72;
    const targetY = isMobile ? -0.35 : 0.04;

    // Smooth camera drift responding subtly to mouse and scroll progress
    const pointerX = state.pointer.x * (isMobile ? 0.16 : 0.42);
    const pointerY = state.pointer.y * (isMobile ? 0.12 : 0.28);

    camera.position.x = THREE.MathUtils.lerp(camera.position.x, pointerX, delta * 2.4);
    camera.position.y = THREE.MathUtils.lerp(
      camera.position.y,
      0.22 + pointerY - scroll * 0.85,
      delta * 2.4
    );
    camera.position.z = THREE.MathUtils.lerp(
      camera.position.z,
      (isMobile ? 7.9 : 6.45) - scroll * 1.35,
      delta * 2.4
    );
    camera.lookAt(isMobile ? 0 : 0.85, -scroll * 0.35, 0);

    if (assemblyRef.current) {
      assemblyRef.current.position.x = THREE.MathUtils.lerp(
        assemblyRef.current.position.x,
        targetX + pointerX * 0.35,
        delta * 3
      );
      assemblyRef.current.position.y = THREE.MathUtils.lerp(
        assemblyRef.current.position.y,
        targetY + Math.sin(t * 0.55) * 0.08 + pointerY * 0.25,
        delta * 3
      );
      assemblyRef.current.rotation.y = THREE.MathUtils.lerp(
        assemblyRef.current.rotation.y,
        t * 0.11 + state.pointer.x * 0.28,
        delta * 3
      );
      assemblyRef.current.rotation.x = THREE.MathUtils.lerp(
        assemblyRef.current.rotation.x,
        state.pointer.y * -0.18 + scroll * 0.35,
        delta * 3
      );
    }

    if (coreRef.current) {
      coreRef.current.rotation.y = t * 0.14;
      coreRef.current.rotation.z = t * 0.06;
    }

    if (cageRef.current) {
      cageRef.current.rotation.y = -t * 0.09;
      cageRef.current.rotation.x = t * 0.05;
    }

    if (ring1Ref.current) {
      ring1Ref.current.rotation.z = t * 0.16;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.z = -t * 0.12;
    }
    if (ring3Ref.current) {
      ring3Ref.current.rotation.z = t * 0.09;
    }

    // Orbit glowing financial nodes along tilted planes
    NODE_DEFINITIONS.forEach((node, idx) => {
      const mesh = nodesRef.current[idx];
      if (!mesh) return;
      const angle = t * node.speed + node.phase;
      const vec = new THREE.Vector3(
        Math.cos(angle) * node.radius,
        Math.sin(angle) * node.radius,
        0
      );
      vec.applyEuler(new THREE.Euler(node.tiltX, 0, node.tiltZ));
      mesh.position.copy(vec);
      const pulse = 1 + Math.sin(t * 2.2 + node.phase) * 0.18;
      mesh.scale.setScalar(pulse);
    });

    // Subtle animated 3D financial chart bars orbiting the lower arc
    barConfigs.forEach((bar, idx) => {
      const mesh = barsRef.current[idx];
      if (!mesh) return;
      const dynamicScale = 0.72 + Math.sin(t * 1.4 + idx * 0.48) * 0.32;
      const height = bar.baseHeight * dynamicScale;
      mesh.scale.y = height;
      mesh.position.y = -0.92 + height * 0.5;
    });

    if (particlesRef.current) {
      particlesRef.current.rotation.y = t * 0.025;
    }
  });

  return (
    <>
      <ambientLight intensity={0.35} color="#0f172a" />
      <directionalLight position={[5, 5, 5]} intensity={2.1} color="#60a5fa" />
      <pointLight position={[-4, -2, 4]} intensity={1.7} color="#22d3ee" />
      <directionalLight position={[0, 6, -4]} intensity={0.85} color="#e2e8f0" />

      {/* Subtle Spatial Particle Field */}
      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[particlePositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={isMobile ? 0.028 : 0.024}
          color="#93c5fd"
          transparent
          opacity={0.58}
          sizeAttenuation
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>

      {/* Main Financial Sphere Assembly */}
      <group ref={assemblyRef} scale={isMobile ? 0.76 : 1}>
        {/* Sculpted Obsidian-Navy Core */}
        <mesh ref={coreRef}>
          <icosahedronGeometry args={[1.14, 2]} />
          <meshPhysicalMaterial
            color="#09142e"
            metalness={0.86}
            roughness={0.22}
            clearcoat={1}
            clearcoatRoughness={0.14}
            emissive="#1d4ed8"
            emissiveIntensity={0.25}
          />
        </mesh>

        {/* Precision Geodesic Wireframe Lattice */}
        <mesh ref={cageRef}>
          <icosahedronGeometry args={[1.34, 2]} />
          <meshBasicMaterial
            color="#3b82f6"
            wireframe
            transparent
            opacity={0.26}
          />
        </mesh>

        {/* Orbital Ring 1 */}
        <group rotation={[0.42, 0, 0.24]}>
          <mesh ref={ring1Ref}>
            <torusGeometry args={[1.72, 0.008, 12, 120]} />
            <meshBasicMaterial color="#22d3ee" transparent opacity={0.55} />
          </mesh>
        </group>

        {/* Orbital Ring 2 */}
        <group rotation={[-0.58, 0, 0.35]}>
          <mesh ref={ring2Ref}>
            <torusGeometry args={[2.04, 0.007, 12, 120]} />
            <meshBasicMaterial color="#3b82f6" transparent opacity={0.42} />
          </mesh>
        </group>

        {/* Orbital Ring 3 */}
        <group rotation={[0.18, 0, -0.62]}>
          <mesh ref={ring3Ref}>
            <torusGeometry args={[2.38, 0.005, 12, 120]} />
            <meshBasicMaterial color="#94a3b8" transparent opacity={0.22} />
          </mesh>
        </group>

        {/* Glowing Financial Nodes */}
        {NODE_DEFINITIONS.map((node, idx) => (
          <mesh
            key={`node-${idx}`}
            ref={(el) => {
              nodesRef.current[idx] = el;
            }}
          >
            <sphereGeometry args={[node.size, 14, 14]} />
            <meshBasicMaterial color={node.color} />
          </mesh>
        ))}

        {/* Orbital Illuminated Chart Pillars */}
        {barConfigs.map((bar, idx) => (
          <mesh
            key={`bar-${idx}`}
            ref={(el) => {
              barsRef.current[idx] = el;
            }}
            position={[bar.x, -0.92, bar.z]}
            rotation={[0, -bar.angle, 0]}
          >
            <boxGeometry args={[0.048, 1, 0.048]} />
            <meshStandardMaterial
              color={bar.isCyan ? '#22d3ee' : '#3b82f6'}
              emissive={bar.isCyan ? '#22d3ee' : '#2563eb'}
              emissiveIntensity={0.65}
              transparent
              opacity={0.78}
              roughness={0.25}
              metalness={0.4}
            />
          </mesh>
        ))}
      </group>
    </>
  );
}
