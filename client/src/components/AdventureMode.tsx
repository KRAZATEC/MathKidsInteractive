import React from 'react';
import { Canvas } from '@react-three/fiber';
import { Suspense } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useMath } from '../lib/stores/useMath';
import { useAudio } from '../lib/stores/useAudio';
import Classroom3D from './Classroom3D';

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

  const { playHit, playSuccess } = useAudio();

  const handleAnswerClick = (answer: string) => {
    selectAnswer(answer);
    if (answer === correctAnswer) {
      playSuccess();
    } else {
      playHit();
    }
  };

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
              <div className="text-6xl mb-4">🎯</div>
              <h2 className="text-3xl font-bold text-blue-600 mb-4">
                Math Adventure!
              </h2>
              <p className="text-lg text-gray-700 mb-6">
                Ready to test your math skills? Answer questions and earn stars!
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={startQuiz}
                className="fun-button bg-green-500 text-white hover:bg-green-600"
              >
                🚀 Start Adventure!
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
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={restartQuiz}
                className="fun-button bg-green-500 text-white hover:bg-green-600 mb-2"
              >
                🔄 Try Again!
              </motion.button>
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
          {renderGamePhase()}
        </AnimatePresence>
      </div>

      {/* Score and Progress */}
      {gamePhase === 'question' && (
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
