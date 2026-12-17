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

  // Luminous deep-blue ocean
  const oceanGrad = ctx.createLinearGradient(0, 0, 0, canvas.height);
  oceanGrad.addColorStop(0, "#081d40");
  oceanGrad.addColorStop(0.5, "#0f356b");
  oceanGrad.addColorStop(1, "#081d40");
  ctx.fillStyle = oceanGrad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Crisp latitude/longitude grid
  ctx.strokeStyle = "rgba(56, 189, 248, 0.22)";
  ctx.lineWidth = 0.8;
  for (let x = 0; x < canvas.width; x += 48) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, canvas.height);
    ctx.stroke();
  }
  for (let y = 0; y < canvas.height; y += 48) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(canvas.width, y);
    ctx.stroke();
  }

  // Continents with glowing coastlines and city lights
  const continents = [
    { x: 195, y: 145, rx: 95, ry: 68, rot: -0.25 }, // North America
    { x: 290, y: 325, rx: 52, ry: 85, rot: 0.18 },  // South America
    { x: 515, y: 130, rx: 58, ry: 38, rot: 0.08 },  // Europe
    { x: 535, y: 270, rx: 64, ry: 88, rot: -0.08 }, // Africa
    { x: 715, y: 165, rx: 140, ry: 78, rot: 0.12 }, // Asia
    { x: 820, y: 355, rx: 48, ry: 34, rot: -0.2 },  // Australia
  ];

  continents.forEach((c) => {
    ctx.save();
    ctx.translate(c.x, c.y);
    ctx.rotate(c.rot);

    const grad = ctx.createRadialGradient(0, 0, 8, 0, 0, c.rx);
    grad.addColorStop(0, "rgba(125, 211, 252, 0.85)");
    grad.addColorStop(0.55, "rgba(22, 139, 255, 0.55)");
    grad.addColorStop(0.88, "rgba(255, 120, 31, 0.35)");
    grad.addColorStop(1, "rgba(8, 29, 64, 0)");
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.ellipse(0, 0, c.rx, c.ry, 0, 0, Math.PI * 2);
    ctx.fill();

    // City lights
    for (let i = 0; i < 60; i++) {
      const angle = (i * 137.5 * Math.PI) / 180;
      const dist = Math.sqrt(i / 60) * 0.85;
      const px = Math.cos(angle) * c.rx * dist;
      const py = Math.sin(angle) * c.ry * dist;
      ctx.fillStyle = i % 3 === 0 ? "rgba(255, 120, 31, 0.95)" : "rgba(186, 230, 253, 0.9)";
      ctx.beginPath();
      ctx.arc(px, py, i % 5 === 0 ? 2.4 : 1.2, 0, Math.PI * 2);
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

  const infinityGeo = useMemo(() => {
    const points: THREE.Vector3[] = [];
    const segments = 200;
    const scale = 2.4;
    for (let i = 0; i <= segments; i++) {
      const t = (i / segments) * Math.PI * 2;
      const denom = 1 + Math.sin(t) * Math.sin(t);
      const x = (scale * Math.cos(t)) / denom;
      const y = (scale * Math.sin(t) * Math.cos(t)) / denom;
      const z = Math.sin(t) * 0.65;
      points.push(new THREE.Vector3(x, y, z));
    }
    const curve = new THREE.CatmullRomCurve3(points, true);
    return new THREE.TubeGeometry(curve, 200, 0.026, 12, true);
  }, []);

  const nodes = useMemo(() => {
    const pts: [number, number, number][] = [];
    for (let i = 0; i < 52; i++) {
      const phi = Math.acos(-1 + (2 * i) / 52);
      const theta = Math.sqrt(52 * Math.PI) * phi;
      const r = 1.5;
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
      globeRef.current.rotation.y = t * 0.16 + pointer.x * 0.25;
      globeRef.current.rotation.x = pointer.y * 0.12;
    }
    if (orbitOrangeRef.current) {
      orbitOrangeRef.current.rotation.z = Math.sin(t * 0.28) * 0.06 + 0.35;
      orbitOrangeRef.current.rotation.x = 0.25;
    }
    if (orbitBlueRef.current) {
      orbitBlueRef.current.rotation.z = -Math.sin(t * 0.28) * 0.06 - 0.35;
      orbitBlueRef.current.rotation.x = -0.25;
    }
  });

  return (
    <group>
      <group ref={globeRef}>
        <mesh>
          <sphereGeometry args={[1.42, 64, 64]} />
          <meshStandardMaterial
            map={earthTexture ?? undefined}
            roughness={0.35}
            metalness={0.2}
            emissive="#164e96"
            emissiveIntensity={0.85}
          />
        </mesh>

        {/* Outer atmospheric rim */}
        <mesh>
          <sphereGeometry args={[1.5, 48, 48]} />
          <meshBasicMaterial
            color="#168BFF"
            transparent
            opacity={0.14}
            side={THREE.BackSide}
          />
        </mesh>

        {nodes.map((pos, idx) => (
          <mesh key={idx} position={pos}>
            <sphereGeometry args={[0.022, 8, 8]} />
            <meshBasicMaterial color={idx % 3 === 0 ? "#FF781F" : "#7DD3FC"} />
          </mesh>
        ))}
      </group>

      <mesh ref={orbitOrangeRef} geometry={infinityGeo}>
        <meshBasicMaterial color="#FF781F" transparent opacity={0.92} />
      </mesh>

      <mesh ref={orbitBlueRef} geometry={infinityGeo}>
        <meshBasicMaterial color="#168BFF" transparent opacity={0.85} />
      </mesh>
    </group>
  );
}

export default function EarthGlobe() {
  return (
    <div className="relative h-[380px] w-full sm:h-[460px] lg:h-[540px]">
      <div className="pointer-events-none absolute inset-0 rounded-full bg-[radial-gradient(circle_at_center,rgba(22,139,255,0.22)_0%,rgba(255,120,31,0.12)_42%,transparent_72%)] blur-2xl" />
      <Canvas camera={{ position: [0, 0, 6.4], fov: 46 }} dpr={[1, 2]}>
        <ambientLight intensity={1.25} />
        <pointLight position={[6, 4, 6]} intensity={2.6} color="#38BDF8" />
        <pointLight position={[-6, -4, 4]} intensity={1.9} color="#FF781F" />
        <Stars radius={40} depth={30} count={1100} factor={2.5} saturation={0} fade speed={0.8} />
        <GlobeCore />
        <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.32} />
      </Canvas>
    </div>
  );
}
