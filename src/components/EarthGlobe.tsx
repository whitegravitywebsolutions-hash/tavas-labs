"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Stars } from "@react-three/drei";
import * as THREE from "three";

function HolographicCore() {
  const coreRef = useRef<THREE.Group>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const ring3Ref = useRef<THREE.Mesh>(null);

  const satellites = useMemo(() => {
    return Array.from({ length: 18 }, (_, i) => {
      const angle = (i / 18) * Math.PI * 2;
      const radius = 2.05 + (i % 3) * 0.28;
      const y = Math.sin(i * 1.7) * 0.65;
      return {
        pos: [Math.cos(angle) * radius, y, Math.sin(angle) * radius] as [number, number, number],
        isOrange: i % 2 === 0,
      };
    });
  }, []);

  useFrame(({ clock, pointer }) => {
    const t = clock.getElapsedTime();
    if (coreRef.current) {
      coreRef.current.rotation.y = t * 0.22 + pointer.x * 0.3;
      coreRef.current.rotation.x = t * 0.08 + pointer.y * 0.18;
    }
    if (ring1Ref.current) {
      ring1Ref.current.rotation.z = t * 0.35;
      ring1Ref.current.rotation.x = 0.65;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.z = -t * 0.28;
      ring2Ref.current.rotation.y = 0.85;
    }
    if (ring3Ref.current) {
      ring3Ref.current.rotation.x = t * 0.22;
      ring3Ref.current.rotation.z = 0.45;
    }
  });

  return (
    <group>
      <group ref={coreRef}>
        {/* Inner luminous core */}
        <mesh>
          <icosahedronGeometry args={[1.18, 2]} />
          <meshStandardMaterial
            color="#0b2a59"
            emissive="#168BFF"
            emissiveIntensity={0.45}
            roughness={0.25}
            metalness={0.6}
          />
        </mesh>

        {/* Outer geodesic wireframe */}
        <mesh>
          <icosahedronGeometry args={[1.28, 2]} />
          <meshBasicMaterial color="#38BDF8" wireframe transparent opacity={0.45} />
        </mesh>

        {/* Orbiting data satellites */}
        {satellites.map((sat, idx) => (
          <mesh key={idx} position={sat.pos}>
            <sphereGeometry args={[0.04, 12, 12]} />
            <meshBasicMaterial color={sat.isOrange ? "#FF781F" : "#7DD3FC"} />
          </mesh>
        ))}
      </group>

      {/* Gyroscopic Orbital Ring 1 (Orange) */}
      <mesh ref={ring1Ref}>
        <torusGeometry args={[1.85, 0.022, 16, 120]} />
        <meshBasicMaterial color="#FF781F" transparent opacity={0.9} />
      </mesh>

      {/* Gyroscopic Orbital Ring 2 (Electric Blue) */}
      <mesh ref={ring2Ref}>
        <torusGeometry args={[2.15, 0.018, 16, 120]} />
        <meshBasicMaterial color="#168BFF" transparent opacity={0.85} />
      </mesh>

      {/* Gyroscopic Orbital Ring 3 (Cyan) */}
      <mesh ref={ring3Ref}>
        <torusGeometry args={[2.4, 0.012, 16, 120]} />
        <meshBasicMaterial color="#38BDF8" transparent opacity={0.55} />
      </mesh>
    </group>
  );
}

export default function EarthGlobe() {
  return (
    <div className="relative h-[380px] w-full sm:h-[460px] lg:h-[540px]">
      <div className="pointer-events-none absolute inset-0 rounded-full bg-[radial-gradient(circle_at_center,rgba(22,139,255,0.24)_0%,rgba(255,120,31,0.12)_45%,transparent_72%)] blur-2xl" />
      <Canvas camera={{ position: [0, 0, 6.2], fov: 46 }} dpr={[1, 2]}>
        <ambientLight intensity={1.1} />
        <pointLight position={[6, 4, 6]} intensity={2.4} color="#38BDF8" />
        <pointLight position={[-6, -4, 4]} intensity={1.8} color="#FF781F" />
        <Stars radius={40} depth={30} count={1100} factor={2.5} saturation={0} fade speed={0.8} />
        <HolographicCore />
        <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.35} />
      </Canvas>
    </div>
  );
}
