import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Stars } from "@react-three/drei";
import * as THREE from "three";

const GlobeWireframe = () => {
  const meshRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.15;
      meshRef.current.rotation.x += delta * 0.05;
    }
  });

  const points = useMemo(() => {
    const pts: [number, number, number][] = [];
    for (let i = 0; i < 80; i++) {
      const lat = Math.acos(2 * Math.random() - 1) - Math.PI / 2;
      const lon = Math.random() * Math.PI * 2;
      const r = 1.5;
      pts.push([r * Math.cos(lat) * Math.cos(lon), r * Math.sin(lat), r * Math.cos(lat) * Math.sin(lon)]);
    }
    return pts;
  }, []);

  const connections = useMemo(() => {
    const conns: { start: THREE.Vector3; end: THREE.Vector3 }[] = [];
    for (let i = 0; i < points.length; i++) {
      for (let j = i + 1; j < points.length; j++) {
        const d = new THREE.Vector3(...points[i]).distanceTo(new THREE.Vector3(...points[j]));
        if (d < 1.2 && Math.random() > 0.6) {
          conns.push({ start: new THREE.Vector3(...points[i]), end: new THREE.Vector3(...points[j]) });
        }
      }
    }
    return conns;
  }, [points]);

  return (
    <group ref={meshRef}>
      <mesh>
        <sphereGeometry args={[1.5, 24, 24]} />
        <meshBasicMaterial color="#00e5ff" wireframe transparent opacity={0.08} />
      </mesh>
      {points.map((pt, i) => (
        <mesh key={i} position={pt}>
          <sphereGeometry args={[0.02, 6, 6]} />
          <meshBasicMaterial color="#00e5ff" transparent opacity={0.6} />
        </mesh>
      ))}
      {connections.map((conn, i) => {
        const geometry = new THREE.BufferGeometry().setFromPoints([conn.start, conn.end]);
        return (
          <lineSegments key={i} geometry={geometry}>
            <lineBasicMaterial color="#00e5ff" transparent opacity={0.15} />
          </lineSegments>
        );
      })}
    </group>
  );
};

const Globe3D = () => (
  <div className="w-full h-full">
    <Canvas camera={{ position: [0, 0, 4], fov: 45 }}>
      <ambientLight intensity={0.2} />
      <Stars radius={50} depth={50} count={1000} factor={3} saturation={0} fade speed={1} />
      <GlobeWireframe />
    </Canvas>
  </div>
);

export default Globe3D;
