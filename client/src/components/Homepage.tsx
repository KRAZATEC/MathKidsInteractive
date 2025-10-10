import React from 'react';
import { motion } from 'framer-motion';
import type { AppMode } from '../App';

interface HomepageProps {
  onModeSelect: (mode: AppMode) => void;
}

const Homepage: React.FC<HomepageProps> = ({ onModeSelect }) => {
  // Pre-calculated floating elements positions
  const floatingNumbers = [
    { id: 1, number: '1', x: '10%', y: '20%', delay: 0 },
    { id: 2, number: '2', x: '80%', y: '30%', delay: 0.5 },
    { id: 3, number: '3', x: '20%', y: '70%', delay: 1 },
    { id: 4, number: '4', x: '70%', y: '15%', delay: 1.5 },
    { id: 5, number: '5', x: '15%', y: '50%', delay: 2 },
  ];

  const floatingFruits = [
    { id: 1, emoji: '🍎', x: '25%', y: '25%', delay: 0.2 },
    { id: 2, emoji: '🍌', x: '75%', y: '60%', delay: 0.7 },
    { id: 3, emoji: '🍊', x: '50%', y: '80%', delay: 1.2 },
    { id: 4, emoji: '🍇', x: '90%', y: '45%', delay: 1.7 },
  ];

  return (
    <div className="w-full h-full relative overflow-hidden bg-gradient-to-br from-sky-200 via-blue-100 to-yellow-100">
      {/* Floating Background Elements */}
      {floatingNumbers.map((item) => (
        <motion.div
          key={`number-${item.id}`}
          className="absolute text-6xl font-bold text-blue-300 opacity-30 pointer-events-none"
          style={{ left: item.x, top: item.y }}
          animate={{
            y: [0, -20, 0],
            rotate: [0, 5, 0],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            delay: item.delay,
            ease: "easeInOut"
          }}
        >
          {item.number}
        </motion.div>
      ))}

      {floatingFruits.map((item) => (
        <motion.div
          key={`fruit-${item.id}`}
          className="absolute text-4xl pointer-events-none opacity-40"
          style={{ left: item.x, top: item.y }}
          animate={{
            y: [0, -15, 0],
            rotate: [0, -5, 0],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            delay: item.delay,
            ease: "easeInOut"
          }}
        >
          {item.emoji}
        </motion.div>
      ))}

      {/* Main Content */}
      <div className="flex flex-col items-center justify-center h-full z-10 relative px-8">
        {/* Header */}
        <motion.div
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center mb-12"
        >
          <h1 className="text-6xl md:text-8xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-600 to-orange-500 mb-4">
            Learning Maths Fun
          </h1>
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-2xl md:text-3xl text-blue-700 font-medium"
          >
            Where Numbers Come Alive! ✨
          </motion.div>
        </motion.div>

        {/* Mode Selection Cards */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="grid md:grid-cols-2 gap-8 max-w-4xl w-full"
        >
          {/* Learning Mode Card */}
          <motion.div
            whileHover={{ scale: 1.05, y: -5 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onModeSelect('learning')}
            className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 shadow-2xl cursor-pointer border-4 border-green-200 hover:border-green-400 transition-all duration-300"
          >
            <div className="text-center">
              <div className="text-8xl mb-6">👩‍🏫</div>
              <h2 className="text-3xl font-bold text-green-600 mb-4">Learning Mode</h2>
              <p className="text-lg text-gray-700 mb-6">
                Join our friendly teacher in the classroom! Learn addition, subtraction, and more with colorful fruits and animals.
              </p>
              <div className="bg-green-500 text-white py-3 px-6 rounded-full font-bold text-xl inline-block">
                Start Learning! 📚
              </div>
            </div>
          </motion.div>

          {/* Adventure Mode Card */}
          <motion.div
            whileHover={{ scale: 1.05, y: -5 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onModeSelect('adventure')}
            className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 shadow-2xl cursor-pointer border-4 border-orange-200 hover:border-orange-400 transition-all duration-300"
          >
            <div className="text-center">
              <div className="text-8xl mb-6">🏆</div>
              <h2 className="text-3xl font-bold text-orange-600 mb-4">Adventure Mode</h2>
              <p className="text-lg text-gray-700 mb-6">
                Ready for a math adventure? Answer questions, earn stars, and become a Math Champion!
              </p>
              <div className="bg-orange-500 text-white py-3 px-6 rounded-full font-bold text-xl inline-block">
                Start Adventure! 🎮
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Footer Tagline */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="mt-12 text-center"
        >
          <p className="text-2xl text-blue-600 font-medium">
            "Learn. Play. Laugh. Love Maths!" 💕
          </p>
        </motion.div>
      </div>

      {/* Sparkle Effects */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-yellow-400 text-2xl"
            style={{
              left: `${20 + i * 15}%`,
              top: `${30 + (i % 2) * 40}%`,
            }}
            animate={{
              scale: [0, 1, 0],
              rotate: [0, 180, 360],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              delay: i * 0.3,
            }}
          >
            ✨
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Homepage;
