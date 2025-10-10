import React, { useRef } from 'react';
import { Text } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useMath } from '../lib/stores/useMath';

interface BlackboardProps {
  position: [number, number, number];
}

const Blackboard: React.FC<BlackboardProps> = ({ position }) => {
  const chalkRef = useRef<THREE.Group>(null);
  const { currentLesson, currentQuestion, gamePhase, isPlaying } = useMath();

  useFrame((state) => {
    // Animate chalk when writing
    if (chalkRef.current && isPlaying) {
      chalkRef.current.position.x = Math.sin(state.clock.elapsedTime * 2) * 0.5;
    }
  });

  const getDisplayContent = () => {
    if (gamePhase === 'question' && currentQuestion) {
      return {
        title: "Math Adventure Quiz! 🎯",
        content: currentQuestion.question,
        subtitle: "Choose your answer!"
      };
    } else if (currentLesson && isPlaying) {
      return {
        title: currentLesson.title,
        content: currentLesson.example,
        subtitle: currentLesson.description
      };
    } else {
      return {
        title: "Welcome to Math Class! 📚",
        content: "Ready to learn?",
        subtitle: "Let's make math fun!"
      };
    }
  };

  const displayContent = getDisplayContent();

  return (
    <group position={position}>
      {/* Blackboard Frame */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[4.2, 2.2, 0.1]} />
        <meshLambertMaterial color="#2F4F2F" />
      </mesh>

      {/* Blackboard Surface */}
      <mesh position={[0, 0, 0.05]} castShadow receiveShadow>
        <planeGeometry args={[4, 2]} />
        <meshLambertMaterial color="#1C3A1C" />
      </mesh>

      {/* Title */}
      <Text
        position={[0, 0.7, 0.06]}
        fontSize={0.25}
        color="white"
        anchorX="center"
        anchorY="middle"
        maxWidth={3.5}
      >
        {displayContent.title}
      </Text>

      {/* Main Content */}
      <Text
        position={[0, 0.1, 0.06]}
        fontSize={0.4}
        color="yellow"
        anchorX="center"
        anchorY="middle"
        maxWidth={3.5}
      >
        {displayContent.content}
      </Text>

      {/* Subtitle */}
      <Text
        position={[0, -0.5, 0.06]}
        fontSize={0.18}
        color="lightblue"
        anchorX="center"
        anchorY="middle"
        maxWidth={3.5}
      >
        {displayContent.subtitle}
      </Text>

      {/* Visual Math Objects (when teaching) */}
      {isPlaying && currentLesson && (
        <group position={[0, -0.2, 0.07]}>
          {/* Simple visual representation based on lesson type */}
          {currentLesson.type === 'addition' && (
            <>
              <Text position={[-1, 0, 0]} fontSize={0.6} color="red">🍎</Text>
              <Text position={[-0.3, 0, 0]} fontSize={0.4} color="white">+</Text>
              <Text position={[0.3, 0, 0]} fontSize={0.6} color="red">🍎</Text>
              <Text position={[1, 0, 0]} fontSize={0.4} color="white">=</Text>
              <Text position={[1.5, 0, 0]} fontSize={0.6} color="red">🍎🍎</Text>
            </>
          )}
          {currentLesson.type === 'subtraction' && (
            <>
              <Text position={[-1, 0, 0]} fontSize={0.6} color="orange">🐱🐱🐱</Text>
              <Text position={[-0.3, 0, 0]} fontSize={0.4} color="white">-</Text>
              <Text position={[0.3, 0, 0]} fontSize={0.6} color="orange">🐱</Text>
              <Text position={[1, 0, 0]} fontSize={0.4} color="white">=</Text>
              <Text position={[1.5, 0, 0]} fontSize={0.6} color="orange">🐱🐱</Text>
            </>
          )}
        </group>
      )}

      {/* Chalk and Eraser */}
      <group ref={chalkRef} position={[-1.5, -0.8, 0.15]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.02, 0.02, 0.15, 8]} />
          <meshLambertMaterial color="#FFFFFF" />
        </mesh>
      </group>

      <mesh position={[1.5, -0.8, 0.15]} castShadow>
        <boxGeometry args={[0.2, 0.1, 0.05]} />
        <meshLambertMaterial color="#8B4513" />
      </mesh>

      {/* Chalk Holder */}
      <mesh position={[0, -0.9, 0.1]} castShadow>
        <boxGeometry args={[3.8, 0.1, 0.05]} />
        <meshLambertMaterial color="#8B4513" />
      </mesh>
    </group>
  );
};

export default Blackboard;
