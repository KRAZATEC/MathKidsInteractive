import React from 'react';
import { motion } from 'framer-motion';
import { useAudio } from '../lib/stores/useAudio';
import type { AppMode } from '../App';

interface NavigationBarProps {
  currentMode: AppMode;
  onModeChange: (mode: AppMode) => void;
}

const NavigationBar: React.FC<NavigationBarProps> = ({ currentMode, onModeChange }) => {
  const { isMuted, toggleMute } = useAudio();

  const navItems = [
    { id: 'home', label: 'Home', icon: '🏠', mode: 'home' as AppMode },
    { id: 'learning', label: 'Learning', icon: '👩‍🏫', mode: 'learning' as AppMode },
    { id: 'adventure', label: 'Adventure', icon: '🏆', mode: 'adventure' as AppMode },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className="absolute top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-sm shadow-lg"
    >
      <div className="flex items-center justify-between px-6 py-4">
        {/* Logo */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="flex items-center space-x-2"
        >
          <div className="text-3xl">🎨</div>
          <span className="text-xl font-bold text-blue-600 hidden md:block">
            Learning Maths Fun
          </span>
        </motion.div>

        {/* Navigation Items */}
        <div className="flex items-center space-x-2 md:space-x-4">
          {navItems.map((item) => (
            <motion.button
              key={item.id}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onModeChange(item.mode)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-2xl font-bold transition-all duration-200 ${
                currentMode === item.mode
                  ? 'bg-blue-500 text-white shadow-lg'
                  : 'bg-white/60 text-blue-600 hover:bg-blue-100'
              }`}
            >
              <span className="text-lg">{item.icon}</span>
              <span className="hidden md:inline">{item.label}</span>
            </motion.button>
          ))}
        </div>

        {/* Sound Control */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={toggleMute}
          className="flex items-center justify-center w-12 h-12 rounded-full bg-yellow-400 text-white font-bold text-xl hover:bg-yellow-500 transition-all duration-200"
        >
          {isMuted ? '🔇' : '🔊'}
        </motion.button>
      </div>
    </motion.nav>
  );
};

export default NavigationBar;
