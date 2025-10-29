import React, { useEffect } from 'react';
import { useMath } from '../lib/stores/useMath';
import { useAudio } from '../lib/stores/useAudio';

const VoiceManager: React.FC = () => {
  const { currentLesson, currentSectionLesson, currentQuestion, gamePhase, isPlaying, selectedAnswer, correctAnswer } = useMath();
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

  // Enhanced lesson narration with visual descriptions
  useEffect(() => {
    if (isPlaying) {
      // Use section lesson if available, otherwise fall back to current lesson
      const activeLesson = currentSectionLesson || currentLesson;
      if (activeLesson) {
        // Add visual description to narration
        const visualDescription = getVisualDescription(activeLesson);
        const fullNarration = `${activeLesson.narration} ${visualDescription}`;
        speak(fullNarration);
      }
    }
  }, [isPlaying, currentLesson, currentSectionLesson, isMuted]);

  // Helper function to describe what's shown on the blackboard
  const getVisualDescription = (lesson: any) => {
    const numbers = lesson.example.match(/\d+/g);
    if (!numbers || numbers.length < 2) return "Look at the blackboard to see this example!";

    const [num1, num2, result] = numbers.map((n: string) => parseInt(n));
    
    switch (lesson.type) {
      case 'addition':
        if (lesson.example.includes('🍎')) {
          return `Look at the blackboard! You can see ${num1} apple${num1 > 1 ? 's' : ''} plus ${num2} apple${num2 > 1 ? 's' : ''} equals ${result || num1 + num2} apple${(result || num1 + num2) > 1 ? 's' : ''}!`;
        } else if (lesson.example.includes('fingers')) {
          return `Look at the hands on the blackboard! Count the fingers to see how addition works!`;
        }
        return `See the colorful dots on the blackboard? ${num1} dots plus ${num2} dots makes ${result || num1 + num2} dots total!`;
      
      case 'subtraction':
        if (lesson.example.includes('🐱')) {
          return `Watch the cats on the blackboard! We start with ${num1} cat${num1 > 1 ? 's' : ''} and ${num2} go${num2 === 1 ? 'es' : ''} away, leaving ${result || num1 - num2} cat${(result || num1 - num2) > 1 ? 's' : ''}!`;
        } else if (lesson.example.includes('🐦')) {
          return `See the birds on the blackboard! ${num1} bird${num1 > 1 ? 's' : ''} minus ${num2} bird${num2 > 1 ? 's' : ''} equals ${result || num1 - num2} bird${(result || num1 - num2) > 1 ? 's' : ''}!`;
        }
        return `Look at the dots on the blackboard! Some dots are crossed out to show subtraction!`;
      
      case 'multiplication':
        if (lesson.example.includes('🚗')) {
          return `See the cars on the blackboard! Each car has wheels, and multiplication shows us the total number of wheels!`;
        } else if (lesson.example.includes('hands')) {
          return `Look at the hands! Multiplication helps us count fingers quickly!`;
        }
        return `See the groups of dots? That's what multiplication looks like - equal groups put together!`;
      
      case 'division':
        if (lesson.example.includes('🍪')) {
          return `Look at the cookies on the blackboard! Division shows us how to share them equally into groups!`;
        }
        return `See how the dots are arranged in equal groups? That's division - sharing things fairly!`;
      
      default:
        return "Look at the blackboard to see this math example!";
    }
  };

  // Enhanced question reading with detailed explanations
  useEffect(() => {
    if (gamePhase === 'question' && currentQuestion) {
      const questionWithExplanation = getQuestionExplanation(currentQuestion);
      speak(questionWithExplanation);
    }
  }, [gamePhase, currentQuestion, isMuted]);

  // Helper function to provide detailed explanations for quiz questions
  const getQuestionExplanation = (question: any) => {
    const questionText = question.question;
    const questionType = question.type;
    
    // Extract numbers from the question
    const numbers = questionText.match(/\d+/g);
    if (!numbers || numbers.length < 2) {
      return `Let's solve this math problem: ${questionText}`;
    }

    const [num1, num2] = numbers.map((n: string) => parseInt(n));
    
    switch (questionType) {
      case 'addition':
        if (num1 <= 5 && num2 <= 5) {
          return `Let's solve this addition problem! ${questionText}. Imagine you have ${num1} apple${num1 > 1 ? 's' : ''} and someone gives you ${num2} more apple${num2 > 1 ? 's' : ''}. How many apples do you have in total? Think about it and choose your answer!`;
        } else if (num1 <= 10 && num2 <= 10) {
          return `Here's an addition challenge! ${questionText}. You can count on your fingers or imagine colorful dots. Start with ${num1} and add ${num2} more. What's the total?`;
        } else {
          return `Time for bigger addition! ${questionText}. Remember, addition means putting numbers together to make a larger number. Take your time and choose the correct answer!`;
        }
        
      case 'subtraction':
        if (num1 <= 10) {
          return `Let's try subtraction! ${questionText}. Imagine you start with ${num1} toy${num1 > 1 ? 's' : ''} and ${num2} toy${num2 === 1 ? ' goes' : 's go'} away. How many toys are left? Subtraction means taking away!`;
        } else {
          return `Here's a subtraction problem! ${questionText}. Remember, subtraction means taking away or finding the difference. Start with ${num1} and take away ${num2}. What do you get?`;
        }
        
      case 'multiplication':
        if (num1 <= 4 && num2 <= 6) {
          return `Let's multiply! ${questionText}. Think of ${num1} group${num1 > 1 ? 's' : ''} with ${num2} thing${num2 > 1 ? 's' : ''} in each group. Multiplication helps us count equal groups quickly. How many things in total?`;
        } else {
          return `Time for multiplication! ${questionText}. Multiplication is like repeated addition. You can think of it as adding ${num1} together ${num2} times, or ${num2} together ${num1} times. What's the answer?`;
        }
        
      case 'division':
        if (num1 <= 20) {
          return `Let's divide! ${questionText}. Imagine you have ${num1} cookie${num1 > 1 ? 's' : ''} and want to share them equally among ${num2} friend${num2 > 1 ? 's' : ''}. How many cookies does each friend get? Division means sharing equally!`;
        } else {
          return `Division challenge! ${questionText}. Division is about sharing things equally or making equal groups. If you have ${num1} things and divide them into groups of ${num2}, how many are in each group?`;
        }
        
      default:
        return `Let's solve this math problem: ${questionText}`;
    }
  };

  // Enhanced answer feedback with detailed explanations
  useEffect(() => {
    if (selectedAnswer !== null && correctAnswer !== null && currentQuestion) {
      if (selectedAnswer === correctAnswer) {
        const encouragements = [
          `Fantastic! ${correctAnswer} is absolutely correct! You're becoming a real math champion!`,
          `Perfect! The answer is ${correctAnswer}. You solved that beautifully!`,
          `Wonderful work! ${correctAnswer} is right! You're getting so good at this!`,
          `Excellent! ${correctAnswer} is the correct answer. Keep up the amazing work!`,
          `Bravo! You got ${correctAnswer}! You're a true math star!`
        ];
        const randomEncouragement = encouragements[Math.floor(Math.random() * encouragements.length)];
        speak(randomEncouragement);
      } else {
        const corrections = [
          `Not quite! The correct answer is ${correctAnswer}. Let's think about it: ${getAnswerExplanation(currentQuestion, correctAnswer)}`,
          `Good try! The right answer is ${correctAnswer}. ${getAnswerExplanation(currentQuestion, correctAnswer)}`,
          `Almost there! The answer is ${correctAnswer}. ${getAnswerExplanation(currentQuestion, correctAnswer)}`,
          `Nice effort! The correct answer is ${correctAnswer}. ${getAnswerExplanation(currentQuestion, correctAnswer)}`
        ];
        const randomCorrection = corrections[Math.floor(Math.random() * corrections.length)];
        speak(randomCorrection);
      }
    }
  }, [selectedAnswer, correctAnswer, isMuted]);

  // Helper function to explain the correct answer
  const getAnswerExplanation = (question: any, correctAnswer: string) => {
    const questionText = question.question;
    const questionType = question.type;
    const numbers = questionText.match(/\d+/g);
    
    if (!numbers || numbers.length < 2) return "Keep practicing!";
    
    const [num1, num2] = numbers.map((n: string) => parseInt(n));
    const result = parseInt(correctAnswer);
    
    switch (questionType) {
      case 'addition':
        return `When we add ${num1} plus ${num2}, we get ${result}. You can count: ${num1}, then ${num2} more makes ${result}!`;
      case 'subtraction':
        return `When we subtract ${num2} from ${num1}, we get ${result}. Start with ${num1} and take away ${num2} to get ${result}!`;
      case 'multiplication':
        return `${num1} times ${num2} equals ${result}. Think of ${num1} groups with ${num2} in each group!`;
      case 'division':
        return `${num1} divided by ${num2} equals ${result}. We can share ${num1} things into groups of ${num2} each!`;
      default:
        return "Keep practicing and you'll get it next time!";
    }
  };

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
