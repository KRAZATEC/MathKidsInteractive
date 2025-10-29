import { create } from 'zustand';
import { mathLessons, mathQuestions, type MathLesson, type MathQuestion } from '../mathData';

export type GamePhase = 'ready' | 'question' | 'completed';

interface MathState {
  // Learning Mode
  currentLesson: MathLesson;
  lessonIndex: number;
  isPlaying: boolean;
  
  // Section-based Learning Mode
  currentSectionLesson: MathLesson | null;
  
  // Adventure Mode
  gamePhase: GamePhase;
  currentQuestion: MathQuestion | null;
  questionNumber: number;
  totalQuestions: number;
  score: number;
  selectedAnswer: string | null;
  correctAnswer: string | null;
  currentDifficulty: 'beginner' | 'intermediate' | 'advanced';
  consecutiveCorrect: number;
  consecutiveWrong: number;
  selectedQuizSection: string | null;
  
  // Actions
  nextLesson: () => void;
  previousLesson: () => void;
  playLesson: () => void;
  stopLesson: () => void;
  
  // Section-based actions
  setSectionLesson: (lesson: MathLesson) => void;
  playSectionLesson: (lesson: MathLesson) => void;
  
  startQuiz: (section?: string) => void;
  selectAnswer: (answer: string) => void;
  nextQuestion: () => void;
  restartQuiz: () => void;
  setDifficulty: (difficulty: 'beginner' | 'intermediate' | 'advanced') => void;
}

