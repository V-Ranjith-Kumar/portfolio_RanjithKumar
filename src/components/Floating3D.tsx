import { Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Icosahedron, MeshDistortMaterial, Octahedron, TorusKnot } from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";
import { useIsMobile } from "@/hooks/use-mobile";

const Knot = ({ position }: { position: [number, number, number] }) => {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((_, dt) => {
    if (ref.current) {
      ref.current.rotation.x += dt * 0.2;
      ref.current.rotation.y += dt * 0.3;
    }
  });
  return (
    <Float speed={1.5} rotationIntensity={1} floatIntensity={2}>
      <TorusKnot ref={ref} args={[0.6, 0.18, 128, 32]} position={position}>
        <MeshDistortMaterial color="#a855f7" emissive="#7f00ff" emissiveIntensity={0.6} distort={0.35} speed={2} roughness={0.2} metalness={0.8} />
      </TorusKnot>
    </Float>
  );
};

const Orb = ({ position }: { position: [number, number, number] }) => (
  <Float speed={2} rotationIntensity={2} floatIntensity={3}>
    <Icosahedron args={[0.55, 0]} position={position}>
      <MeshDistortMaterial color="#7f00ff" emissive="#a855f7" emissiveIntensity={0.5} distort={0.4} speed={3} roughness={0.1} metalness={1} wireframe />
    </Icosahedron>
  </Float>
);

const Crystal = ({ position }: { position: [number, number, number] }) => (
  <Float speed={1.2} rotationIntensity={1.5} floatIntensity={1.5}>
    <Octahedron args={[0.5, 0]} position={position}>
      <meshStandardMaterial color="#c084fc" emissive="#a855f7" emissiveIntensity={0.7} roughness={0.1} metalness={0.9} />
    </Octahedron>
  </Float>
);

export const Floating3D = () => {
  const isMobile = useIsMobile();
  if (isMobile) return null;

  return (
    <div className="absolute inset-0 pointer-events-none">
      <Canvas camera={{ position: [0, 0, 5], fov: 55 }} dpr={[1, 1.5]}>
        <ambientLight intensity={0.4} />
        <pointLight position={[5, 5, 5]} intensity={2} color="#a855f7" />
        <pointLight position={[-5, -5, -5]} intensity={1.5} color="#7f00ff" />
        <Suspense fallback={null}>
          <Knot position={[-2.5, 1, 0]} />
          <Orb position={[2.5, -0.5, -1]} />
          <Crystal position={[2, 1.8, 0.5]} />
          <Crystal position={[-2.2, -1.5, 0]} />
        </Suspense>
      </Canvas>
    </div>
  );
};
