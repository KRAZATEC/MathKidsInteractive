import React, { useEffect, useRef } from 'react';
import { useAudio } from '../lib/stores/useAudio';

const AudioManager: React.FC = () => {
  const backgroundMusicRef = useRef<HTMLAudioElement>(null);
  const hitSoundRef = useRef<HTMLAudioElement>(null);
  const successSoundRef = useRef<HTMLAudioElement>(null);
  const { setBackgroundMusic, setHitSound, setSuccessSound, isMuted } = useAudio();

  useEffect(() => {
    // Initialize audio elements
    if (backgroundMusicRef.current) {
      backgroundMusicRef.current.volume = 0.3;
      backgroundMusicRef.current.loop = true;
      setBackgroundMusic(backgroundMusicRef.current);
    }

    if (hitSoundRef.current) {
      hitSoundRef.current.volume = 0.5;
      setHitSound(hitSoundRef.current);
    }

    if (successSoundRef.current) {
      successSoundRef.current.volume = 0.7;
      setSuccessSound(successSoundRef.current);
    }
  }, [setBackgroundMusic, setHitSound, setSuccessSound]);

  useEffect(() => {
    // Handle background music muting
    if (backgroundMusicRef.current) {
      if (isMuted) {
        backgroundMusicRef.current.pause();
      } else {
        // Only play if user has interacted with the page
        backgroundMusicRef.current.play().catch(() => {
          console.log('Background music autoplay prevented');
        });
      }
    }
  }, [isMuted]);

  // User interaction handler to enable audio
  useEffect(() => {
    const handleUserInteraction = () => {
      if (backgroundMusicRef.current && !isMuted) {
        backgroundMusicRef.current.play().catch(() => {
          console.log('Background music play prevented');
        });
      }
    };

    // Add listeners for user interaction
    document.addEventListener('click', handleUserInteraction, { once: true });
    document.addEventListener('touchstart', handleUserInteraction, { once: true });
    document.addEventListener('keydown', handleUserInteraction, { once: true });

    return () => {
      document.removeEventListener('click', handleUserInteraction);
      document.removeEventListener('touchstart', handleUserInteraction);
      document.removeEventListener('keydown', handleUserInteraction);
    };
  }, [isMuted]);

  return (
    <>
      <audio ref={backgroundMusicRef} preload="auto">
        <source src="/sounds/background.mp3" type="audio/mpeg" />
      </audio>
      <audio ref={hitSoundRef} preload="auto">
        <source src="/sounds/hit.mp3" type="audio/mpeg" />
      </audio>
      <audio ref={successSoundRef} preload="auto">
        <source src="/sounds/success.mp3" type="audio/mpeg" />
      </audio>
    </>
  );
};

export default AudioManager;
