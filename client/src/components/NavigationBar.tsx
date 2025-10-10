import React from 'react';
import { motion } from 'framer-motion';
import { useAudio } from '../lib/stores/useAudio';
import { useAuth, type AuthUser } from '../lib/stores/useAuth';
import type { AppMode } from '../App';

interface NavigationBarProps {
  currentMode: AppMode;
  onModeChange: (mode: AppMode) => void;
  onAuthClick: () => void;
  user: AuthUser | null;
}

const NavigationBar: React.FC<NavigationBarProps> = ({ currentMode, onModeChange, onAuthClick, user }) => {
  const { isMuted, toggleMute } = useAudio();
  const { logout } = useAuth();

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

        {/* User Info or Auth Button */}
        {user ? (
          <div className="flex items-center space-x-2">
            <div className="bg-white/60 px-4 py-2 rounded-2xl">
              <span className="font-bold text-blue-600">👤 {user.displayName || user.username}</span>
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => logout()}
              className="px-4 py-2 rounded-2xl bg-red-400 text-white font-bold hover:bg-red-500"
            >
              Logout
            </motion.button>
          </div>
        ) : (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onAuthClick}
            className="px-4 py-2 rounded-2xl bg-gradient-to-r from-green-400 to-blue-500 text-white font-bold hover:from-green-500 hover:to-blue-600"
          >
            Login / Sign Up
          </motion.button>
        )}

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
