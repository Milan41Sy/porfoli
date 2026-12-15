import React, { useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import { soundEngine } from '../audio/soundEngine';
import { WebGLStage } from './WebGLStage';

interface Hero3DCanvasProps {
  mouseRef: React.MutableRefObject<{ x: number; y: number }>;
}

const CyberCoreArtifact: React.FC<{
  mouseRef: React.MutableRefObject<{ x: number; y: number }>;
  dragRef: React.MutableRefObject<{ rotX: number; rotY: number }>;
  surgeUntil: number;
}> = ({ mouseRef, dragRef, surgeUntil }) => {
  const groupRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const innerRef = useRef<THREE.Mesh>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);
  const ringCRef = useRef<THREE.Mesh>(null);
  const pulseRingRef = useRef<THREE.Mesh>(null);
  const lightRef = useRef<THREE.PointLight>(null);

  const shards = useMemo(
    () =>
      [
        [2.35, 0.9, 0.3],
        [-2.2, -0.75, 0.5],
        [0.4, 2.25, -0.7],
        [-0.75, -2.1, -0.4],
        [1.9, -1.5, -0.8],
        [-1.85, 1.55, 0.6],
      ] as [number, number, number][],
    []
  );

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    const remainingSurge = Math.max(0, surgeUntil - performance.now());
    const isSurging = remainingSurge > 0;
    const speedBoost = isSurging ? 3.1 : 1;

    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        dragRef.current.rotY + mouseRef.current.x * 0.55 + t * 0.14 * speedBoost,
        0.07
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        dragRef.current.rotX - mouseRef.current.y * 0.38,
        0.07
      );
    }

    if (coreRef.current) {
      coreRef.current.rotation.z += delta * 0.25 * speedBoost;
      coreRef.current.rotation.y += delta * 0.18 * speedBoost;
    }

    if (innerRef.current) {
      const pulse = 1 + Math.sin(t * (isSurging ? 11 : 2.6)) * 0.08;
      innerRef.current.scale.setScalar(pulse);
      innerRef.current.rotation.y -= delta * 0.8 * speedBoost;
    }

    if (ringARef.current) {
      ringARef.current.rotation.x = t * 0.55 * speedBoost;
      ringARef.current.rotation.y = t * 0.32;
    }
    if (ringBRef.current) {
      ringBRef.current.rotation.z = -t * 0.42 * speedBoost;
      ringBRef.current.rotation.x = Math.PI / 3 + Math.sin(t * 0.6) * 0.22;
    }
    if (ringCRef.current) {
      ringCRef.current.rotation.y = -t * 0.28 * speedBoost;
      ringCRef.current.rotation.z = Math.PI / 4;
    }
    if (pulseRingRef.current) {
      if (isSurging) {
        const p = 1 - remainingSurge / 950;
        const scale = 0.8 + p * 2.8;
        pulseRingRef.current.scale.setScalar(scale);
        const mat = pulseRingRef.current.material as THREE.MeshBasicMaterial;
        mat.opacity = (1 - p) * 0.85;
      } else {
        pulseRingRef.current.scale.setScalar(0.01);
        const mat = pulseRingRef.current.material as THREE.MeshBasicMaterial;
        mat.opacity = 0;
      }
    }
    if (lightRef.current) {
      lightRef.current.intensity = THREE.MathUtils.lerp(
        lightRef.current.intensity,
        isSurging ? 7.2 : 3.5,
        0.12
      );
    }
  });

  return (
    <group ref={groupRef}>
      <pointLight ref={lightRef} position={[0, 0, 0]} intensity={3.5} color="#FF2638" distance={8} />

      <Float speed={1.9} rotationIntensity={0.3} floatIntensity={0.55}>
        {/* Inner glowing energy core */}
        <mesh ref={innerRef}>
          <octahedronGeometry args={[0.72, 0]} />
          <meshStandardMaterial
            color="#FF2638"
            emissive="#FF2638"
            emissiveIntensity={2.2}
            roughness={0.2}
          />
        </mesh>

        {/* Brushed obsidian armored shell */}
        <mesh ref={coreRef}>
          <icosahedronGeometry args={[1.28, 1]} />
          <meshStandardMaterial
            color="#151515"
            metalness={0.92}
            roughness={0.22}
            wireframe
          />
        </mesh>

        {/* Faceted dark metallic core */}
        <mesh scale={1.06}>
          <dodecahedronGeometry args={[0.96, 0]} />
          <meshStandardMaterial
            color="#111111"
            metalness={0.94}
            roughness={0.18}
            flatShading
            transparent
            opacity={0.9}
          />
        </mesh>

        {/* Outer crimson lattice */}
        <mesh scale={1.52}>
          <icosahedronGeometry args={[1.15, 0]} />
          <meshBasicMaterial color="#FF2638" wireframe transparent opacity={0.34} />
        </mesh>

        {/* Industrial gimbal rings */}
        <mesh ref={ringARef}>
          <torusGeometry args={[2.02, 0.026, 14, 96]} />
          <meshStandardMaterial color="#FF2638" emissive="#FF2638" emissiveIntensity={1.6} />
        </mesh>

        <mesh ref={ringBRef}>
          <torusGeometry args={[2.35, 0.018, 14, 96]} />
          <meshStandardMaterial color="#858585" metalness={0.92} roughness={0.18} />
        </mesh>

        <mesh ref={ringCRef}>
          <torusGeometry args={[2.68, 0.012, 12, 96]} />
          <meshStandardMaterial color="#303030" metalness={0.85} roughness={0.3} />
        </mesh>

        {/* Shockwave pulse ring */}
        <mesh ref={pulseRingRef} scale={0.01}>
          <torusGeometry args={[1.1, 0.03, 12, 64]} />
          <meshBasicMaterial color="#FF2638" transparent opacity={0} />
        </mesh>

        {/* Orbiting metallic satellite shards */}
        {shards.map((pos, idx) => (
          <mesh key={idx} position={pos} rotation={[idx * 0.7, idx * 0.5, 0]}>
            <octahedronGeometry args={[idx % 2 === 0 ? 0.14 : 0.1, 0]} />
            <meshStandardMaterial
              color={idx % 2 === 0 ? '#EAEAEA' : '#FF2638'}
              emissive={idx % 2 === 0 ? '#000000' : '#FF2638'}
              emissiveIntensity={idx % 2 === 0 ? 0 : 1.5}
              metalness={0.85}
              roughness={0.2}
            />
          </mesh>
        ))}
      </Float>

      <Sparkles count={48} scale={6.2} size={2.2} speed={0.4} color="#FF2638" />
    </group>
  );
};

