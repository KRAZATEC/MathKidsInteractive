import React, { useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { Suspense } from 'react';
import Classroom3D from './Classroom3D';
import { useMath } from '../lib/stores/useMath';
import { motion, AnimatePresence } from 'framer-motion';
import { mathLessons } from '../lib/mathData';

type MathSection = 'addition' | 'subtraction' | 'multiplication' | 'division';

const LearningMode: React.FC = () => {
  const { currentLesson, nextLesson, previousLesson, playLesson, isPlaying, setSectionLesson, playSectionLesson } = useMath();
  const [selectedSection, setSelectedSection] = useState<MathSection | null>(null);
  const [currentLessonInSection, setCurrentLessonInSection] = useState(0);

  const getSectionLessons = (section: MathSection) => {
    return mathLessons.filter(lesson => lesson.type === section);
  };

  const getSectionInfo = (section: MathSection) => {
    const lessons = getSectionLessons(section);
    const currentLesson = lessons[currentLessonInSection] || lessons[0];
    return { lessons, currentLesson, total: lessons.length };
  };

  const nextLessonInSection = () => {
    if (!selectedSection) return;
    const { lessons } = getSectionInfo(selectedSection);
    const newIndex = (currentLessonInSection + 1) % lessons.length;
    setCurrentLessonInSection(newIndex);
    setSectionLesson(lessons[newIndex]);
  };

  const previousLessonInSection = () => {
    if (!selectedSection) return;
    const { lessons } = getSectionInfo(selectedSection);
    const newIndex = currentLessonInSection === 0 ? lessons.length - 1 : currentLessonInSection - 1;
    setCurrentLessonInSection(newIndex);
    setSectionLesson(lessons[newIndex]);
  };

  const goBackToSections = () => {
    setSelectedSection(null);
    setCurrentLessonInSection(0);
  };

  const getSectionIcon = (section: MathSection) => {
    switch (section) {
      case 'addition': return '➕';
      case 'subtraction': return '➖';
      case 'multiplication': return '✖️';
      case 'division': return '➗';
    }
  };

  const getSectionColor = (section: MathSection) => {
    switch (section) {
      case 'addition': return 'bg-green-500 hover:bg-green-600';
      case 'subtraction': return 'bg-red-500 hover:bg-red-600';
      case 'multiplication': return 'bg-blue-500 hover:bg-blue-600';
      case 'division': return 'bg-purple-500 hover:bg-purple-600';
    }
  };

  const renderSectionSelector = () => (
    <div className="absolute inset-0 flex items-center justify-center p-6 bg-black/20">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 shadow-2xl max-w-4xl w-full"
      >
        <h1 className="text-4xl font-bold text-center text-blue-600 mb-8">
          🎓 Choose Your Math Adventure!
        </h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {(['addition', 'subtraction', 'multiplication', 'division'] as MathSection[]).map((section) => {
            const lessons = getSectionLessons(section);
            return (
              <motion.button
                key={section}
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  setSelectedSection(section);
                  setCurrentLessonInSection(0);
                  const lessons = getSectionLessons(section);
                  setSectionLesson(lessons[0]);
                }}
                className={`${getSectionColor(section)} text-white p-8 rounded-2xl font-bold text-xl shadow-lg transition-all duration-300`}
              >
                <div className="text-6xl mb-4">{getSectionIcon(section)}</div>
                <h3 className="text-2xl mb-2 capitalize">{section}</h3>
                <p className="text-sm opacity-90">{lessons.length} Lessons Available</p>
                <div className="mt-4 text-sm bg-white/20 rounded-lg p-2">
                  Learn with fun examples and practice!
                </div>
              </motion.button>
            );
          })}
        </div>
        
        <div className="mt-8 text-center">
          <p className="text-gray-600 text-lg">
            Each section contains the same classroom experience with teacher, students, and blackboard - 
            just with questions specific to that operation! 📚
          </p>
        </div>
      </motion.div>
    </div>
  );

  const renderSectionLearning = () => {
    if (!selectedSection) return null;
    
    const { currentLesson: sectionLesson, total } = getSectionInfo(selectedSection);
    
    return (
      <>
        {/* Learning Controls UI */}
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-6">
          <div className="max-w-4xl mx-auto">
            {/* Section Header */}
            <motion.div
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 mb-4 shadow-lg"
            >
              <div className="flex items-center justify-between mb-4">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={goBackToSections}
                  className="fun-button bg-gray-500 text-white hover:bg-gray-600"
                >
                  ⬅️ Back to Sections
                </motion.button>
                <div className="flex items-center space-x-2">
                  <span className="text-3xl">{getSectionIcon(selectedSection)}</span>
                  <h1 className="text-xl font-bold text-blue-600 capitalize">{selectedSection}</h1>
                </div>
              </div>
              
              <h2 className="text-2xl font-bold text-blue-600 mb-2">
                Lesson {currentLessonInSection + 1}: {sectionLesson.title}
              </h2>
              <p className="text-gray-700 text-lg">
                {sectionLesson.description}
              </p>
              <div className="mt-3 p-3 bg-blue-50 rounded-lg">
                <span className="font-bold text-blue-800">Example: </span>
                <span className="text-2xl text-blue-600">{sectionLesson.example}</span>
              </div>
            </motion.div>

            {/* Control Buttons */}
            <div className="flex justify-center space-x-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={previousLessonInSection}
                className="fun-button bg-gray-500 text-white hover:bg-gray-600"
              >
                ⏮️ Previous
              </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                const { currentLesson } = getSectionInfo(selectedSection);
                playSectionLesson(currentLesson);
              }}
              disabled={isPlaying}
              className={`fun-button ${
                isPlaying
                  ? 'bg-gray-400 text-gray-600 cursor-not-allowed'
                  : `${getSectionColor(selectedSection)} text-white`
              }`}
            >
              {isPlaying ? '🎵 Playing...' : '▶️ Play Lesson'}
            </motion.button>              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={nextLessonInSection}
                className="fun-button bg-blue-500 text-white hover:bg-blue-600"
              >
                Next ⏭️
              </motion.button>
            </div>

            {/* Progress Indicator */}
            <div className="mt-4 text-center">
              <div className="text-white font-bold mb-2">
                {selectedSection.charAt(0).toUpperCase() + selectedSection.slice(1)} Progress: {currentLessonInSection + 1} of {total}
              </div>
              <div className="w-full bg-white/30 rounded-full h-2">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${((currentLessonInSection + 1) / total) * 100}%` }}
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
          className={`absolute top-24 left-6 ${getSectionColor(selectedSection)} text-white px-4 py-2 rounded-2xl font-bold shadow-lg`}
        >
          👀 Watch the teacher explain {selectedSection} with fun examples!
        </motion.div>
      </>
    );
  };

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

      <AnimatePresence mode="wait">
        {!selectedSection ? renderSectionSelector() : renderSectionLearning()}
      </AnimatePresence>
    </div>
  );
};

export default LearningMode;
