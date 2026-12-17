"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Stars } from "@react-three/drei";
import * as THREE from "three";

function GlobeCore() {
  const globeRef = useRef<THREE.Group>(null);
  const orbitOrangeRef = useRef<THREE.Mesh>(null);
  const orbitBlueRef = useRef<THREE.Mesh>(null);

  // Create infinity (lemniscate) curve for the glowing orbital rings
  const infinityGeo = useMemo(() => {
    const points: THREE.Vector3[] = [];
    const segments = 160;
    const scale = 2.65;
    for (let i = 0; i <= segments; i++) {
      const t = (i / segments) * Math.PI * 2;
      const denom = 1 + Math.sin(t) * Math.sin(t);
      const x = (scale * Math.cos(t)) / denom;
      const y = (scale * Math.sin(t) * Math.cos(t)) / denom;
      const z = Math.sin(t) * 0.65;
      points.push(new THREE.Vector3(x, y, z));
    }
    const curve = new THREE.CatmullRomCurve3(points, true);
    return new THREE.TubeGeometry(curve, 160, 0.025, 8, true);
  }, []);

  // Neural network nodes around the globe
  const nodes = useMemo(() => {
    const pts: [number, number, number][] = [];
    for (let i = 0; i < 42; i++) {
      const phi = Math.acos(-1 + (2 * i) / 42);
      const theta = Math.sqrt(42 * Math.PI) * phi;
      const r = 1.62;
      pts.push([
        r * Math.cos(theta) * Math.sin(phi),
        r * Math.sin(theta) * Math.sin(phi),
        r * Math.cos(phi),
      ]);
    }
    return pts;
  }, []);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (globeRef.current) {
      globeRef.current.rotation.y = t * 0.12;
    }
    if (orbitOrangeRef.current) {
      orbitOrangeRef.current.rotation.z = Math.sin(t * 0.25) * 0.08 + 0.35;
      orbitOrangeRef.current.rotation.x = 0.25;
    }
    if (orbitBlueRef.current) {
      orbitBlueRef.current.rotation.z = -Math.sin(t * 0.25) * 0.08 - 0.35;
      orbitBlueRef.current.rotation.x = -0.25;
    }
  });

  return (
    <group>
      <group ref={globeRef}>
        {/* Inner dark Earth sphere */}
        <mesh>
          <sphereGeometry args={[1.55, 48, 48]} />
          <meshStandardMaterial
            color="#071426"
            roughness={0.7}
            metalness={0.3}
            emissive="#0b2240"
            emissiveIntensity={0.45}
          />
        </mesh>

        {/* Glowing geometric wireframe */}
        <mesh>
          <sphereGeometry args={[1.57, 28, 28]} />
          <meshBasicMaterial
            color="#168BFF"
            wireframe
            transparent
            opacity={0.22}
          />
        </mesh>

        {/* Neural network nodes */}
        {nodes.map((pos, idx) => (
          <mesh key={idx} position={pos}>
            <sphereGeometry args={[0.025, 8, 8]} />
            <meshBasicMaterial color={idx % 3 === 0 ? "#FF781F" : "#168BFF"} />
          </mesh>
        ))}
      </group>

      {/* Orange Infinity Orbit */}
      <mesh ref={orbitOrangeRef} geometry={infinityGeo}>
        <meshBasicMaterial color="#FF781F" transparent opacity={0.85} />
      </mesh>

      {/* Electric Blue Infinity Orbit */}
      <mesh ref={orbitBlueRef} geometry={infinityGeo}>
        <meshBasicMaterial color="#168BFF" transparent opacity={0.75} />
      </mesh>
    </group>
  );
}

export default function EarthGlobe() {
  return (
    <div className="relative h-[360px] w-full sm:h-[440px] lg:h-[520px]">
      {/* Ambient radial glow behind globe */}
      <div className="pointer-events-none absolute inset-0 rounded-full bg-[radial-gradient(circle_at_center,rgba(22,139,255,0.18)_0%,rgba(255,120,31,0.08)_40%,transparent_70%)] blur-2xl" />
      <Canvas camera={{ position: [0, 0, 5.4], fov: 45 }} dpr={[1, 2]}>
        <ambientLight intensity={0.6} />
        <pointLight position={[6, 4, 6]} intensity={1.8} color="#168BFF" />
        <pointLight position={[-6, -4, 4]} intensity={1.4} color="#FF781F" />
        <Stars radius={40} depth={30} count={900} factor={2.5} saturation={0} fade speed={0.8} />
        <GlobeCore />
        <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.35} />
      </Canvas>
    </div>
  );
}
