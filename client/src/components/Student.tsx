import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface StudentProps {
  position: [number, number, number];
  rotation?: [number, number, number];
}

const Student: React.FC<StudentProps> = ({ position, rotation = [0, 0, 0] }) => {
  const studentRef = useRef<THREE.Group>(null);
  const headRef = useRef<THREE.Mesh>(null);
  
  // Pre-calculate random values for consistent animation
  const animationOffset = React.useMemo(() => Math.random() * Math.PI * 2, []);
  const hairColor = React.useMemo(() => {
    const colors = ['#8B4513', '#FFD700', '#000000', '#CD853F'];
    return colors[Math.floor(Math.random() * colors.length)];
  }, []);

  useFrame((state) => {
    if (studentRef.current) {
      // Gentle breathing
      studentRef.current.scale.y = 1 + Math.sin(state.clock.elapsedTime * 2 + animationOffset) * 0.015;
    }

    // Occasional head movement
    if (headRef.current) {
      const time = state.clock.elapsedTime + animationOffset;
      headRef.current.rotation.y = Math.sin(time * 0.5) * 0.3;
      
      // Occasional nod
      if (Math.sin(time * 0.3) > 0.8) {
        headRef.current.rotation.x = Math.sin(time * 4) * 0.1;
      }
    }
  });

  return (
    <group ref={studentRef} position={position} rotation={rotation}>
      {/* Head */}
      <mesh ref={headRef} position={[0, 1.3, 0]} castShadow>
        <sphereGeometry args={[0.18, 16, 16]} />
        <meshLambertMaterial color="#FFDBAC" />
      </mesh>

      {/* Hair */}
      <mesh position={[0, 1.4, -0.05]} castShadow>
        <sphereGeometry args={[0.2, 16, 8]} />
        <meshLambertMaterial color={hairColor} />
      </mesh>

      {/* Eyes */}
      <mesh position={[-0.06, 1.32, 0.15]}>
        <sphereGeometry args={[0.02, 8, 8]} />
        <meshLambertMaterial color="#000000" />
      </mesh>
      <mesh position={[0.06, 1.32, 0.15]}>
        <sphereGeometry args={[0.02, 8, 8]} />
        <meshLambertMaterial color="#000000" />
      </mesh>

      {/* Body */}
      <mesh position={[0, 0.8, 0]} castShadow>
        <cylinderGeometry args={[0.2, 0.25, 0.8, 12]} />
        <meshLambertMaterial color="#4169E1" />
      </mesh>

      {/* Arms */}
      <mesh position={[-0.3, 0.9, 0]} rotation={[0, 0, 0.3]} castShadow>
        <cylinderGeometry args={[0.05, 0.04, 0.4, 8]} />
        <meshLambertMaterial color="#FFDBAC" />
      </mesh>

      <mesh position={[0.3, 0.9, 0]} rotation={[0, 0, -0.3]} castShadow>
        <cylinderGeometry args={[0.05, 0.04, 0.4, 8]} />
        <meshLambertMaterial color="#FFDBAC" />
      </mesh>

      {/* Legs */}
      <mesh position={[-0.1, 0.2, 0]} castShadow>
        <cylinderGeometry args={[0.06, 0.08, 0.8, 8]} />
        <meshLambertMaterial color="#8B0000" />
      </mesh>
      <mesh position={[0.1, 0.2, 0]} castShadow>
        <cylinderGeometry args={[0.06, 0.08, 0.8, 8]} />
        <meshLambertMaterial color="#8B0000" />
      </mesh>

      {/* Simple school uniform details */}
      <mesh position={[0, 0.85, 0.2]} castShadow>
        <boxGeometry args={[0.3, 0.1, 0.05]} />
        <meshLambertMaterial color="#FFFFFF" />
      </mesh>
    </group>
  );
};

export default Student;
