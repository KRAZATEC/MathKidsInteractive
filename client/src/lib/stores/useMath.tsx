import { create } from 'zustand';
import { mathLessons, mathQuestions, type MathLesson, type MathQuestion } from '../mathData';

export type GamePhase = 'ready' | 'question' | 'completed';

interface MathState {
  // Learning Mode
  currentLesson: MathLesson;
  lessonIndex: number;
  isPlaying: boolean;
  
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
  
  // Actions
  nextLesson: () => void;
  previousLesson: () => void;
  playLesson: () => void;
  stopLesson: () => void;
  
  startQuiz: () => void;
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
  
  gamePhase: 'ready',
  currentQuestion: null,
  questionNumber: 0,
  totalQuestions: 10, // Fixed number of questions per quiz
  score: 0,
  selectedAnswer: null,
  correctAnswer: null,
  currentDifficulty: 'beginner',
  consecutiveCorrect: 0,
  consecutiveWrong: 0,
  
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
    
    // Auto-stop lesson after duration
    setTimeout(() => {
      set({ isPlaying: false });
    }, 8000); // 8 seconds lesson duration
  },
  
  stopLesson: () => {
    set({ isPlaying: false });
  },
  
  // Adventure Mode actions
  startQuiz: () => {
    const { currentDifficulty } = get();
    const questionsForDifficulty = mathQuestions.filter(q => q.difficulty === currentDifficulty);
    const shuffledQuestions = [...questionsForDifficulty].sort(() => Math.random() - 0.5);
    set({
      gamePhase: 'question',
      currentQuestion: shuffledQuestions[0],
      questionNumber: 1,
      score: 0,
      selectedAnswer: null,
      correctAnswer: null,
      consecutiveCorrect: 0,
      consecutiveWrong: 0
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
    const { questionNumber, totalQuestions, score, currentDifficulty } = get();
    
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
      // Get questions for current difficulty
      const questionsForDifficulty = mathQuestions.filter(q => q.difficulty === currentDifficulty);
      const shuffledQuestions = [...questionsForDifficulty].sort(() => Math.random() - 0.5);
      set({
        currentQuestion: shuffledQuestions[questionNumber % shuffledQuestions.length],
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
      consecutiveWrong: 0
    });
  },

  setDifficulty: (difficulty: 'beginner' | 'intermediate' | 'advanced') => {
    set({ currentDifficulty: difficulty });
  }
}));
