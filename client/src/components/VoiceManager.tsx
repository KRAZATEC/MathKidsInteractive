import React, { useEffect } from 'react';
import { useMath } from '../lib/stores/useMath';
import { useAudio } from '../lib/stores/useAudio';

const VoiceManager: React.FC = () => {
  const { currentLesson, currentQuestion, gamePhase, isPlaying, selectedAnswer, correctAnswer } = useMath();
  const { isMuted } = useAudio();

  const speak = (text: string) => {
    if (isMuted || !('speechSynthesis' in window)) return;

    // Cancel any ongoing speech
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.8;
    utterance.pitch = 1.2;
    utterance.volume = 0.8;

    // Try to find a child-friendly voice
    const voices = window.speechSynthesis.getVoices();
    const preferredVoice = voices.find(voice => 
      voice.name.toLowerCase().includes('female') || 
      voice.name.toLowerCase().includes('woman') ||
      voice.name.toLowerCase().includes('karen') ||
      voice.name.toLowerCase().includes('samantha')
    ) || voices[0];
    
    if (preferredVoice) {
      utterance.voice = preferredVoice;
    }

    window.speechSynthesis.speak(utterance);
  };

  // Lesson narration
  useEffect(() => {
    if (isPlaying && currentLesson) {
      const narration = `${currentLesson.narration}`;
      speak(narration);
    }
  }, [isPlaying, currentLesson, isMuted]);

  // Question reading
  useEffect(() => {
    if (gamePhase === 'question' && currentQuestion) {
      const questionText = `Let's solve this math problem: ${currentQuestion.question}`;
      speak(questionText);
    }
  }, [gamePhase, currentQuestion, isMuted]);

  // Answer feedback
  useEffect(() => {
    if (selectedAnswer !== null && correctAnswer !== null) {
      if (selectedAnswer === correctAnswer) {
        const encouragements = [
          "Yay! That's correct! You're a maths genius!",
          "Excellent work! You got it right!",
          "Wonderful! You're doing great!",
          "Perfect! Keep up the good work!",
          "Amazing! You're a math star!"
        ];
        const randomEncouragement = encouragements[Math.floor(Math.random() * encouragements.length)];
        speak(randomEncouragement);
      } else {
        const corrections = [
          "Oops! That's not quite right. Try again!",
          "Almost there! Let's try another answer!",
          "Good try! But that's not the right answer.",
          "Don't worry! Learning is all about trying!"
        ];
        const randomCorrection = corrections[Math.floor(Math.random() * corrections.length)];
        speak(randomCorrection);
      }
    }
  }, [selectedAnswer, correctAnswer, isMuted]);

  // Completion celebration
  useEffect(() => {
    if (gamePhase === 'completed') {
      speak("Congratulations! You've completed the Math Adventure! You're becoming a real Math Champion!");
    }
  }, [gamePhase, isMuted]);

  // Load voices when component mounts
  useEffect(() => {
    const loadVoices = () => {
      window.speechSynthesis.getVoices();
    };

    if ('speechSynthesis' in window) {
      loadVoices();
      window.speechSynthesis.addEventListener('voiceschanged', loadVoices);
      
      return () => {
        window.speechSynthesis.removeEventListener('voiceschanged', loadVoices);
      };
    }
  }, []);

  return null; // This component only manages voice synthesis
};

export default VoiceManager;
