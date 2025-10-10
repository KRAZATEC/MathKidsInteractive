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
  
  // Actions
  nextLesson: () => void;
  previousLesson: () => void;
  playLesson: () => void;
  stopLesson: () => void;
  
  startQuiz: () => void;
  selectAnswer: (answer: string) => void;
  nextQuestion: () => void;
  restartQuiz: () => void;
}

export const useMath = create<MathState>((set, get) => ({
  // Initial state
  currentLesson: mathLessons[0],
  lessonIndex: 0,
  isPlaying: false,
  
  gamePhase: 'ready',
  currentQuestion: null,
  questionNumber: 0,
  totalQuestions: mathQuestions.length,
  score: 0,
  selectedAnswer: null,
  correctAnswer: null,
  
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
    const shuffledQuestions = [...mathQuestions].sort(() => Math.random() - 0.5);
    set({
      gamePhase: 'question',
      currentQuestion: shuffledQuestions[0],
      questionNumber: 1,
      score: 0,
      selectedAnswer: null,
      correctAnswer: null
    });
  },
  
  selectAnswer: (answer: string) => {
    const { currentQuestion, score } = get();
    if (!currentQuestion) return;
    
    const isCorrect = answer === currentQuestion.correctAnswer;
    set({
      selectedAnswer: answer,
      correctAnswer: currentQuestion.correctAnswer,
      score: isCorrect ? score + 1 : score
    });
  },
  
  nextQuestion: async () => {
    const { questionNumber, totalQuestions, score } = get();
    
    if (questionNumber >= totalQuestions) {
      // Save quiz score to backend
      try {
        await fetch('/api/progress/quiz', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            score,
            totalQuestions,
            difficulty: 'beginner', // TODO: Make this dynamic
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
      const shuffledQuestions = [...mathQuestions].sort(() => Math.random() - 0.5);
      set({
        currentQuestion: shuffledQuestions[questionNumber],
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
      correctAnswer: null
    });
  }
}));
