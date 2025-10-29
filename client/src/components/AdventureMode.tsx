import React, { useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { Suspense } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useMath } from '../lib/stores/useMath';
import { useAudio } from '../lib/stores/useAudio';
import { mathQuestions } from '../lib/mathData';
import Classroom3D from './Classroom3D';

type MathSection = 'addition' | 'subtraction' | 'multiplication' | 'division';

const AdventureMode: React.FC = () => {
  const {
    currentQuestion,
    score,
    questionNumber,
    totalQuestions,
    gamePhase,
    selectedAnswer,
    correctAnswer,
    currentDifficulty,
    nextQuestion,
    selectAnswer,
    startQuiz,
    restartQuiz
  } = useMath();

  const [selectedSection, setSelectedSection] = useState<MathSection | null>(null);

  const { playHit, playSuccess } = useAudio();

  const handleAnswerClick = (answer: string) => {
    selectAnswer(answer);
    if (answer === correctAnswer) {
      playSuccess();
    } else {
      playHit();
    }
  };

  const getSectionQuestions = (section: MathSection, difficulty: string) => {
    return mathQuestions.filter(q => q.type === section && q.difficulty === difficulty);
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

  const getQuestionVisual = (question: string, type: MathSection) => {
    // Extract numbers from question
    const numbers = question.match(/\d+/g);
    if (!numbers || numbers.length < 2) return null;

    const [num1, num2] = numbers.map(n => parseInt(n));
    
    switch (type) {
      case 'addition':
        if (num1 <= 5 && num2 <= 5) {
          return (
            <div className="flex items-center justify-center gap-4 my-4 text-2xl">
              <span>{'🍎'.repeat(num1)}</span>
              <span className="text-gray-600">+</span>
              <span>{'🍎'.repeat(num2)}</span>
              <span className="text-gray-600">=</span>
              <span>?</span>
            </div>
          );
        } else if (num1 <= 10 && num2 <= 10) {
          return (
            <div className="flex items-center justify-center gap-4 my-4 text-2xl">
              <span>{'🟢'.repeat(num1)}</span>
              <span className="text-gray-600">+</span>
              <span>{'🔵'.repeat(num2)}</span>
              <span className="text-gray-600">=</span>
              <span>?</span>
            </div>
          );
        }
        break;
        
      case 'subtraction':
        if (num1 <= 8) {
          return (
            <div className="flex items-center justify-center gap-4 my-4 text-2xl">
              <span>{'🐱'.repeat(num1)}</span>
              <span className="text-gray-600">-</span>
              <span>{'❌'.repeat(num2)}</span>
              <span className="text-gray-600">=</span>
              <span>?</span>
            </div>
          );
        }
        break;
        
      case 'multiplication':
        if (num1 <= 4 && num2 <= 6) {
          return (
            <div className="flex items-center justify-center gap-4 my-4 text-xl">
              <div className="flex flex-col gap-1">
                {Array.from({length: num1}, (_, i) => (
                  <div key={i}>{'⭐'.repeat(num2)}</div>
                ))}
              </div>
              <span className="text-gray-600">=</span>
              <span>?</span>
            </div>
          );
        }
        break;
        
      case 'division':
        if (num1 <= 20) {
          const result = Math.floor(num1 / num2);
          return (
            <div className="flex items-center justify-center gap-4 my-4 text-xl">
              <span>{'🍪'.repeat(num1)}</span>
              <span className="text-gray-600">÷ {num2} =</span>
              <span>? each</span>
            </div>
          );
        }
        break;
    }
    
    // Fallback visual
    return (
      <div className="flex items-center justify-center gap-4 my-4 text-3xl">
        <span className="bg-blue-100 px-3 py-1 rounded">{num1}</span>
        <span className="text-gray-600">{type === 'addition' ? '+' : type === 'subtraction' ? '-' : type === 'multiplication' ? '×' : '÷'}</span>
        <span className="bg-green-100 px-3 py-1 rounded">{num2}</span>
        <span className="text-gray-600">=</span>
        <span className="bg-yellow-100 px-3 py-1 rounded">?</span>
      </div>
    );
  };

  const goBackToSections = () => {
    setSelectedSection(null);
    restartQuiz();
  };

  const renderSectionSelector = () => (
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 shadow-2xl max-w-4xl w-full"
    >
      <h1 className="text-4xl font-bold text-center text-blue-600 mb-8">
        🎯 Choose Your Math Challenge!
      </h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {(['addition', 'subtraction', 'multiplication', 'division'] as MathSection[]).map((section) => {
          const beginnerQuestions = getSectionQuestions(section, 'beginner');
          const intermediateQuestions = getSectionQuestions(section, 'intermediate');
          const advancedQuestions = getSectionQuestions(section, 'advanced');
          const totalQuestions = beginnerQuestions.length + intermediateQuestions.length + advancedQuestions.length;
          
          return (
            <motion.button
              key={section}
              whileHover={{ scale: 1.05, y: -5 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedSection(section)}
              className={`${getSectionColor(section)} text-white p-8 rounded-2xl font-bold text-xl shadow-lg transition-all duration-300`}
            >
              <div className="text-6xl mb-4">{getSectionIcon(section)}</div>
              <h3 className="text-2xl mb-2 capitalize">{section}</h3>
              <p className="text-sm opacity-90">{totalQuestions} Questions Available</p>
              <div className="mt-4 text-sm bg-white/20 rounded-lg p-2">
                Test your skills and earn stars!
              </div>
            </motion.button>
          );
        })}
      </div>
      
      <div className="mt-8 text-center">
        <p className="text-gray-600 text-lg">
          Each section features the same classroom environment with adaptive difficulty - 
          questions get harder as you succeed! 🌟
        </p>
      </div>
    </motion.div>
  );

  const renderGamePhase = () => {
    switch (gamePhase) {
      case 'ready':
        return (
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="text-center"
          >
            <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 shadow-2xl max-w-md mx-auto">
              <div className="flex items-center justify-between mb-6">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={goBackToSections}
                  className="fun-button bg-gray-500 text-white hover:bg-gray-600"
                >
                  ⬅️ Back
                </motion.button>
                <div className="flex items-center space-x-2">
                  <span className="text-3xl">{getSectionIcon(selectedSection!)}</span>
                  <h2 className="text-xl font-bold text-blue-600 capitalize">{selectedSection}</h2>
                </div>
              </div>
              
              <div className="text-6xl mb-4">🎯</div>
              <h2 className="text-3xl font-bold text-blue-600 mb-4">
                {selectedSection ? selectedSection.charAt(0).toUpperCase() + selectedSection.slice(1) : ''} Challenge!
              </h2>
              <p className="text-lg text-gray-700 mb-6">
                Ready to test your {selectedSection} skills? Answer questions and earn stars!
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => startQuiz(selectedSection || undefined)}
                className={`fun-button ${selectedSection ? getSectionColor(selectedSection) : 'bg-blue-500'} text-white`}
              >
                🚀 Start {selectedSection ? selectedSection.charAt(0).toUpperCase() + selectedSection.slice(1) : ''} Adventure!
              </motion.button>
            </div>
          </motion.div>
        );

      case 'question':
        return (
          <motion.div
            initial={{ x: 100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -100, opacity: 0 }}
            className="text-center max-w-2xl mx-auto"
          >
            {/* Question Display */}
            <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 shadow-2xl mb-6">
              <div className="text-4xl font-bold text-blue-600 mb-6">
                {currentQuestion?.question}
              </div>
              
              {/* Visual representation of the question */}
              {currentQuestion && selectedSection && getQuestionVisual(currentQuestion.question, selectedSection)}
              
              
              {/* Answer Options */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {currentQuestion?.options.map((option, index) => {
                  const colors = ['bg-blue-500', 'bg-green-500', 'bg-orange-500'];
                  const isSelected = selectedAnswer === option;
                  const isCorrect = option === correctAnswer;
                  const showResult = selectedAnswer !== null;

                  return (
                    <motion.button
                      key={index}
                      whileHover={!showResult ? { scale: 1.05, y: -2 } : {}}
                      whileTap={!showResult ? { scale: 0.95 } : {}}
                      onClick={() => !showResult && handleAnswerClick(option)}
                      disabled={showResult}
                      className={`fun-button text-white font-bold text-xl py-6 ${
                        showResult
                          ? isCorrect
                            ? 'bg-green-600'
                            : isSelected
                            ? 'bg-red-500'
                            : 'bg-gray-400'
                          : colors[index]
                      }`}
                    >
                      {option}
                      {showResult && isCorrect && ' ✅'}
                      {showResult && isSelected && !isCorrect && ' ❌'}
                    </motion.button>
                  );
                })}
              </div>
            </div>

            {/* Next Button */}
            {selectedAnswer && (
              <motion.button
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={nextQuestion}
                className="fun-button bg-purple-500 text-white hover:bg-purple-600"
              >
                Next Question ➡️
              </motion.button>
            )}
          </motion.div>
        );

      case 'completed':
        const percentage = Math.round((score / totalQuestions) * 100);
        const getBadge = () => {
          if (percentage >= 90) return { emoji: '🌟', text: 'Gold Star!', color: 'text-yellow-500' };
          if (percentage >= 70) return { emoji: '⭐', text: 'Silver Star!', color: 'text-gray-400' };
          return { emoji: '💫', text: 'Bronze Star!', color: 'text-orange-400' };
        };
        const badge = getBadge();

        return (
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="text-center"
          >
            <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 shadow-2xl max-w-md mx-auto">
              <div className="text-8xl mb-4">{badge.emoji}</div>
              <h2 className="text-3xl font-bold text-blue-600 mb-4">
                Adventure Complete! 🎉
              </h2>
              <div className={`text-2xl font-bold mb-4 ${badge.color}`}>
                {badge.text}
              </div>
              <p className="text-xl mb-2">Your Score:</p>
              <p className="text-4xl font-bold text-blue-600 mb-6">
                {score}/{totalQuestions} ({percentage}%)
              </p>
              <div className="flex space-x-4 justify-center">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={restartQuiz}
                  className={`fun-button ${selectedSection ? getSectionColor(selectedSection) : 'bg-green-500'} text-white mb-2`}
                >
                  🔄 Try Again!
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={goBackToSections}
                  className="fun-button bg-gray-500 text-white hover:bg-gray-600 mb-2"
                >
                  ⬅️ Choose Different Section
                </motion.button>
              </div>
              <p className="text-sm text-gray-600 mt-4">
                "Keep practicing to earn a Math Champion Badge!"
              </p>
            </div>

            {/* Confetti Animation */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
              {[...Array(20)].map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ y: -100, x: Math.random() * window.innerWidth }}
                  animate={{ y: window.innerHeight + 100 }}
                  transition={{
                    duration: Math.random() * 3 + 2,
                    delay: Math.random() * 2,
                    repeat: Infinity,
                  }}
                  className="absolute text-2xl"
                  style={{
                    left: `${Math.random() * 100}%`,
                  }}
                >
                  {['🎉', '🎊', '⭐', '🌟', '💫'][Math.floor(Math.random() * 5)]}
                </motion.div>
              ))}
            </div>
          </motion.div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="w-full h-full relative">
      {/* 3D Classroom Background */}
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

      {/* Game UI Overlay */}
      <div className="absolute inset-0 flex items-center justify-center p-6 bg-black/20">
        <AnimatePresence mode="wait">
          {!selectedSection ? renderSectionSelector() : renderGamePhase()}
        </AnimatePresence>
      </div>

      {/* Camera Controls Hint */}
      {selectedSection && gamePhase === 'question' && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="absolute bottom-24 right-6 bg-white/90 backdrop-blur-sm rounded-2xl p-4 shadow-lg max-w-64"
        >
          <div className="text-sm text-gray-700 font-medium">
            🖱️ <strong>Camera Controls:</strong><br/>
            • Mouse wheel: Zoom in/out<br/>
            • Click & drag: Rotate view<br/>
            • Explore the classroom!
          </div>
        </motion.div>
      )}

      {/* Score and Progress */}
      {gamePhase === 'question' && selectedSection && (
        <div className="absolute top-24 left-6 right-6">
          <div className="flex justify-between items-center">
            {/* Score */}
            <motion.div
              initial={{ x: -50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              className="bg-yellow-400 text-white px-6 py-3 rounded-2xl font-bold text-xl shadow-lg"
            >
              🌟 Score: {score}
            </motion.div>

            {/* Section Indicator */}
            <motion.div
              initial={{ y: -50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className={`px-6 py-3 rounded-2xl font-bold text-xl shadow-lg ${getSectionColor(selectedSection)} text-white`}
            >
              {getSectionIcon(selectedSection)} {selectedSection.charAt(0).toUpperCase() + selectedSection.slice(1)}
            </motion.div>

            {/* Difficulty Level */}
            <motion.div
              initial={{ y: -50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className={`px-6 py-3 rounded-2xl font-bold text-xl shadow-lg ${
                currentDifficulty === 'beginner' ? 'bg-green-500 text-white' :
                currentDifficulty === 'intermediate' ? 'bg-orange-500 text-white' :
                'bg-red-500 text-white'
              }`}
            >
              {currentDifficulty === 'beginner' && '⭐ Beginner'}
              {currentDifficulty === 'intermediate' && '⭐⭐ Intermediate'}
              {currentDifficulty === 'advanced' && '⭐⭐⭐ Advanced'}
            </motion.div>

            {/* Progress */}
            <motion.div
              initial={{ x: 50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              className="bg-blue-500 text-white px-6 py-3 rounded-2xl font-bold text-xl shadow-lg"
            >
              Question {questionNumber}/{totalQuestions}
            </motion.div>
          </div>

          {/* Progress Bar */}
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: '100%' }}
            className="mt-4"
          >
            <div className="w-full bg-white/30 rounded-full h-3">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${(questionNumber / totalQuestions) * 100}%` }}
                className="bg-gradient-to-r from-green-400 to-blue-500 h-3 rounded-full transition-all duration-500"
              />
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default AdventureMode;
