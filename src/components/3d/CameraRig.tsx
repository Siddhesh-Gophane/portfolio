import React, { useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { sceneState } from '../../utils/scrollStore';

interface CameraRigProps {
  isMobile: boolean;
}

/**
 * Synchronizes 3D camera orbit, zoom, and dynamic rim lighting accents
 * with Lenis scroll progress and pointer parallax.
 */
export const CameraRig: React.FC<CameraRigProps> = ({ isMobile }) => {
  const { camera } = useThree();
  const cyanLightRef = useRef<THREE.PointLight>(null);
  const crimsonLightRef = useRef<THREE.PointLight>(null);
  const rimSpotRef = useRef<THREE.DirectionalLight>(null);

  const lookAtTarget = useMemo(() => new THREE.Vector3(0, 0, 0), []);
  const cyanColor = useMemo(() => new THREE.Color('#38BDF8'), []);
  const crimsonColor = useMemo(() => new THREE.Color('#EF4444'), []);
  const blendedColor = useMemo(() => new THREE.Color('#38BDF8'), []);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const scroll = sceneState.scrollProgress;

    // Camera orbit + smooth zoom based on scroll depth
    const baseZ = isMobile ? 8.8 : 6.9;
    const targetX = Math.sin(scroll * Math.PI * 1.2) * (isMobile ? 1.1 : 1.85) + sceneState.pointerX * 0.55;
    const targetY = -scroll * 1.1 + sceneState.pointerY * 0.42 + Math.sin(t * 0.35) * 0.12;
    const targetZ = baseZ - Math.sin(scroll * Math.PI) * 1.15;

    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetX, dt * 2.6);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetY, dt * 2.6);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetZ, dt * 2.6);

    lookAtTarget.x = THREE.MathUtils.lerp(lookAtTarget.x, isMobile ? 0 : 0.45 - scroll * 0.9, dt * 2.4);
    lookAtTarget.y = THREE.MathUtils.lerp(lookAtTarget.y, -scroll * 0.35, dt * 2.4);
    camera.lookAt(lookAtTarget);

    // Shift dynamic rim lighting intensity & position as user scrolls across sections
    const accentWave = (Math.sin(scroll * Math.PI * 2.4) + 1) * 0.5; // oscillates 0..1 across sections

    if (cyanLightRef.current) {
      cyanLightRef.current.position.x = 4.2 * Math.cos(t * 0.28 + scroll * 3.0);
      cyanLightRef.current.position.y = 2.6 + Math.sin(t * 0.4) * 0.8;
      cyanLightRef.current.intensity = THREE.MathUtils.lerp(42, 72, 1 - accentWave);
    }

    if (crimsonLightRef.current) {
      crimsonLightRef.current.position.x = -4.2 * Math.cos(t * 0.24 - scroll * 2.6);
      crimsonLightRef.current.position.y = -2.2 + Math.cos(t * 0.36) * 0.9;
      crimsonLightRef.current.intensity = THREE.MathUtils.lerp(32, 68, accentWave);
    }

    if (rimSpotRef.current) {
      blendedColor.copy(cyanColor).lerp(crimsonColor, accentWave * 0.72);
      rimSpotRef.current.color.copy(blendedColor);
    }
  });

  return (
    <>
      <ambientLight intensity={0.28} color="#cbd5e1" />
      <directionalLight ref={rimSpotRef} position={[3.5, 5.5, 4.5]} intensity={1.65} color="#38BDF8" />
      <pointLight ref={cyanLightRef} position={[4.5, 2.5, 3.5]} intensity={55} distance={18} decay={2} color="#38BDF8" />
      <pointLight
        ref={crimsonLightRef}
        position={[-4.5, -2.2, 2.8]}
        intensity={45}
        distance={18}
        decay={2}
        color="#EF4444"
      />
    </>
  );
};
