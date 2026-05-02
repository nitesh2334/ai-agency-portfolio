import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Sphere, MeshDistortMaterial, Float } from '@react-three/drei';
import * as THREE from 'three';

interface AIOrbProps {
  mousePosition: { x: number; y: number };
}

const AIOrb = ({ mousePosition }: AIOrbProps) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const materialRef = useRef<any>(null);

  // Create gradient colors
  const colorA = new THREE.Color('#00ff88');
  const colorB = new THREE.Color('#00d4ff');

  useFrame((state) => {
    if (!meshRef.current) return;

    // Smooth rotation
    meshRef.current.rotation.x = state.clock.getElapsedTime() * 0.2;
    meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.3;

    // Mouse parallax effect
    meshRef.current.rotation.x += mousePosition.y * 0.5;
    meshRef.current.rotation.y += mousePosition.x * 0.5;

    // Pulsing effect
    const scale = 1 + Math.sin(state.clock.getElapsedTime() * 2) * 0.05;
    meshRef.current.scale.set(scale, scale, scale);

    // Color animation
    if (materialRef.current) {
      const t = (Math.sin(state.clock.getElapsedTime() * 0.5) + 1) / 2;
      materialRef.current.color.lerpColors(colorA, colorB, t);
    }
  });

  // Particles around orb
  const particles = useMemo(() => {
    const temp = [];
    for (let i = 0; i < 100; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.random() * Math.PI;
      const radius = 2.5 + Math.random() * 0.5;

      temp.push({
        position: [
          radius * Math.sin(phi) * Math.cos(theta),
          radius * Math.sin(phi) * Math.sin(theta),
          radius * Math.cos(phi),
        ],
        scale: Math.random() * 0.5 + 0.5,
      });
    }
    return temp;
  }, []);

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
      <group>
        {/* Main Orb */}
        <Sphere ref={meshRef} args={[1.5, 128, 128]}>
          <MeshDistortMaterial
            ref={materialRef}
            color="#00ff88"
            attach="material"
            distort={0.4}
            speed={2}
            roughness={0.1}
            metalness={0.9}
            emissive="#00ff88"
            emissiveIntensity={0.5}
            transparent
            opacity={0.9}
          />
        </Sphere>

        {/* Glow Effect */}
        <Sphere args={[1.6, 64, 64]}>
          <meshBasicMaterial 
            color="#00ff88" 
            transparent 
            opacity={0.15}
            side={THREE.BackSide}
          />
        </Sphere>

        {/* Particles */}
        {particles.map((particle, i) => (
          <mesh 
            key={i} 
            position={particle.position as [number, number, number]}
            scale={particle.scale}
          >
            <sphereGeometry args={[0.02, 8, 8]} />
            <meshBasicMaterial color="#00d4ff" transparent opacity={0.6} />
          </mesh>
        ))}
      </group>
    </Float>
  );
};

export default AIOrb;
