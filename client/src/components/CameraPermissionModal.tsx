import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface CameraPermissionModalProps {
  onPermissionGranted: () => void;
  onPermissionDenied: () => void;
}

const CameraPermissionModal: React.FC<CameraPermissionModalProps> = ({
  onPermissionGranted,
  onPermissionDenied
}) => {
  const [showModal, setShowModal] = useState(true);
  const [isRequesting, setIsRequesting] = useState(false);

  const requestCameraPermission = async () => {
    setIsRequesting(true);
    try {
      await navigator.mediaDevices.getUserMedia({ video: true });
      setShowModal(false);
      onPermissionGranted();
    } catch (error) {
      console.error('Camera permission denied:', error);
      onPermissionDenied();
    } finally {
      setIsRequesting(false);
    }
  };

  const skipCamera = () => {
    setShowModal(false);
    onPermissionDenied();
  };

  if (!showModal) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
      >
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.8, opacity: 0 }}
          className="bg-white rounded-3xl p-8 shadow-2xl max-w-md mx-4"
        >
          <div className="text-center">
            <div className="text-6xl mb-4">📹</div>
            <h2 className="text-2xl font-bold text-blue-600 mb-4">
              Camera Access Required
            </h2>
            <p className="text-gray-700 mb-6">
              This app would like to use your camera to create an immersive learning experience. 
              Your camera feed will be displayed as the classroom background.
            </p>
            
            <div className="flex space-x-4 justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={requestCameraPermission}
                disabled={isRequesting}
                className={`px-6 py-3 rounded-2xl font-bold text-white ${
                  isRequesting 
                    ? 'bg-gray-400 cursor-not-allowed' 
                    : 'bg-green-500 hover:bg-green-600'
                }`}
              >
                {isRequesting ? '🔄 Requesting...' : '✅ Allow Camera'}
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={skipCamera}
                className="px-6 py-3 rounded-2xl font-bold text-white bg-gray-500 hover:bg-gray-600"
              >
                ❌ Skip
              </motion.button>
            </div>
            
            <p className="text-xs text-gray-500 mt-4">
              You can change this setting anytime in your browser preferences.
            </p>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default CameraPermissionModal;