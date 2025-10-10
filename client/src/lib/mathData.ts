export interface MathLesson {
  id: number;
  title: string;
  description: string;
  type: 'addition' | 'subtraction' | 'multiplication' | 'division';
  example: string;
  narration: string;
}

export interface MathQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: string;
  type: 'addition' | 'subtraction' | 'multiplication' | 'division';
}

export const mathLessons: MathLesson[] = [
  {
    id: 1,
    title: "Addition with Fruits",
    description: "Learn how to add numbers using delicious fruits!",
    type: 'addition',
    example: "1 🍎 + 1 🍎 = 2 🍎",
    narration: "Welcome to our math adventure! Today, let's learn addition with apples. If we have one apple, and we add one more apple, how many apples do we have? That's right! Two apples! When we add numbers together, we get more. Let's try another example. Two apples plus one apple equals three apples! Addition means putting things together to make more."
  },
  {
    id: 2,
    title: "Subtraction with Animals",
    description: "Discover subtraction using cute animals!",
    type: 'subtraction',
    example: "3 🐱 - 1 🐱 = 2 🐱",
    narration: "Now let's learn about subtraction with our animal friends! We have three cute cats. If one cat goes home, how many cats are left? Let's count together: three cats minus one cat equals two cats! Subtraction means taking away or removing things. When we subtract, we have fewer things than we started with. Let's practice with more animals!"
  },
  {
    id: 3,
    title: "Multiplication with Shapes",
    description: "Explore multiplication using colorful shapes!",
    type: 'multiplication',
    example: "2 × 3 = 6 circles",
    narration: "Let's discover multiplication with shapes! Multiplication is like adding the same number many times. If we have 2 groups of 3 circles, how many circles do we have in total? We can count: 3 plus 3 equals 6! Or we can multiply: 2 times 3 equals 6! Multiplication makes counting faster when we have groups of the same amount."
  },
  {
    id: 4,
    title: "Division with Objects",
    description: "Learn division by sharing objects equally!",
    type: 'division',
    example: "6 ÷ 2 = 3 cookies each",
    narration: "Finally, let's learn about division by sharing! Division means splitting things into equal groups. If we have 6 cookies and want to share them equally between 2 friends, how many cookies does each friend get? Let's divide: 6 divided by 2 equals 3 cookies each! Division helps us share things fairly and equally among everyone."
  }
];

export const mathQuestions: MathQuestion[] = [
  // Addition Questions
  {
    id: 1,
    question: "What is 2 + 3?",
    options: ["4", "5", "6"],
    correctAnswer: "5",
    type: 'addition'
  },
  {
    id: 2,
    question: "What is 1 + 4?",
    options: ["5", "6", "4"],
    correctAnswer: "5",
    type: 'addition'
  },
  {
    id: 3,
    question: "What is 3 + 2?",
    options: ["6", "5", "4"],
    correctAnswer: "5",
    type: 'addition'
  },
  {
    id: 4,
    question: "What is 4 + 1?",
    options: ["4", "5", "6"],
    correctAnswer: "5",
    type: 'addition'
  },
  
  // Subtraction Questions
  {
    id: 5,
    question: "What is 5 - 2?",
    options: ["3", "2", "4"],
    correctAnswer: "3",
    type: 'subtraction'
  },
  {
    id: 6,
    question: "What is 6 - 3?",
    options: ["2", "3", "4"],
    correctAnswer: "3",
    type: 'subtraction'
  },
  {
    id: 7,
    question: "What is 4 - 1?",
    options: ["3", "2", "4"],
    correctAnswer: "3",
    type: 'subtraction'
  },
  {
    id: 8,
    question: "What is 7 - 4?",
    options: ["3", "4", "2"],
    correctAnswer: "3",
    type: 'subtraction'
  },
  
  // Simple Multiplication
  {
    id: 9,
    question: "What is 2 × 2?",
    options: ["3", "4", "5"],
    correctAnswer: "4",
    type: 'multiplication'
  },
  {
    id: 10,
    question: "What is 3 × 1?",
    options: ["3", "4", "2"],
    correctAnswer: "3",
    type: 'multiplication'
  },
  {
    id: 11,
    question: "What is 2 × 3?",
    options: ["5", "6", "7"],
    correctAnswer: "6",
    type: 'multiplication'
  },
  {
    id: 12,
    question: "What is 4 × 1?",
    options: ["4", "5", "3"],
    correctAnswer: "4",
    type: 'multiplication'
  },
  
  // Simple Division
  {
    id: 13,
    question: "What is 6 ÷ 2?",
    options: ["2", "3", "4"],
    correctAnswer: "3",
    type: 'division'
  },
  {
    id: 14,
    question: "What is 8 ÷ 4?",
    options: ["2", "3", "1"],
    correctAnswer: "2",
    type: 'division'
  },
  {
    id: 15,
    question: "What is 10 ÷ 5?",
    options: ["2", "3", "5"],
    correctAnswer: "2",
    type: 'division'
  },
  {
    id: 16,
    question: "What is 9 ÷ 3?",
    options: ["3", "2", "4"],
    correctAnswer: "3",
    type: 'division'
  }
];
