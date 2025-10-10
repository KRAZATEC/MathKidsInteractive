import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text } from '@react-three/drei';
import * as THREE from 'three';
import { useMath } from '../lib/stores/useMath';

interface TeacherProps {
  position: [number, number, number];
}

const Teacher: React.FC<TeacherProps> = ({ position }) => {
  const teacherRef = useRef<THREE.Group>(null);
  const armRef = useRef<THREE.Group>(null);
  const { isPlaying } = useMath();

  useFrame((state) => {
    if (teacherRef.current) {
      // Gentle breathing animation
      teacherRef.current.scale.y = 1 + Math.sin(state.clock.elapsedTime * 2) * 0.02;
      
      // Subtle head movement
      if (teacherRef.current.children[0]) {
        teacherRef.current.children[0].rotation.y = Math.sin(state.clock.elapsedTime * 1.5) * 0.1;
      }
    }

    // Arm movement when teaching
    if (armRef.current && isPlaying) {
      armRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 3) * 0.3 - 0.2;
    }
  });

  return (
    <group ref={teacherRef} position={position}>
      {/* Head */}
      <mesh position={[0, 2.3, 0]} castShadow>
        <sphereGeometry args={[0.25, 16, 16]} />
        <meshLambertMaterial color="#FFDBAC" />
      </mesh>

      {/* Hair */}
      <mesh position={[0, 2.5, -0.1]} castShadow>
        <sphereGeometry args={[0.28, 16, 8]} />
        <meshLambertMaterial color="#8B4513" />
      </mesh>

      {/* Eyes */}
      <mesh position={[-0.08, 2.35, 0.22]}>
        <sphereGeometry args={[0.03, 8, 8]} />
        <meshLambertMaterial color="#000000" />
      </mesh>
      <mesh position={[0.08, 2.35, 0.22]}>
        <sphereGeometry args={[0.03, 8, 8]} />
        <meshLambertMaterial color="#000000" />
      </mesh>

      {/* Smile */}
      <mesh position={[0, 2.25, 0.22]}>
        <torusGeometry args={[0.06, 0.01, 4, 8, Math.PI]} />
        <meshLambertMaterial color="#FF69B4" />
      </mesh>

      {/* Body */}
      <mesh position={[0, 1.5, 0]} castShadow>
        <cylinderGeometry args={[0.3, 0.35, 1, 12]} />
        <meshLambertMaterial color="#FF69B4" />
      </mesh>

      {/* Arms */}
      <group ref={armRef} position={[-0.4, 1.8, 0]}>
        <mesh rotation={[0, 0, 0.2]} castShadow>
          <cylinderGeometry args={[0.08, 0.06, 0.6, 8]} />
          <meshLambertMaterial color="#FFDBAC" />
        </mesh>
      </group>

      <mesh position={[0.4, 1.8, 0]} rotation={[0, 0, -0.2]} castShadow>
        <cylinderGeometry args={[0.08, 0.06, 0.6, 8]} />
        <meshLambertMaterial color="#FFDBAC" />
      </mesh>

      {/* Legs */}
      <mesh position={[-0.15, 0.6, 0]} castShadow>
        <cylinderGeometry args={[0.08, 0.1, 1.2, 8]} />
        <meshLambertMaterial color="#000080" />
      </mesh>
      <mesh position={[0.15, 0.6, 0]} castShadow>
        <cylinderGeometry args={[0.08, 0.1, 1.2, 8]} />
        <meshLambertMaterial color="#000080" />
      </mesh>

      {/* Shoes */}
      <mesh position={[-0.15, 0, 0.1]} castShadow>
        <boxGeometry args={[0.2, 0.1, 0.4]} />
        <meshLambertMaterial color="#8B4513" />
      </mesh>
      <mesh position={[0.15, 0, 0.1]} castShadow>
        <boxGeometry args={[0.2, 0.1, 0.4]} />
        <meshLambertMaterial color="#8B4513" />
      </mesh>

      {/* Pointer stick (when teaching) */}
      {isPlaying && (
        <mesh position={[-0.8, 1.5, 0]} rotation={[0, 0, 0.8]} castShadow>
          <cylinderGeometry args={[0.02, 0.02, 1, 8]} />
          <meshLambertMaterial color="#8B4513" />
        </mesh>
      )}

      {/* Speech bubble when teaching */}
      {isPlaying && (
        <Text
          position={[0, 3.2, 0]}
          fontSize={0.2}
          color="white"
          anchorX="center"
          anchorY="middle"
          maxWidth={2}
        >
          Let's learn math together! 📚
        </Text>
      )}
    </group>
  );
};

export default Teacher;
