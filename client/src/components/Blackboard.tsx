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
  const { currentLesson, currentSectionLesson, currentQuestion, gamePhase, isPlaying } = useMath();

  useFrame((state) => {
    // Animate chalk when writing
    if (chalkRef.current && isPlaying) {
      chalkRef.current.position.x = Math.sin(state.clock.elapsedTime * 2) * 0.5;
    }
  });

  // Helper function to create dot patterns (constrained to blackboard)
  const createDots = (count: number, color: string, startX: number, spacing: number = 0.25) => {
    const dots = [];
    const maxPerRow = Math.min(count, Math.floor((2.5 - Math.abs(startX)) / spacing)); // Keep within blackboard width
    for (let i = 0; i < count; i++) {
      const row = Math.floor(i / maxPerRow);
      const col = i % maxPerRow;
      const x = startX + col * spacing;
      const y = -row * 0.2;
      
      // Only render if within blackboard bounds
      if (x >= -2.8 && x <= 2.8 && y >= -1 && y <= 0.5) {
        dots.push(
          <Text 
            key={i} 
            position={[x, y, 0]} 
            fontSize={0.3} 
            color={color}
            anchorX="center"
            anchorY="middle"
          >
            ●
          </Text>
        );
      }
    }
    return dots;
  };

  // Helper function to parse numbers from examples
  const parseExample = (example: string) => {
    const numbers = example.match(/\d+/g);
    return numbers ? numbers.map(n => parseInt(n)) : [];
  };

  // Addition visual renderer
  const renderAdditionVisual = (lesson: any) => {
    const numbers = parseExample(lesson.example);
    if (numbers.length < 2) return null;

    const [num1, num2, result] = numbers;
    
    // Use emojis from the example if available
    if (lesson.example.includes('🍎')) {
      return (
        <>
          <Text position={[-2, 0, 0]} fontSize={0.6} color="#FF6B6B">
            {'🍎'.repeat(num1)}
          </Text>
          <Text position={[-0.8, 0, 0]} fontSize={0.5} color="white">+</Text>
          <Text position={[-0.2, 0, 0]} fontSize={0.6} color="#FF6B6B">
            {'🍎'.repeat(num2)}
          </Text>
          <Text position={[1, 0, 0]} fontSize={0.5} color="white">=</Text>
          <Text position={[1.5, 0, 0]} fontSize={0.6} color="#FF6B6B">
            {'🍎'.repeat(result || num1 + num2)}
          </Text>
        </>
      );
    } else if (lesson.example.includes('fingers')) {
      return (
        <>
          <Text position={[-2, 0, 0]} fontSize={0.6} color="#FFC107">
            {'✋'.repeat(Math.ceil(num1/5)) + '🤚'.repeat(num1 % 5)}
          </Text>
          <Text position={[-0.8, 0, 0]} fontSize={0.5} color="white">+</Text>
          <Text position={[-0.2, 0, 0]} fontSize={0.6} color="#FFC107">
            {'✋'.repeat(Math.ceil(num2/5)) + '🤚'.repeat(num2 % 5)}
          </Text>
          <Text position={[1, 0, 0]} fontSize={0.5} color="white">=</Text>
          <Text position={[1.5, 0, 0]} fontSize={0.6} color="#FFC107">
            {(result || num1 + num2).toString()}
          </Text>
        </>
      );
    } else {
      // Use colored dots
      return (
        <>
          {createDots(num1, "#4CAF50", -2.5)}
          <Text position={[-1.2, 0, 0]} fontSize={0.5} color="white">+</Text>
          {createDots(num2, "#2196F3", -0.8)}
          <Text position={[0.5, 0, 0]} fontSize={0.5} color="white">=</Text>
          {createDots(result || num1 + num2, "#FF9800", 1)}
        </>
      );
    }
  };

  // Subtraction visual renderer
  const renderSubtractionVisual = (lesson: any) => {
    const numbers = parseExample(lesson.example);
    if (numbers.length < 2) return null;

    const [num1, num2, result] = numbers;
    
    if (lesson.example.includes('🐱')) {
      return (
        <>
          <Text position={[-2, 0, 0]} fontSize={0.6} color="#FF9800">
            {'🐱'.repeat(num1)}
          </Text>
          <Text position={[-0.8, 0, 0]} fontSize={0.5} color="white">-</Text>
          <Text position={[-0.2, 0, 0]} fontSize={0.6} color="#FFB74D">
            {'🐱'.repeat(num2)}
          </Text>
          <Text position={[1, 0, 0]} fontSize={0.5} color="white">=</Text>
          <Text position={[1.5, 0, 0]} fontSize={0.6} color="#FF9800">
            {'🐱'.repeat(result || num1 - num2)}
          </Text>
        </>
      );
    } else if (lesson.example.includes('🐦')) {
      return (
        <>
          <Text position={[-2, 0, 0]} fontSize={0.6} color="#2196F3">
            {'🐦'.repeat(num1)}
          </Text>
          <Text position={[-0.8, 0, 0]} fontSize={0.5} color="white">-</Text>
          <Text position={[-0.2, 0, 0]} fontSize={0.6} color="#64B5F6">
            {'🐦'.repeat(num2)}
          </Text>
          <Text position={[1, 0, 0]} fontSize={0.5} color="white">=</Text>
          <Text position={[1.5, 0, 0]} fontSize={0.6} color="#2196F3">
            {'🐦'.repeat(result || num1 - num2)}
          </Text>
        </>
      );
    } else if (lesson.example.includes('🍪')) {
      return (
        <>
          <Text position={[-2, 0, 0]} fontSize={0.6} color="#8BC34A">
            {'🍪'.repeat(num1)}
          </Text>
          <Text position={[-0.8, 0, 0]} fontSize={0.5} color="white">-</Text>
          <Text position={[-0.2, 0, 0]} fontSize={0.6} color="#AED581">
            {'🍪'.repeat(num2)}
          </Text>
          <Text position={[1, 0, 0]} fontSize={0.5} color="white">=</Text>
          <Text position={[1.5, 0, 0]} fontSize={0.6} color="#8BC34A">
            {'🍪'.repeat(result || num1 - num2)}
          </Text>
        </>
      );
    } else {
      return (
        <>
          {createDots(num1, "#F44336", -2.5)}
          <Text position={[-1.2, 0, 0]} fontSize={0.5} color="white">-</Text>
          {createDots(num2, "#F44336", -0.8, 0.3).map((dot, i) => 
            React.cloneElement(dot, { key: `crossed-${i}`, color: "#666", children: "✗" })
          )}
          <Text position={[0.5, 0, 0]} fontSize={0.5} color="white">=</Text>
          {createDots(result || num1 - num2, "#F44336", 1)}
        </>
      );
    }
  };

  // Multiplication visual renderer
  const renderMultiplicationVisual = (lesson: any) => {
    const numbers = parseExample(lesson.example);
    if (numbers.length < 2) return null;

    const [num1, num2, result] = numbers;
    
    if (lesson.example.includes('🚗')) {
      return (
        <>
          <Text position={[-2.5, 0.2, 0]} fontSize={0.5} color="#4CAF50">
            {'🚗'.repeat(num1)}
          </Text>
          <Text position={[-2.5, -0.2, 0]} fontSize={0.4} color="white">
            {num2} wheels each
          </Text>
          <Text position={[-1, 0, 0]} fontSize={0.5} color="white">×</Text>
          <Text position={[-0.3, 0, 0]} fontSize={0.5} color="white">{num2}</Text>
          <Text position={[0.5, 0, 0]} fontSize={0.5} color="white">=</Text>
          <Text position={[1.2, 0, 0]} fontSize={0.5} color="#4CAF50">
            {'⚪'.repeat(result || num1 * num2)}
          </Text>
        </>
      );
    } else if (lesson.example.includes('hands')) {
      return (
        <>
          <Text position={[-2, 0, 0]} fontSize={0.6} color="#FF9800">
            {'✋'.repeat(num1)}
          </Text>
          <Text position={[-1, 0, 0]} fontSize={0.5} color="white">×</Text>
          <Text position={[-0.3, 0, 0]} fontSize={0.5} color="white">{num2}</Text>
          <Text position={[0.5, 0, 0]} fontSize={0.5} color="white">=</Text>
          <Text position={[1.2, 0, 0]} fontSize={0.5} color="#FF9800">
            {(result || num1 * num2).toString()} fingers
          </Text>
        </>
      );
    } else if (lesson.example.includes('🕷️')) {
      return (
        <>
          <Text position={[-2, 0, 0]} fontSize={0.6} color="#9C27B0">🕷️</Text>
          <Text position={[-1, 0, 0]} fontSize={0.5} color="white">×</Text>
          <Text position={[-0.3, 0, 0]} fontSize={0.5} color="white">{num2}</Text>
          <Text position={[0.5, 0, 0]} fontSize={0.5} color="white">=</Text>
          <Text position={[1.2, 0, 0]} fontSize={0.5} color="#9C27B0">
            {(result || num1 * num2).toString()} legs
          </Text>
        </>
      );
    } else {
      // Show groups of dots
      const groups = [];
      for (let i = 0; i < num1; i++) {
        groups.push(
          <group key={i} position={[-2 + i * 0.8, 0, 0]}>
            {createDots(num2, "#2196F3", 0, 0.2)}
          </group>
        );
      }
      return (
        <>
          {groups}
          <Text position={[0.5, 0, 0]} fontSize={0.5} color="white">=</Text>
          <Text position={[1.2, 0, 0]} fontSize={0.6} color="#2196F3">
            {(result || num1 * num2).toString()}
          </Text>
        </>
      );
    }
  };

  // Division visual renderer
  const renderDivisionVisual = (lesson: any) => {
    const numbers = parseExample(lesson.example);
    if (numbers.length < 2) return null;

    const [num1, num2, result] = numbers;
    
    if (lesson.example.includes('🍪')) {
      const cookiesPerGroup = result || Math.floor(num1 / num2);
      return (
        <>
          <Text position={[-2.5, 0.3, 0]} fontSize={0.5} color="#8BC34A">
            {'🍪'.repeat(num1)}
          </Text>
          <Text position={[-1, 0, 0]} fontSize={0.5} color="white">÷ {num2} =</Text>
          {Array.from({length: num2}, (_, i) => (
            <Text key={i} position={[0.5 + i * 0.8, -0.3 + (i % 2) * 0.3, 0]} fontSize={0.4} color="#8BC34A">
              {'🍪'.repeat(cookiesPerGroup)}
            </Text>
          ))}
        </>
      );
    } else if (lesson.example.includes('🧸')) {
      const toysPerChild = result || Math.floor(num1 / num2);
      return (
        <>
          <Text position={[-2.5, 0.3, 0]} fontSize={0.5} color="#FF9800">
            {'🧸'.repeat(num1)}
          </Text>
          <Text position={[-1, 0, 0]} fontSize={0.5} color="white">÷ {num2} =</Text>
          <Text position={[0.5, 0, 0]} fontSize={0.5} color="#FF9800">
            {toysPerChild} each
          </Text>
        </>
      );
    } else {
      // Show division with dots in groups
      const dotsPerGroup = result || Math.floor(num1 / num2);
      const groups = [];
      for (let i = 0; i < num2; i++) {
        groups.push(
          <group key={i} position={[0.5 + i * 1, -0.3, 0]}>
            {createDots(dotsPerGroup, "#E91E63", 0, 0.2)}
          </group>
        );
      }
      return (
        <>
          <Text position={[-2.5, 0, 0]} fontSize={0.5} color="#E91E63">
            {num1.toString()}
          </Text>
          <Text position={[-1.5, 0, 0]} fontSize={0.5} color="white">÷ {num2} =</Text>
          {groups}
        </>
      );
    }
  };

  const getDisplayContent = () => {
    if (gamePhase === 'question' && currentQuestion) {
      return {
        title: "Math Adventure Quiz! 🎯",
        content: currentQuestion.question,
        subtitle: "Choose your answer!"
      };
    } else if (isPlaying) {
      // Use section lesson if available, otherwise fall back to current lesson
      const activeLesson = currentSectionLesson || currentLesson;
      if (activeLesson) {
        return {
          title: activeLesson.title,
          content: activeLesson.example,
          subtitle: activeLesson.description
        };
      }
    }
    return {
      title: "Welcome to Math Class! 📚",
      content: "Ready to learn?",
      subtitle: "Let's make math fun!"
    };
  };

  const displayContent = getDisplayContent();

  return (
    <group position={position}>
      {/* Blackboard Frame - Much Bigger */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[8, 4.5, 0.1]} />
        <meshLambertMaterial color="#2F4F2F" />
      </mesh>

      {/* Blackboard Surface - Much Bigger */}
      <mesh position={[0, 0, 0.05]} castShadow receiveShadow>
        <planeGeometry args={[7.8, 4.3]} />
        <meshLambertMaterial color="#1C3A1C" />
      </mesh>

      {/* Only show content when actively playing a lesson or in quiz mode */}
      {(isPlaying || gamePhase === 'question') && (
        <>
          {/* Title */}
          <Text
            position={[0, 1.8, 0.06]}
            fontSize={0.4}
            color="white"
            anchorX="center"
            anchorY="middle"
            maxWidth={7.5}
          >
            {displayContent.title}
          </Text>

          {/* Main Content */}
          <Text
            position={[0, 0.8, 0.06]}
            fontSize={0.7}
            color="yellow"
            anchorX="center"
            anchorY="middle"
            maxWidth={7.5}
          >
            {displayContent.content}
          </Text>

          {/* Subtitle */}
          <Text
            position={[0, 0.2, 0.06]}
            fontSize={0.3}
            color="lightblue"
            anchorX="center"
            anchorY="middle"
            maxWidth={7.5}
          >
            {displayContent.subtitle}
          </Text>
        </>
      )}

      {/* Enhanced Visual Math Objects (when teaching) - Question-specific visuals */}
      {isPlaying && (
        <group position={[0, -0.5, 0.07]}>
          {/* Generate visuals based on the actual lesson example */}
          {(() => {
            // Use section lesson if available, otherwise fall back to current lesson
            const activeLesson = currentSectionLesson || currentLesson;
            if (!activeLesson) return null;
            
            switch (activeLesson.type) {
              case 'addition':
                return renderAdditionVisual(activeLesson);
              case 'subtraction':
                return renderSubtractionVisual(activeLesson);
              case 'multiplication':
                return renderMultiplicationVisual(activeLesson);
              case 'division':
                return renderDivisionVisual(activeLesson);
              default:
                return null;
            }
          })()}
        </group>
      )}

      {/* Chalk and Eraser - Adjusted for bigger blackboard */}
      <group ref={chalkRef} position={[-3.5, -1.8, 0.15]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.03, 0.03, 0.2, 8]} />
          <meshLambertMaterial color="#FFFFFF" />
        </mesh>
      </group>

      <mesh position={[3.5, -1.8, 0.15]} castShadow>
        <boxGeometry args={[0.25, 0.12, 0.06]} />
        <meshLambertMaterial color="#8B4513" />
      </mesh>

      {/* Chalk Holder - Made bigger for larger blackboard */}
      <mesh position={[0, -2, 0.1]} castShadow>
        <boxGeometry args={[7.6, 0.1, 0.05]} />
        <meshLambertMaterial color="#8B4513" />
      </mesh>
    </group>
  );
};

export default Blackboard;
