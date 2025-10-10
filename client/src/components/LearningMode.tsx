import React from 'react';
import { Canvas } from '@react-three/fiber';
import { Suspense } from 'react';
import Classroom3D from './Classroom3D';
import { useMath } from '../lib/stores/useMath';
import { motion } from 'framer-motion';

const LearningMode: React.FC = () => {
  const { currentLesson, nextLesson, previousLesson, playLesson, isPlaying } = useMath();

  return (
    <div className="w-full h-full relative">
      {/* 3D Classroom */}
      <Canvas
        shadows
        camera={{
          position: [0, 1.5, 4],
          fov: 60,
          near: 0.1,
          far: 1000
        }}
        gl={{
          antialias: true,
          powerPreference: "high-performance"
        }}
      >
        <Suspense fallback={null}>
          <Classroom3D />
        </Suspense>
      </Canvas>

      {/* Learning Controls UI */}
      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-6">
        <div className="max-w-4xl mx-auto">
          {/* Lesson Info */}
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 mb-4 shadow-lg"
          >
            <h2 className="text-2xl font-bold text-blue-600 mb-2">
              Lesson {currentLesson.id}: {currentLesson.title}
            </h2>
            <p className="text-gray-700 text-lg">
              {currentLesson.description}
            </p>
          </motion.div>

          {/* Control Buttons */}
          <div className="flex justify-center space-x-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={previousLesson}
              className="fun-button bg-gray-500 text-white hover:bg-gray-600"
            >
              ⏮️ Previous
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={playLesson}
              disabled={isPlaying}
              className={`fun-button ${
                isPlaying
                  ? 'bg-gray-400 text-gray-600 cursor-not-allowed'
                  : 'bg-green-500 text-white hover:bg-green-600'
              }`}
            >
              {isPlaying ? '🎵 Playing...' : '▶️ Play Lesson'}
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={nextLesson}
              className="fun-button bg-blue-500 text-white hover:bg-blue-600"
            >
              Next ⏭️
            </motion.button>
          </div>

          {/* Progress Indicator */}
          <div className="mt-4 text-center">
            <div className="text-white font-bold mb-2">
              Lesson Progress: {currentLesson.id} of 4
            </div>
            <div className="w-full bg-white/30 rounded-full h-2">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${(currentLesson.id / 4) * 100}%` }}
                className="bg-yellow-400 h-2 rounded-full transition-all duration-500"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Floating Instruction */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute top-24 left-6 bg-blue-500 text-white px-4 py-2 rounded-2xl font-bold shadow-lg"
      >
        👀 Watch the teacher explain math with fun examples!
      </motion.div>
    </div>
  );
};

export default LearningMode;
