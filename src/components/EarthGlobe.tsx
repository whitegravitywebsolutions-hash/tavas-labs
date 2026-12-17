"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Stars } from "@react-three/drei";
import * as THREE from "three";

function SemiconductorChip() {
  const chipRef = useRef<THREE.Group>(null);
  const pulseRingRef = useRef<THREE.Mesh>(null);

  // Pins along all 4 edges of the chip
  const pins = useMemo(() => {
    const list: { pos: [number, number, number]; rot: [number, number, number]; isOrange: boolean }[] = [];
    const count = 9;
    const spacing = 0.24;
    const offset = ((count - 1) * spacing) / 2;

    for (let i = 0; i < count; i++) {
      const p = i * spacing - offset;
      // Top & Bottom edges
      list.push({ pos: [p, 0, 1.32], rot: [0, 0, 0], isOrange: i % 3 === 0 });
      list.push({ pos: [p, 0, -1.32], rot: [0, 0, 0], isOrange: i % 3 === 1 });
      // Left & Right edges
      list.push({ pos: [1.32, 0, p], rot: [0, Math.PI / 2, 0], isOrange: i % 3 === 2 });
      list.push({ pos: [-1.32, 0, p], rot: [0, Math.PI / 2, 0], isOrange: i % 3 === 0 });
    }
    return list;
  }, []);

  // Floating data particles above the chip
  const particles = useMemo(() => {
    return Array.from({ length: 24 }, (_, i) => {
      const angle = (i / 24) * Math.PI * 2;
      const r = 0.9 + (i % 4) * 0.35;
      return {
        pos: [Math.cos(angle) * r, 0.45 + (i % 3) * 0.25, Math.sin(angle) * r] as [number, number, number],
        isOrange: i % 2 === 0,
      };
    });
  }, []);

  useFrame(({ clock, pointer }) => {
    const t = clock.getElapsedTime();
    if (chipRef.current) {
      chipRef.current.position.y = Math.sin(t * 1.1) * 0.1;
      chipRef.current.rotation.y = Math.sin(t * 0.35) * 0.25 + pointer.x * 0.35;
      chipRef.current.rotation.x = 0.52 + pointer.y * 0.2;
    }
    if (pulseRingRef.current) {
      const s = 1 + Math.sin(t * 2.2) * 0.08;
      pulseRingRef.current.scale.set(s, s, 1);
    }
  });

  return (
    <group ref={chipRef} rotation={[0.52, -0.3, 0]}>
      {/* Main Silicon Substrate */}
      <mesh>
        <boxGeometry args={[2.45, 0.16, 2.45]} />
        <meshStandardMaterial
          color="#071426"
          roughness={0.3}
          metalness={0.75}
          emissive="#0b2447"
          emissiveIntensity={0.4}
        />
      </mesh>

      {/* Glowing Blue Circuit Border */}
      <mesh position={[0, 0.09, 0]}>
        <boxGeometry args={[2.15, 0.02, 2.15]} />
        <meshBasicMaterial color="#168BFF" wireframe transparent opacity={0.45} />
      </mesh>

      {/* Inner Raised Processor Die */}
      <mesh position={[0, 0.15, 0]}>
        <boxGeometry args={[1.25, 0.14, 1.25]} />
        <meshStandardMaterial
          color="#0B192A"
          roughness={0.2}
          metalness={0.85}
          emissive="#168BFF"
          emissiveIntensity={0.35}
        />
      </mesh>

      {/* Central Pulsing Orange AI Core */}
      <mesh position={[0, 0.24, 0]}>
        <cylinderGeometry args={[0.36, 0.36, 0.04, 32]} />
        <meshBasicMaterial color="#FF781F" />
      </mesh>

      {/* Pulsing Energy Ring */}
      <mesh ref={pulseRingRef} position={[0, 0.24, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.48, 0.54, 48]} />
        <meshBasicMaterial color="#38BDF8" transparent opacity={0.85} side={THREE.DoubleSide} />
      </mesh>

      {/* Glowing Pins & Radiating Circuit Traces around all 4 sides */}
      {pins.map((pin, idx) => (
        <group key={idx}>
          <mesh position={pin.pos} rotation={pin.rot}>
            <boxGeometry args={[0.07, 0.05, 0.24]} />
            <meshStandardMaterial
              color={pin.isOrange ? "#FF781F" : "#38BDF8"}
              emissive={pin.isOrange ? "#FF781F" : "#168BFF"}
              emissiveIntensity={0.95}
              metalness={0.8}
              roughness={0.2}
            />
          </mesh>
          {/* Radiating circuit trace */}
          <mesh
            position={[
              pin.pos[0] * 1.48,
              -0.02,
              pin.pos[2] * 1.48,
            ]}
            rotation={pin.rot}
          >
            <boxGeometry args={[0.022, 0.012, 1.15]} />
            <meshBasicMaterial
              color={pin.isOrange ? "#FF781F" : "#168BFF"}
              transparent
              opacity={0.55}
            />
          </mesh>
        </group>
      ))}

      {/* Floating Data Nodes */}
      {particles.map((pt, idx) => (
        <mesh key={idx} position={pt.pos}>
          <sphereGeometry args={[0.03, 10, 10]} />
          <meshBasicMaterial color={pt.isOrange ? "#FF781F" : "#7DD3FC"} />
        </mesh>
      ))}
    </group>
  );
}

export default function EarthGlobe() {
  return (
    <div className="relative h-[380px] w-full sm:h-[460px] lg:h-[540px]">
      <div className="pointer-events-none absolute inset-0 rounded-full bg-[radial-gradient(circle_at_center,rgba(22,139,255,0.22)_0%,rgba(255,120,31,0.14)_45%,transparent_72%)] blur-2xl" />
      <Canvas camera={{ position: [0, 0.6, 5.2], fov: 45 }} dpr={[1, 2]}>
        <ambientLight intensity={1.1} />
        <pointLight position={[5, 5, 5]} intensity={2.5} color="#38BDF8" />
        <pointLight position={[-5, -3, 4]} intensity={2.0} color="#FF781F" />
        <Stars radius={40} depth={30} count={950} factor={2.5} saturation={0} fade speed={0.8} />
        <SemiconductorChip />
        <OrbitControls enableZoom={false} enablePan={false} />
      </Canvas>
    </div>
  );
}
