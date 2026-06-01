import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Float, Sparkles, OrbitControls, Stars } from '@react-three/drei';
import * as THREE from 'three';

function Dumbbell() {
  const groupRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.2 + 0.5;
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.4;
    }
  });

  const material = new THREE.MeshPhysicalMaterial({
    color: '#111',
    metalness: 1,
    roughness: 0.1,
    clearcoat: 1,
    clearcoatRoughness: 0.1,
    emissive: new THREE.Color('#00D9FF').multiplyScalar(0.1),
  });

  const accentMaterial = new THREE.MeshPhysicalMaterial({
    color: '#00D9FF',
    metalness: 0.8,
    roughness: 0.2,
    emissive: '#00D9FF',
    emissiveIntensity: 0.5,
  });

  return (
    <group ref={groupRef} scale={1.5}>
      {/* Handle */}
      <mesh material={material}>
        <cylinderGeometry args={[0.08, 0.08, 2, 32]} />
      </mesh>
      
      {/* Inner weights */}
      <mesh material={material} position={[0, 0.7, 0]}>
        <cylinderGeometry args={[0.4, 0.4, 0.2, 32]} />
      </mesh>
      <mesh material={material} position={[0, -0.7, 0]}>
        <cylinderGeometry args={[0.4, 0.4, 0.2, 32]} />
      </mesh>

      {/* Outer weights */}
      <mesh material={material} position={[0, 0.95, 0]}>
        <cylinderGeometry args={[0.45, 0.45, 0.25, 32]} />
      </mesh>
      <mesh material={material} position={[0, -0.95, 0]}>
        <cylinderGeometry args={[0.45, 0.45, 0.25, 32]} />
      </mesh>
      
      {/* Accent rings */}
      <mesh material={accentMaterial} position={[0, 1.1, 0]}>
        <torusGeometry args={[0.2, 0.02, 16, 32]} />
        <meshBasicMaterial color="#00D9FF" />
      </mesh>
      <mesh material={accentMaterial} position={[0, -1.1, 0]}>
        <torusGeometry args={[0.2, 0.02, 16, 32]} />
        <meshBasicMaterial color="#00D9FF" />
      </mesh>
    </group>
  );
}

function AmbientRings() {
  const ringsRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (ringsRef.current) {
      ringsRef.current.rotation.x = state.clock.elapsedTime * 0.1;
      ringsRef.current.rotation.y = state.clock.elapsedTime * 0.15;
    }
  });

  return (
    <group ref={ringsRef}>
      <mesh>
        <torusGeometry args={[4, 0.02, 32, 100]} />
        <meshBasicMaterial color="#00D9FF" transparent opacity={0.3} />
      </mesh>
      <mesh rotation={[Math.PI / 3, Math.PI / 4, 0]}>
        <torusGeometry args={[4.5, 0.02, 32, 100]} />
        <meshBasicMaterial color="#7CFF4D" transparent opacity={0.2} />
      </mesh>
      <mesh rotation={[-Math.PI / 4, Math.PI / 2, 0]}>
        <torusGeometry args={[5, 0.02, 32, 100]} />
        <meshBasicMaterial color="#FF6A00" transparent opacity={0.2} />
      </mesh>
    </group>
  );
}

export function Scene() {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none opacity-60">
      <Canvas camera={{ position: [0, 0, 8], fov: 45 }}>
        <fog attach="fog" args={['#080808', 5, 20]} />
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 5]} intensity={2} color="#00D9FF" />
        <directionalLight position={[-10, -10, -5]} intensity={2} color="#7CFF4D" />
        <pointLight position={[0, 0, 0]} intensity={1} color="#FF6A00" />
        
        <Environment preset="city" />
        <Stars radius={100} depth={50} count={3000} factor={4} saturation={0} fade speed={1} />
        <Sparkles count={200} scale={10} size={2} speed={0.4} opacity={0.5} color="#00D9FF" />
        
        <Float speed={2} rotationIntensity={0.5} floatIntensity={2}>
          <Dumbbell />
        </Float>
        
        <AmbientRings />
      </Canvas>
    </div>
  );
}
