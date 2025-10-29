import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { OrbitControls, Text, Stars } from '@react-three/drei';
import * as THREE from 'three';
import Teacher from './Teacher';
import Student from './Student';
import Blackboard from './Blackboard';
import CameraBackground from './CameraBackground';
import { useClassroom } from '../lib/stores/useClassroom';

const Classroom3D: React.FC = () => {
  const classroomRef = useRef<THREE.Group>(null);
  const { timeOfDay, season } = useClassroom();

  // Pre-calculate seasonal decorations
  const seasonalDecorations = useMemo(() => {
    switch (season) {
      case 'spring':
        return { color: '#FFB6C1', emoji: '🌸', decorations: ['🌷', '🦋', '🐝'] };
      case 'summer':
        return { color: '#FFD700', emoji: '☀️', decorations: ['🌻', '🦜', '🌺'] };
      case 'fall':
        return { color: '#FF8C00', emoji: '🍂', decorations: ['🍁', '🎃', '🦔'] };
      case 'winter':
        return { color: '#87CEEB', emoji: '❄️', decorations: ['⛄', '🎄', '❄️'] };
    }
  }, [season]);

  // Calculate lighting based on time of day
  const lightingIntensity = useMemo(() => {
    switch (timeOfDay) {
      case 'morning':
        return { ambient: 0.6, directional: 1, skyColor: '#87CEEB' };
      case 'afternoon':
        return { ambient: 0.8, directional: 1.2, skyColor: '#FFD700' };
      case 'evening':
        return { ambient: 0.4, directional: 0.6, skyColor: '#FF6B6B' };
    }
  }, [timeOfDay]);

  useFrame((state) => {
    // Gentle camera movement for a living feel
    if (classroomRef.current) {
      classroomRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.1) * 0.02;
    }
  });

  return (
    <group ref={classroomRef}>
      {/* Dynamic Lighting */}
      <ambientLight intensity={lightingIntensity.ambient} />
      <directionalLight
        position={[10, 10, 5]}
        intensity={lightingIntensity.directional}
        color={lightingIntensity.skyColor}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
      />
      <pointLight position={[0, 5, 0]} intensity={0.3} color="#FFF6A1" />
      
      {/* Stars for evening */}
      {timeOfDay === 'evening' && <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />}

      {/* Floor */}
      <mesh receiveShadow position={[0, -0.1, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[12, 10]} />
        <meshLambertMaterial color="#F5F5DC" />
      </mesh>

      {/* Walls */}
      {/* Blue walls as base/fallback */}
      <mesh position={[0, 3, -5]} receiveShadow>
        <planeGeometry args={[12, 6]} />
        <meshLambertMaterial color="#A8E6FF" />
      </mesh>

      <mesh position={[-6, 3, 0]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[10, 6]} />
        <meshLambertMaterial color="#A8E6FF" />
      </mesh>

      <mesh position={[6, 3, 0]} rotation={[0, -Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[10, 6]} />
        <meshLambertMaterial color="#A8E6FF" />
      </mesh>

      {/* Camera background overlays - these will show on top of blue walls when camera is available */}
      <CameraBackground 
        position={[0, 3, -4.99]} 
        rotation={[0, 0, 0]}
        scale={[12, 6]}
      />

      <CameraBackground 
        position={[-5.99, 3, 0]} 
        rotation={[0, Math.PI / 2, 0]}
        scale={[10, 6]}
      />

      <CameraBackground 
        position={[5.99, 3, 0]} 
        rotation={[0, -Math.PI / 2, 0]}
        scale={[10, 6]}
      />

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
          {/* Student at desk - Facing blackboard and positioned closer to bench */}
          <Student position={[0, 0.5, 0.2]} rotation={[0, Math.PI, 0]} />
        </group>
      ))}

      {/* Additional student desks in corners and borders */}
      {/* Back corner students */}
      <group position={[-3.5, 0.4, 3.5]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[1.2, 0.1, 0.8]} />
          <meshLambertMaterial color="#FFF6A1" />
        </mesh>
        {/* Desk legs */}
        {[-0.5, 0.5].map((x, i) =>
          [-0.3, 0.3].map((z, j) => (
            <mesh key={`backL-${i}-${j}`} position={[x, -0.3, z]} castShadow>
              <boxGeometry args={[0.08, 0.6, 0.08]} />
              <meshLambertMaterial color="#D2691E" />
            </mesh>
          ))
        )}
        {/* Student facing blackboard */}
        <Student position={[0, 0.5, 0.2]} rotation={[0, Math.PI, 0]} />
      </group>

      <group position={[3.5, 0.4, 3.5]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[1.2, 0.1, 0.8]} />
          <meshLambertMaterial color="#FFF6A1" />
        </mesh>
        {/* Desk legs */}
        {[-0.5, 0.5].map((x, i) =>
          [-0.3, 0.3].map((z, j) => (
            <mesh key={`backR-${i}-${j}`} position={[x, -0.3, z]} castShadow>
              <boxGeometry args={[0.08, 0.6, 0.08]} />
              <meshLambertMaterial color="#D2691E" />
            </mesh>
          ))
        )}
        {/* Student facing blackboard */}
        <Student position={[0, 0.5, 0.2]} rotation={[0, Math.PI, 0]} />
      </group>

      {/* Side border students */}
      <group position={[-4, 0.4, 0.5]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[1.2, 0.1, 0.8]} />
          <meshLambertMaterial color="#FFF6A1" />
        </mesh>
        {/* Desk legs */}
        {[-0.5, 0.5].map((x, i) =>
          [-0.3, 0.3].map((z, j) => (
            <mesh key={`sideL-${i}-${j}`} position={[x, -0.3, z]} castShadow>
              <boxGeometry args={[0.08, 0.6, 0.08]} />
              <meshLambertMaterial color="#D2691E" />
            </mesh>
          ))
        )}
        {/* Student facing blackboard */}
        <Student position={[0, 0.5, 0.2]} rotation={[0, Math.PI, 0]} />
      </group>

      <group position={[4, 0.4, 0.5]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[1.2, 0.1, 0.8]} />
          <meshLambertMaterial color="#FFF6A1" />
        </mesh>
        {/* Desk legs */}
        {[-0.5, 0.5].map((x, i) =>
          [-0.3, 0.3].map((z, j) => (
            <mesh key={`sideR-${i}-${j}`} position={[x, -0.3, z]} castShadow>
              <boxGeometry args={[0.08, 0.6, 0.08]} />
              <meshLambertMaterial color="#D2691E" />
            </mesh>
          ))
        )}
        {/* Student facing blackboard */}
        <Student position={[0, 0.5, 0.2]} rotation={[0, Math.PI, 0]} />
      </group>

      {/* Teacher's Area - Moved to left corner away from blackboard */}
      <Teacher position={[-4, 0, -2]} />

      {/* Blackboard - Positioned higher and moved back for bigger size */}
      <Blackboard position={[0, 2.5, -4.8]} />

      {/* Classroom Decorations */}
      {/* Window on side wall with dynamic sky color */}
      <mesh position={[-5.9, 3, 2]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[2, 1.5]} />
        <meshLambertMaterial color={lightingIntensity.skyColor} transparent opacity={0.5} />
      </mesh>
      
      {/* Sun/Moon based on time of day */}
      {timeOfDay !== 'evening' ? (
        <mesh position={[-5.8, 3.5, 2]}>
          <sphereGeometry args={[0.3, 16, 16]} />
          <meshBasicMaterial color="#FFD700" />
        </mesh>
      ) : (
        <mesh position={[-5.8, 3.5, 2]}>
          <sphereGeometry args={[0.25, 16, 16]} />
          <meshBasicMaterial color="#F0F0F0" />
        </mesh>
      )}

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

      {/* Seasonal Potted Plant */}
      <group position={[4, 0, -4]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.3, 0.4, 0.6, 8]} />
          <meshLambertMaterial color="#8B4513" />
        </mesh>
        <mesh position={[0, 0.8, 0]} castShadow>
          <sphereGeometry args={[0.4, 8, 6]} />
          <meshLambertMaterial color={seasonalDecorations.color} />
        </mesh>
      </group>

      {/* Seasonal Wall Decorations */}
      {seasonalDecorations.decorations.map((decoration, index) => (
        <Text
          key={index}
          position={[5.8, 3.5 - index * 0.8, 1]}
          rotation={[0, -Math.PI / 2, 0]}
          fontSize={0.4}
          anchorX="center"
          anchorY="middle"
        >
          {decoration}
        </Text>
      ))}

      {/* Seasonal Banner */}
      <Text
        position={[0, 5.5, -4.9]}
        fontSize={0.3}
        color={seasonalDecorations.color}
        anchorX="center"
        anchorY="middle"
      >
        {season.toUpperCase()} {seasonalDecorations.emoji}
      </Text>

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
