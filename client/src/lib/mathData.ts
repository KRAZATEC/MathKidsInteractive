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
  difficulty: 'beginner' | 'intermediate' | 'advanced';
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
  // Beginner Addition Questions
  {
    id: 1,
    question: "What is 1 + 1?",
    options: ["1", "2", "3"],
    correctAnswer: "2",
    type: 'addition',
    difficulty: 'beginner'
  },
  {
    id: 2,
    question: "What is 2 + 1?",
    options: ["2", "3", "4"],
    correctAnswer: "3",
    type: 'addition',
    difficulty: 'beginner'
  },
  {
    id: 3,
    question: "What is 2 + 3?",
    options: ["4", "5", "6"],
    correctAnswer: "5",
    type: 'addition',
    difficulty: 'beginner'
  },
  {
    id: 4,
    question: "What is 3 + 2?",
    options: ["5", "6", "4"],
    correctAnswer: "5",
    type: 'addition',
    difficulty: 'beginner'
  },
  
  // Intermediate Addition
  {
    id: 5,
    question: "What is 5 + 4?",
    options: ["8", "9", "10"],
    correctAnswer: "9",
    type: 'addition',
    difficulty: 'intermediate'
  },
  {
    id: 6,
    question: "What is 7 + 6?",
    options: ["12", "13", "14"],
    correctAnswer: "13",
    type: 'addition',
    difficulty: 'intermediate'
  },
  
  // Advanced Addition
  {
    id: 7,
    question: "What is 12 + 15?",
    options: ["25", "27", "28"],
    correctAnswer: "27",
    type: 'addition',
    difficulty: 'advanced'
  },
  {
    id: 8,
    question: "What is 18 + 14?",
    options: ["30", "32", "34"],
    correctAnswer: "32",
    type: 'addition',
    difficulty: 'advanced'
  },
  
  // Beginner Subtraction Questions
  {
    id: 9,
    question: "What is 3 - 1?",
    options: ["1", "2", "3"],
    correctAnswer: "2",
    type: 'subtraction',
    difficulty: 'beginner'
  },
  {
    id: 10,
    question: "What is 5 - 2?",
    options: ["3", "2", "4"],
    correctAnswer: "3",
    type: 'subtraction',
    difficulty: 'beginner'
  },
  {
    id: 11,
    question: "What is 4 - 1?",
    options: ["3", "2", "4"],
    correctAnswer: "3",
    type: 'subtraction',
    difficulty: 'beginner'
  },
  
  // Intermediate Subtraction
  {
    id: 12,
    question: "What is 10 - 6?",
    options: ["3", "4", "5"],
    correctAnswer: "4",
    type: 'subtraction',
    difficulty: 'intermediate'
  },
  {
    id: 13,
    question: "What is 15 - 8?",
    options: ["6", "7", "8"],
    correctAnswer: "7",
    type: 'subtraction',
    difficulty: 'intermediate'
  },
  
  // Advanced Subtraction
  {
    id: 14,
    question: "What is 25 - 17?",
    options: ["7", "8", "9"],
    correctAnswer: "8",
    type: 'subtraction',
    difficulty: 'advanced'
  },
  {
    id: 15,
    question: "What is 30 - 14?",
    options: ["14", "15", "16"],
    correctAnswer: "16",
    type: 'subtraction',
    difficulty: 'advanced'
  },
  
  // Beginner Multiplication
  {
    id: 16,
    question: "What is 2 × 1?",
    options: ["1", "2", "3"],
    correctAnswer: "2",
    type: 'multiplication',
    difficulty: 'beginner'
  },
  {
    id: 17,
    question: "What is 2 × 2?",
    options: ["3", "4", "5"],
    correctAnswer: "4",
    type: 'multiplication',
    difficulty: 'beginner'
  },
  {
    id: 18,
    question: "What is 3 × 2?",
    options: ["5", "6", "7"],
    correctAnswer: "6",
    type: 'multiplication',
    difficulty: 'beginner'
  },
  
  // Intermediate Multiplication
  {
    id: 19,
    question: "What is 4 × 3?",
    options: ["10", "12", "14"],
    correctAnswer: "12",
    type: 'multiplication',
    difficulty: 'intermediate'
  },
  {
    id: 20,
    question: "What is 5 × 4?",
    options: ["18", "20", "22"],
    correctAnswer: "20",
    type: 'multiplication',
    difficulty: 'intermediate'
  },
  
  // Advanced Multiplication
  {
    id: 21,
    question: "What is 7 × 6?",
    options: ["40", "42", "44"],
    correctAnswer: "42",
    type: 'multiplication',
    difficulty: 'advanced'
  },
  {
    id: 22,
    question: "What is 8 × 7?",
    options: ["54", "56", "58"],
    correctAnswer: "56",
    type: 'multiplication',
    difficulty: 'advanced'
  },
  
  // Beginner Division
  {
    id: 23,
    question: "What is 4 ÷ 2?",
    options: ["1", "2", "3"],
    correctAnswer: "2",
    type: 'division',
    difficulty: 'beginner'
  },
  {
    id: 24,
    question: "What is 6 ÷ 2?",
    options: ["2", "3", "4"],
    correctAnswer: "3",
    type: 'division',
    difficulty: 'beginner'
  },
  {
    id: 25,
    question: "What is 8 ÷ 4?",
    options: ["2", "3", "4"],
    correctAnswer: "2",
    type: 'division',
    difficulty: 'beginner'
  },
  
  // Intermediate Division
  {
    id: 26,
    question: "What is 12 ÷ 3?",
    options: ["3", "4", "5"],
    correctAnswer: "4",
    type: 'division',
    difficulty: 'intermediate'
  },
  {
    id: 27,
    question: "What is 15 ÷ 5?",
    options: ["2", "3", "4"],
    correctAnswer: "3",
    type: 'division',
    difficulty: 'intermediate'
  },
  
  // Advanced Division
  {
    id: 28,
    question: "What is 24 ÷ 6?",
    options: ["3", "4", "5"],
    correctAnswer: "4",
    type: 'division',
    difficulty: 'advanced'
  },
  {
    id: 29,
    question: "What is 35 ÷ 7?",
    options: ["4", "5", "6"],
    correctAnswer: "5",
    type: 'division',
    difficulty: 'advanced'
  },
  {
    id: 30,
    question: "What is 48 ÷ 8?",
    options: ["5", "6", "7"],
    correctAnswer: "6",
    type: 'division',
    difficulty: 'advanced'
  }
];
