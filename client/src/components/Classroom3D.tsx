import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { OrbitControls, Text } from '@react-three/drei';
import * as THREE from 'three';
import Teacher from './Teacher';
import Student from './Student';
import Blackboard from './Blackboard';

const Classroom3D: React.FC = () => {
  const classroomRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    // Gentle camera movement for a living feel
    if (classroomRef.current) {
      classroomRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.1) * 0.02;
    }
  });

  return (
    <group ref={classroomRef}>
      {/* Lighting */}
      <ambientLight intensity={0.6} />
      <directionalLight
        position={[10, 10, 5]}
        intensity={1}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
      />
      <pointLight position={[0, 5, 0]} intensity={0.3} color="#FFF6A1" />

      {/* Floor */}
      <mesh receiveShadow position={[0, -0.1, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[12, 10]} />
        <meshLambertMaterial color="#F5F5DC" />
      </mesh>

      {/* Walls */}
      {/* Back Wall */}
      <mesh position={[0, 3, -5]} receiveShadow>
        <planeGeometry args={[12, 6]} />
        <meshLambertMaterial color="#A8E6FF" />
      </mesh>

      {/* Side Walls */}
      <mesh position={[-6, 3, 0]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[10, 6]} />
        <meshLambertMaterial color="#A8E6FF" />
      </mesh>

      <mesh position={[6, 3, 0]} rotation={[0, -Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[10, 6]} />
        <meshLambertMaterial color="#A8E6FF" />
      </mesh>

      {/* Ceiling */}
      <mesh position={[0, 6, 0]} rotation={[Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[12, 10]} />
        <meshLambertMaterial color="#FFFFFF" />
      </mesh>

      {/* Student Desks */}
      {/* Front desk (player's perspective) */}
      <group position={[0, 0.4, 2]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[2, 0.1, 1]} />
          <meshLambertMaterial color="#FFF6A1" />
        </mesh>
        {/* Desk legs */}
        {[-0.8, 0.8].map((x, i) =>
          [-0.3, 0.3].map((z, j) => (
            <mesh key={`${i}-${j}`} position={[x, -0.3, z]} castShadow>
              <boxGeometry args={[0.1, 0.6, 0.1]} />
              <meshLambertMaterial color="#D2691E" />
            </mesh>
          ))
        )}
      </group>

      {/* Other student desks */}
      {[-2, 2].map((x, i) => (
        <group key={i} position={[x, 0.4, 1.5]}>
          <mesh castShadow receiveShadow>
            <boxGeometry args={[1.5, 0.1, 0.8]} />
            <meshLambertMaterial color="#FFF6A1" />
          </mesh>
          {/* Student at desk */}
          <Student position={[0, 0.5, -0.2]} />
        </group>
      ))}

      {/* Teacher's Area */}
      <Teacher position={[-1.5, 0, -3]} />

      {/* Blackboard */}
      <Blackboard position={[0, 2, -4.8]} />

      {/* Classroom Decorations */}
      {/* Window on side wall */}
      <mesh position={[-5.9, 3, 2]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[2, 1.5]} />
        <meshLambertMaterial color="#87CEEB" transparent opacity={0.3} />
      </mesh>

      {/* Educational Posters */}
      <Text
        position={[-5.8, 4, -1]}
        rotation={[0, Math.PI / 2, 0]}
        fontSize={0.3}
        color="blue"
        anchorX="center"
        anchorY="middle"
      >
        Numbers 1-10
      </Text>

      <Text
        position={[5.8, 4, -1]}
        rotation={[0, -Math.PI / 2, 0]}
        fontSize={0.3}
        color="green"
        anchorX="center"
        anchorY="middle"
      >
        ABC 123
      </Text>

      {/* Potted Plant */}
      <group position={[4, 0, -4]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.3, 0.4, 0.6, 8]} />
          <meshLambertMaterial color="#8B4513" />
        </mesh>
        <mesh position={[0, 0.8, 0]} castShadow>
          <sphereGeometry args={[0.4, 8, 6]} />
          <meshLambertMaterial color="#228B22" />
        </mesh>
      </group>

      {/* Camera Controls (limited movement for classroom feel) */}
      <OrbitControls
        enablePan={false}
        enableZoom={true}
        enableRotate={true}
        maxPolarAngle={Math.PI / 2.2}
        minPolarAngle={Math.PI / 4}
        maxAzimuthAngle={Math.PI / 6}
        minAzimuthAngle={-Math.PI / 6}
        maxDistance={8}
        minDistance={3}
      />
    </group>
  );
};

export default Classroom3D;