export const useMath = create<MathState>((set, get) => ({
  // Initial state
  currentLesson: mathLessons[0],
  lessonIndex: 0,
  isPlaying: false,
  
  // Section-based learning
  currentSectionLesson: null,
  
  gamePhase: 'ready',
  currentQuestion: null,
  questionNumber: 0,
  totalQuestions: 15, // Fixed number of questions per quiz
  score: 0,
  selectedAnswer: null,
  correctAnswer: null,
  currentDifficulty: 'beginner',
  consecutiveCorrect: 0,
  consecutiveWrong: 0,
  selectedQuizSection: null,
  
  // Learning Mode actions
  nextLesson: () => {
    const { lessonIndex } = get();
    const nextIndex = (lessonIndex + 1) % mathLessons.length;
    set({
      lessonIndex: nextIndex,
      currentLesson: mathLessons[nextIndex],
      isPlaying: false
    });
  },
  
  previousLesson: () => {
    const { lessonIndex } = get();
    const prevIndex = lessonIndex === 0 ? mathLessons.length - 1 : lessonIndex - 1;
    set({
      lessonIndex: prevIndex,
      currentLesson: mathLessons[prevIndex],
      isPlaying: false
    });
  },
  
  playLesson: async () => {
    const { currentLesson } = get();
    set({ isPlaying: true });
    
    // Save lesson progress to backend
    try {
      await fetch(`/api/progress/lesson/${currentLesson.id}`, {
        method: 'POST',
        credentials: 'include',
      });
    } catch (error) {
      console.error('Failed to save lesson progress:', error);
    }
    
    // Calculate lesson duration based on narration length (roughly 1 second per 10 characters)
    const narrationLength = currentLesson.narration.length;
    const baseDuration = Math.max(12000, narrationLength * 100); // Minimum 12 seconds, or 100ms per character
    const lessonDuration = Math.min(baseDuration, 25000); // Maximum 25 seconds
    
    // Auto-stop lesson after calculated duration
    setTimeout(() => {
      set({ isPlaying: false });
    }, lessonDuration);
  },
  
  stopLesson: () => {
    set({ isPlaying: false });
  },
  
  // Adventure Mode actions
  startQuiz: (section?: string) => {
    let availableQuestions = mathQuestions;
    
    // Filter by section if provided
    if (section) {
      availableQuestions = availableQuestions.filter(q => q.type === section);
    }
    
    if (availableQuestions.length === 0) {
      console.warn('No questions available for selected section');
      return;
    }
    
    const shuffledQuestions = [...availableQuestions].sort(() => Math.random() - 0.5);
    set({
      gamePhase: 'question',
      currentQuestion: shuffledQuestions[0],
      questionNumber: 1,
      score: 0,
      selectedAnswer: null,
      correctAnswer: null,
      consecutiveCorrect: 0,
      consecutiveWrong: 0,
      selectedQuizSection: section || null
    });
  },
  
  selectAnswer: (answer: string) => {
    const { currentQuestion, score, consecutiveCorrect, consecutiveWrong, currentDifficulty } = get();
    if (!currentQuestion) return;
    
    const isCorrect = answer === currentQuestion.correctAnswer;
    const newConsecutiveCorrect = isCorrect ? consecutiveCorrect + 1 : 0;
    const newConsecutiveWrong = isCorrect ? 0 : consecutiveWrong + 1;
    
    // Adaptive difficulty: Increase difficulty after 3 consecutive correct answers
    let newDifficulty = currentDifficulty;
    if (newConsecutiveCorrect >= 3 && currentDifficulty === 'beginner') {
      newDifficulty = 'intermediate';
    } else if (newConsecutiveCorrect >= 3 && currentDifficulty === 'intermediate') {
      newDifficulty = 'advanced';
    }
    
    // Decrease difficulty after 3 consecutive wrong answers
    if (newConsecutiveWrong >= 3 && currentDifficulty === 'advanced') {
      newDifficulty = 'intermediate';
    } else if (newConsecutiveWrong >= 3 && currentDifficulty === 'intermediate') {
      newDifficulty = 'beginner';
    }
    
    set({
      selectedAnswer: answer,
      correctAnswer: currentQuestion.correctAnswer,
      score: isCorrect ? score + 1 : score,
      consecutiveCorrect: newConsecutiveCorrect,
      consecutiveWrong: newConsecutiveWrong,
      currentDifficulty: newDifficulty
    });
  },
  
  nextQuestion: async () => {
    const { questionNumber, totalQuestions, score, currentDifficulty, selectedQuizSection } = get();
    
    if (questionNumber >= totalQuestions) {
      // Save quiz score to backend
      try {
        await fetch('/api/progress/quiz', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            score,
            totalQuestions,
            difficulty: currentDifficulty,
            section: selectedQuizSection,
          }),
          credentials: 'include',
        });
      } catch (error) {
        console.error('Failed to save quiz score:', error);
      }
      
      set({
        gamePhase: 'completed',
        currentQuestion: null
      });
    } else {
      // Get all questions for the selected section (all difficulty levels)
      let availableQuestions = mathQuestions;
      
      // Filter by section if one is selected
      if (selectedQuizSection) {
        availableQuestions = availableQuestions.filter(q => q.type === selectedQuizSection);
      }
      
      // If we don't have enough questions, use what we have
      if (availableQuestions.length === 0) {
        console.warn('No questions available for selected criteria');
        return;
      }
      
      // Shuffle all available questions for the section
      const shuffledQuestions = [...availableQuestions].sort(() => Math.random() - 0.5);
      
      // Use modulo to cycle through questions if needed
      const questionIndex = (questionNumber - 1) % shuffledQuestions.length;
      
      set({
        currentQuestion: shuffledQuestions[questionIndex],
        questionNumber: questionNumber + 1,
        selectedAnswer: null,
        correctAnswer: null
      });
    }
  },
  
  restartQuiz: () => {
    set({
      gamePhase: 'ready',
      currentQuestion: null,
      questionNumber: 0,
      score: 0,
      selectedAnswer: null,
      correctAnswer: null,
      consecutiveCorrect: 0,
      consecutiveWrong: 0,
      selectedQuizSection: null
    });
  },

  setDifficulty: (difficulty: 'beginner' | 'intermediate' | 'advanced') => {
    set({ currentDifficulty: difficulty });
  },

  // Section-based lesson management
  setSectionLesson: (lesson: MathLesson) => {
    set({ currentSectionLesson: lesson });
  },

  playSectionLesson: async (lesson: MathLesson) => {
    set({ currentSectionLesson: lesson, isPlaying: true });
    
    // Save lesson progress to backend
    try {
      await fetch(`/api/progress/lesson/${lesson.id}`, {
        method: 'POST',
        credentials: 'include',
      });
    } catch (error) {
      console.error('Failed to save lesson progress:', error);
    }
    
    // Calculate lesson duration based on narration length
    const narrationLength = lesson.narration.length;
    const baseDuration = Math.max(12000, narrationLength * 100); // Minimum 12 seconds, or 100ms per character
    const lessonDuration = Math.min(baseDuration, 25000); // Maximum 25 seconds
    
    // Auto-stop lesson after calculated duration
    setTimeout(() => {
      set({ isPlaying: false });
    }, lessonDuration);
  }
}));