export const Hero3DCanvas: React.FC<Hero3DCanvasProps> = ({ mouseRef }) => {
  const [surgeUntil, setSurgeUntil] = useState(0);
  const [pulseCount, setPulseCount] = useState(0);
  const dragRef = useRef({ rotX: 0, rotY: 0 });
  const pointerState = useRef<{ active: boolean; x: number; y: number; moved: boolean }>({
    active: false,
    x: 0,
    y: 0,
    moved: false,
  });

  const triggerPulse = () => {
    soundEngine.playPulse();
    setSurgeUntil(performance.now() + 950);
    setPulseCount((c) => c + 1);
  };

  return (
    <div
      data-cursor="interactive"
      data-cursor-label="3D CORE"
      onPointerDown={(e) => {
        pointerState.current = { active: true, x: e.clientX, y: e.clientY, moved: false };
      }}
      onPointerMove={(e) => {
        if (!pointerState.current.active) return;
        const dx = e.clientX - pointerState.current.x;
        const dy = e.clientY - pointerState.current.y;
        if (Math.abs(dx) > 3 || Math.abs(dy) > 3) {
          pointerState.current.moved = true;
        }
        dragRef.current.rotY += dx * 0.01;
        dragRef.current.rotX = THREE.MathUtils.clamp(dragRef.current.rotX + dy * 0.008, -1.1, 1.1);
        pointerState.current.x = e.clientX;
        pointerState.current.y = e.clientY;
      }}
      onPointerUp={() => {
        if (pointerState.current.active && !pointerState.current.moved) {
          triggerPulse();
        }
        pointerState.current.active = false;
      }}
      onPointerLeave={() => {
        pointerState.current.active = false;
      }}
      role="button"
      tabIndex={0}
      aria-label="Interactive 3D identity core. Drag to rotate or click to trigger energy pulse."
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          triggerPulse();
        }
      }}
      className="cyber-panel cyber-brackets"
      style={{
        position: 'relative',
        width: '100%',
        height: 'clamp(360px, 52vh, 540px)',
        background: 'radial-gradient(circle at 50% 50%, rgba(255, 38, 56, 0.14) 0%, rgba(11, 11, 11, 0.94) 68%)',
        overflow: 'hidden',
        cursor: 'grab',
        touchAction: 'pan-y',
      }}
    >
      {/* HUD corner overlay */}
      <div
        className="font-mono-tech"
        style={{
          position: 'absolute',
          top: 14,
          left: 16,
          right: 16,
          display: 'flex',
          justifyContent: 'space-between',
          fontSize: 10,
          letterSpacing: '0.16em',
          color: '#858585',
          zIndex: 3,
          pointerEvents: 'none',
        }}
      >
        <span>3D ENTITY // KINETIC CORE</span>
        <span style={{ color: '#FF2638' }}>PULSES: {String(pulseCount).padStart(2, '0')}</span>
      </div>

      <WebGLStage
        cameraPosition={[0, 0, 6.2]}
        fov={44}
        dpr={[1, 1.75]}
        fallbackLabel="KINETIC CORE // 3D STANDBY"
      >
        <ambientLight intensity={0.45} />
        <directionalLight position={[4, 5, 4]} intensity={1.9} color="#ffffff" />
        <pointLight position={[-4, -2, 3]} intensity={2.4} color="#FF2638" />
        <CyberCoreArtifact mouseRef={mouseRef} dragRef={dragRef} surgeUntil={surgeUntil} />
      </WebGLStage>

      <div
        className="font-mono-tech"
        style={{
          position: 'absolute',
          bottom: 14,
          left: 16,
          right: 16,
          display: 'flex',
          justifyContent: 'space-between',
          fontSize: 10,
          letterSpacing: '0.16em',
          color: '#858585',
          zIndex: 3,
          pointerEvents: 'none',
        }}
      >
        <span>DRAG TO ROTATE // PARALLAX</span>
        <span style={{ color: '#EAEAEA' }}>[ CLICK CORE TO PULSE ]</span>
      </div>
    </div>
  );
};
