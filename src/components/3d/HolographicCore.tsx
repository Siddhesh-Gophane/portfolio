import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import { sceneState } from '../../utils/scrollStore';

interface HolographicCoreProps {
  isMobile: boolean;
}

interface OrbitNode {
  radius: number;
  height: number;
  angle: number;
  speed: number;
  size: number;
  color: string;
  shape: 'octa' | 'box' | 'ico';
}

export const HolographicCore: React.FC<HolographicCoreProps> = ({ isMobile }) => {
  const rootRef = useRef<THREE.Group>(null);
  const outerWireRef = useRef<THREE.Mesh>(null);
  const innerCoreRef = useRef<THREE.Mesh>(null);
  const innerLatticeRef = useRef<THREE.Mesh>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const ring3Ref = useRef<THREE.Mesh>(null);
  const nodesGroupRef = useRef<THREE.Group>(null);

  const orbitNodes = useMemo<OrbitNode[]>(() => {
    const allNodes: OrbitNode[] = [
      { radius: 2.55, height: 0.9, angle: 0.4, speed: 0.34, size: 0.22, color: '#38BDF8', shape: 'octa' },
      { radius: 2.9, height: -0.75, angle: 1.5, speed: -0.28, size: 0.19, color: '#EF4444', shape: 'box' },
      { radius: 2.4, height: 1.35, angle: 2.6, speed: 0.41, size: 0.17, color: '#38BDF8', shape: 'ico' },
      { radius: 3.1, height: 0.2, angle: 3.7, speed: -0.24, size: 0.21, color: '#7DD3FC', shape: 'box' },
      { radius: 2.65, height: -1.25, angle: 4.9, speed: 0.36, size: 0.18, color: '#EF4444', shape: 'octa' },
      { radius: 2.85, height: 0.55, angle: 5.8, speed: -0.32, size: 0.16, color: '#38BDF8', shape: 'ico' },
    ];
    return isMobile ? allNodes.slice(0, 3) : allNodes;
  }, [isMobile]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const scroll = sceneState.scrollProgress;
    const velocityBoost = Math.min(Math.abs(sceneState.scrollVelocity) * 0.002, 0.08);

    // Smoothly shift core placement horizontally and subtly across scroll sections
    if (rootRef.current) {
      const baseDesktopX = isMobile ? 0 : 1.95 - Math.sin(scroll * Math.PI * 1.35) * 3.1;
      const baseY = isMobile ? 0.4 - scroll * 0.5 : 0.15 - scroll * 0.55;
      const targetX = baseDesktopX + sceneState.pointerX * 0.45;
      const targetY = baseY + sceneState.pointerY * 0.35;

      rootRef.current.position.x = THREE.MathUtils.lerp(rootRef.current.position.x, targetX, dt * 3.2);
      rootRef.current.position.y = THREE.MathUtils.lerp(rootRef.current.position.y, targetY, dt * 3.2);

      // Gentle tilt toward cursor
      const targetRotX = -sceneState.pointerY * 0.32 + scroll * 0.85;
      const targetRotY = sceneState.pointerX * 0.45 + scroll * Math.PI * 1.4;
      rootRef.current.rotation.x = THREE.MathUtils.lerp(rootRef.current.rotation.x, targetRotX, dt * 3.0);
      rootRef.current.rotation.y = THREE.MathUtils.lerp(rootRef.current.rotation.y, targetRotY, dt * 2.5);
    }

    if (outerWireRef.current) {
      outerWireRef.current.rotation.y += dt * (0.24 + velocityBoost);
      outerWireRef.current.rotation.x += dt * 0.11;
    }

    if (innerCoreRef.current) {
      innerCoreRef.current.rotation.y -= dt * (0.42 + velocityBoost * 1.5);
      innerCoreRef.current.rotation.z += dt * 0.2;
      const pulse = 1 + Math.sin(t * 2.2) * 0.045;
      innerCoreRef.current.scale.setScalar(pulse);
    }

    if (innerLatticeRef.current) {
      innerLatticeRef.current.rotation.x -= dt * 0.25;
      innerLatticeRef.current.rotation.y += dt * 0.32;
    }

    if (ring1Ref.current) {
      ring1Ref.current.rotation.z += dt * 0.28;
      ring1Ref.current.rotation.x = Math.PI / 2.6 + Math.sin(t * 0.45) * 0.16;
    }

    if (ring2Ref.current) {
      ring2Ref.current.rotation.z -= dt * 0.22;
      ring2Ref.current.rotation.y = Math.PI / 3.2 + Math.cos(t * 0.38) * 0.2;
    }

    if (ring3Ref.current) {
      ring3Ref.current.rotation.x += dt * 0.19;
      ring3Ref.current.rotation.y -= dt * 0.16;
    }

    if (nodesGroupRef.current) {
      nodesGroupRef.current.children.forEach((child, idx) => {
        const node = orbitNodes[idx];
        if (!node) return;
        const theta = node.angle + t * node.speed + scroll * 2.2;
        child.position.x = Math.cos(theta) * node.radius;
        child.position.z = Math.sin(theta) * node.radius;
        child.position.y = node.height + Math.sin(t * 1.2 + idx) * 0.22;
        child.rotation.x = t * 0.6 + idx;
        child.rotation.y = t * 0.8 + idx;
      });
    }
  });

  const coreScale = isMobile ? 0.72 : 1.02;

  return (
    <group ref={rootRef} scale={coreScale}>
      <Float speed={1.6} rotationIntensity={0.22} floatIntensity={0.35}>
        {/* Outer Holographic Polyhedron Wireframe */}
        <mesh ref={outerWireRef}>
          <icosahedronGeometry args={[1.65, isMobile ? 0 : 1]} />
          <meshStandardMaterial
            color="#38BDF8"
            emissive="#38BDF8"
            emissiveIntensity={1.25}
            wireframe
            transparent
            opacity={0.48}
            toneMapped={false}
          />
        </mesh>

        {/* Translucent Obsidian Glass Faceted Shell */}
        <mesh>
          <icosahedronGeometry args={[1.38, 0]} />
          <meshPhysicalMaterial
            color="#0B1220"
            metalness={0.35}
            roughness={0.14}
            transmission={isMobile ? 0 : 0.45}
            thickness={0.8}
            transparent
            opacity={isMobile ? 0.68 : 0.76}
            clearcoat={1}
            clearcoatRoughness={0.1}
          />
        </mesh>

        {/* Mid Crimson Energy Lattice */}
        <mesh ref={innerLatticeRef}>
          <octahedronGeometry args={[1.05, 0]} />
          <meshStandardMaterial
            color="#EF4444"
            emissive="#EF4444"
            emissiveIntensity={1.35}
            wireframe
            transparent
            opacity={0.62}
            toneMapped={false}
          />
        </mesh>

        {/* Central Glowing Core Polyhedron */}
        <mesh ref={innerCoreRef}>
          <dodecahedronGeometry args={[0.62, 0]} />
          <meshStandardMaterial
            color="#0F172A"
            emissive="#38BDF8"
            emissiveIntensity={1.65}
            metalness={0.85}
            roughness={0.18}
            toneMapped={false}
          />
        </mesh>

        {/* Gyroscopic Orbital Rings */}
        <mesh ref={ring1Ref} rotation={[Math.PI / 2.6, 0.2, 0]}>
          <torusGeometry args={[2.12, 0.016, 12, isMobile ? 48 : 96]} />
          <meshStandardMaterial
            color="#38BDF8"
            emissive="#38BDF8"
            emissiveIntensity={1.5}
            transparent
            opacity={0.7}
            toneMapped={false}
          />
        </mesh>

        <mesh ref={ring2Ref} rotation={[0.45, Math.PI / 3.2, 0.3]}>
          <torusGeometry args={[2.46, 0.012, 12, isMobile ? 48 : 96]} />
          <meshStandardMaterial
            color="#EF4444"
            emissive="#EF4444"
            emissiveIntensity={1.3}
            transparent
            opacity={0.55}
            toneMapped={false}
          />
        </mesh>

        {!isMobile && (
          <mesh ref={ring3Ref} rotation={[1.2, 0.6, 0.9]}>
            <torusGeometry args={[2.95, 0.008, 10, 96]} />
            <meshStandardMaterial
              color="#94A3B8"
              emissive="#38BDF8"
              emissiveIntensity={0.7}
              transparent
              opacity={0.35}
            />
          </mesh>
        )}
      </Float>

      {/* Floating Glassmorphic Tech Nodes */}
      <group ref={nodesGroupRef}>
        {orbitNodes.map((node, index) => (
          <group key={index}>
            {/* Glass outer shell */}
            <mesh>
              {node.shape === 'octa' && <octahedronGeometry args={[node.size, 0]} />}
              {node.shape === 'box' && <boxGeometry args={[node.size * 1.45, node.size * 1.45, node.size * 1.45]} />}
              {node.shape === 'ico' && <icosahedronGeometry args={[node.size, 0]} />}
              <meshStandardMaterial
                color="#0D1117"
                metalness={0.75}
                roughness={0.18}
                emissive={node.color}
                emissiveIntensity={0.45}
                transparent
                opacity={0.86}
              />
            </mesh>
            {/* Glowing wireframe rim */}
            <mesh scale={1.18}>
              {node.shape === 'octa' && <octahedronGeometry args={[node.size, 0]} />}
              {node.shape === 'box' && <boxGeometry args={[node.size * 1.45, node.size * 1.45, node.size * 1.45]} />}
              {node.shape === 'ico' && <icosahedronGeometry args={[node.size, 0]} />}
              <meshBasicMaterial color={node.color} wireframe transparent opacity={0.78} toneMapped={false} />
            </mesh>
          </group>
        ))}
      </group>

      {/* Subtle volumetric sparkles around core */}
      <Sparkles
        count={isMobile ? 24 : 55}
        scale={[6.5, 5.5, 5.5]}
        size={isMobile ? 1.8 : 2.4}
        speed={0.35}
        opacity={0.55}
        color="#38BDF8"
      />
    </group>
  );
};
