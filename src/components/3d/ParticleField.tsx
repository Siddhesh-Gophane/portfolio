import React, { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { sceneState } from '../../utils/scrollStore';

interface ParticleFieldProps {
  isMobile: boolean;
}

interface ParticleSeed {
  x: number;
  y: number;
  z: number;
  speed: number;
  phase: number;
  scale: number;
}

export const ParticleField: React.FC<ParticleFieldProps> = ({ isMobile }) => {
  const count = isMobile ? 85 : 220;
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const particles = useMemo<ParticleSeed[]>(() => {
    const items: ParticleSeed[] = [];
    for (let i = 0; i < count; i++) {
      // Deterministic pseudo-random distribution so rendering is consistent
      const t1 = Math.sin(i * 12.9898) * 43758.5453;
      const t2 = Math.sin(i * 78.233) * 43758.5453;
      const t3 = Math.sin(i * 39.425) * 43758.5453;
      const r1 = t1 - Math.floor(t1);
      const r2 = t2 - Math.floor(t2);
      const r3 = t3 - Math.floor(t3);

      const radius = 3.2 + r1 * 11.5;
      const theta = r2 * Math.PI * 2;
      const y = (r3 - 0.5) * 14;

      items.push({
        x: Math.cos(theta) * radius,
        y,
        z: Math.sin(theta) * radius - 2.2,
        speed: 0.15 + r1 * 0.45,
        phase: r2 * Math.PI * 2,
        scale: 0.014 + r3 * 0.032,
      });
    }
    return items;
  }, [count]);

  useEffect(() => {
    const mesh = meshRef.current;
    if (!mesh) return;
    const cyan = new THREE.Color('#38BDF8');
    const crimson = new THREE.Color('#EF4444');
    const slate = new THREE.Color('#94A3B8');

    for (let i = 0; i < count; i++) {
      if (i % 7 === 0) {
        mesh.setColorAt(i, crimson);
      } else if (i % 2 === 0) {
        mesh.setColorAt(i, cyan);
      } else {
        mesh.setColorAt(i, slate);
      }
    }
    if (mesh.instanceColor) {
      mesh.instanceColor.needsUpdate = true;
    }
  }, [count]);

  useFrame((state) => {
    const mesh = meshRef.current;
    if (!mesh) return;

    const elapsed = state.clock.elapsedTime;
    const scrollOffset = sceneState.scrollProgress * 3.8;
    const pointerParallaxX = sceneState.pointerX * 0.35;
    const pointerParallaxY = sceneState.pointerY * 0.25;

    for (let i = 0; i < count; i++) {
      const p = particles[i];
      const bob = Math.sin(elapsed * p.speed + p.phase) * 0.24;
      const driftX = Math.cos(elapsed * p.speed * 0.5 + p.phase) * 0.14;

      dummy.position.set(
        p.x + driftX + pointerParallaxX,
        p.y + bob + scrollOffset * 0.35 + pointerParallaxY,
        p.z
      );
      dummy.rotation.set(elapsed * 0.2 + p.phase, elapsed * 0.3, 0);
      const pulse = p.scale * (0.85 + 0.25 * Math.sin(elapsed * 1.4 + p.phase));
      dummy.scale.setScalar(pulse);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }

    mesh.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]} frustumCulled={false}>
      <octahedronGeometry args={[1, 0]} />
      <meshBasicMaterial toneMapped={false} transparent opacity={0.72} />
    </instancedMesh>
  );
};
