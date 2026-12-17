"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Stars } from "@react-three/drei";
import * as THREE from "three";

function createEarthTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  // Deep ocean background
  ctx.fillStyle = "#040f24";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Subtle lat/long grid
  ctx.strokeStyle = "rgba(22, 139, 255, 0.12)";
  ctx.lineWidth = 1;
  for (let x = 0; x < canvas.width; x += 64) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, canvas.height);
    ctx.stroke();
  }
  for (let y = 0; y < canvas.height; y += 64) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(canvas.width, y);
    ctx.stroke();
  }

  // Stylized illuminated continents
  const continents = [
    // North America
    { x: 200, y: 150, rx: 95, ry: 65, rot: -0.3 },
    // South America
    { x: 290, y: 320, rx: 55, ry: 85, rot: 0.2 },
    // Europe
    { x: 520, y: 135, rx: 60, ry: 40, rot: 0.1 },
    // Africa
    { x: 535, y: 270, rx: 65, ry: 85, rot: -0.1 },
    // Asia
    { x: 710, y: 165, rx: 135, ry: 75, rot: 0.15 },
    // Australia
    { x: 810, y: 355, rx: 50, ry: 35, rot: -0.2 },
  ];

  continents.forEach((c) => {
    ctx.save();
    ctx.translate(c.x, c.y);
    ctx.rotate(c.rot);
    const grad = ctx.createRadialGradient(0, 0, 10, 0, 0, c.rx);
    grad.addColorStop(0, "rgba(22, 139, 255, 0.45)");
    grad.addColorStop(0.7, "rgba(11, 45, 92, 0.65)");
    grad.addColorStop(1, "rgba(4, 15, 36, 0)");
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.ellipse(0, 0, c.rx, c.ry, 0, 0, Math.PI * 2);
    ctx.fill();

    // Illuminated city-light clusters
    for (let i = 0; i < 45; i++) {
      const angle = (i * 137.5 * Math.PI) / 180;
      const dist = Math.sqrt(i / 45) * 0.8;
      const px = Math.cos(angle) * c.rx * dist;
      const py = Math.sin(angle) * c.ry * dist;
      ctx.fillStyle = i % 3 === 0 ? "rgba(255, 120, 31, 0.85)" : "rgba(125, 211, 252, 0.8)";
      ctx.beginPath();
      ctx.arc(px, py, i % 4 === 0 ? 2.2 : 1.3, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  });

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

function GlobeCore() {
  const globeRef = useRef<THREE.Group>(null);
  const orbitOrangeRef = useRef<THREE.Mesh>(null);
  const orbitBlueRef = useRef<THREE.Mesh>(null);

  const earthTexture = useMemo(() => createEarthTexture(), []);

  // Infinity (lemniscate) curve for the glowing orbital rings
  const infinityGeo = useMemo(() => {
    const points: THREE.Vector3[] = [];
    const segments = 180;
    const scale = 2.75;
    for (let i = 0; i <= segments; i++) {
      const t = (i / segments) * Math.PI * 2;
      const denom = 1 + Math.sin(t) * Math.sin(t);
      const x = (scale * Math.cos(t)) / denom;
      const y = (scale * Math.sin(t) * Math.cos(t)) / denom;
      const z = Math.sin(t) * 0.65;
      points.push(new THREE.Vector3(x, y, z));
    }
    const curve = new THREE.CatmullRomCurve3(points, true);
    return new THREE.TubeGeometry(curve, 180, 0.028, 10, true);
  }, []);

  // Neural network nodes around the globe
  const nodes = useMemo(() => {
    const pts: [number, number, number][] = [];
    for (let i = 0; i < 48; i++) {
      const phi = Math.acos(-1 + (2 * i) / 48);
      const theta = Math.sqrt(48 * Math.PI) * phi;
      const r = 1.66;
      pts.push([
        r * Math.cos(theta) * Math.sin(phi),
        r * Math.sin(theta) * Math.sin(phi),
        r * Math.cos(phi),
      ]);
    }
    return pts;
  }, []);

  useFrame(({ clock, pointer }) => {
    const t = clock.getElapsedTime();
    if (globeRef.current) {
      globeRef.current.rotation.y = t * 0.14 + pointer.x * 0.25;
      globeRef.current.rotation.x = pointer.y * 0.12;
    }
    if (orbitOrangeRef.current) {
      orbitOrangeRef.current.rotation.z = Math.sin(t * 0.25) * 0.06 + 0.35;
      orbitOrangeRef.current.rotation.x = 0.25;
    }
    if (orbitBlueRef.current) {
      orbitBlueRef.current.rotation.z = -Math.sin(t * 0.25) * 0.06 - 0.35;
      orbitBlueRef.current.rotation.x = -0.25;
    }
  });

  return (
    <group>
      <group ref={globeRef}>
        {/* Realistic illuminated Earth sphere */}
        <mesh>
          <sphereGeometry args={[1.6, 64, 64]} />
          <meshStandardMaterial
            map={earthTexture ?? undefined}
            roughness={0.55}
            metalness={0.2}
            emissive="#091d3a"
            emissiveIntensity={0.45}
          />
        </mesh>

        {/* Deep blue atmospheric rim */}
        <mesh>
          <sphereGeometry args={[1.66, 48, 48]} />
          <meshBasicMaterial
            color="#168BFF"
            transparent
            opacity={0.12}
            side={THREE.BackSide}
          />
        </mesh>

        {/* Neural network nodes */}
        {nodes.map((pos, idx) => (
          <mesh key={idx} position={pos}>
            <sphereGeometry args={[0.024, 8, 8]} />
            <meshBasicMaterial color={idx % 3 === 0 ? "#FF781F" : "#38BDF8"} />
          </mesh>
        ))}
      </group>

      {/* Orange Infinity Orbit */}
      <mesh ref={orbitOrangeRef} geometry={infinityGeo}>
        <meshBasicMaterial color="#FF781F" transparent opacity={0.9} />
      </mesh>

      {/* Electric Blue Infinity Orbit */}
      <mesh ref={orbitBlueRef} geometry={infinityGeo}>
        <meshBasicMaterial color="#168BFF" transparent opacity={0.8} />
      </mesh>
    </group>
  );
}

export default function EarthGlobe() {
  return (
    <div className="relative h-[380px] w-full sm:h-[460px] lg:h-[540px]">
      <div className="pointer-events-none absolute inset-0 rounded-full bg-[radial-gradient(circle_at_center,rgba(22,139,255,0.2)_0%,rgba(255,120,31,0.1)_42%,transparent_72%)] blur-2xl" />
      <Canvas camera={{ position: [0, 0, 5.4], fov: 45 }} dpr={[1, 2]}>
        <ambientLight intensity={0.75} />
        <pointLight position={[6, 4, 6]} intensity={2.0} color="#168BFF" />
        <pointLight position={[-6, -4, 4]} intensity={1.5} color="#FF781F" />
        <Stars radius={40} depth={30} count={1000} factor={2.5} saturation={0} fade speed={0.8} />
        <GlobeCore />
        <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.3} />
      </Canvas>
    </div>
  );
}
