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
  // Addition Lessons (15 lessons)
  {
    id: 1,
    title: "Basic Addition with 1",
    description: "Start with simple addition using the number 1",
    type: 'addition',
    example: "1 + 1 = 2",
    narration: "Welcome to addition! Let's start with the easiest addition. What happens when we add 1 + 1? We get 2! Addition means putting things together to make more."
  },
  {
    id: 2,
    title: "Adding 2 Apples",
    description: "Learn addition with 2 using apples",
    type: 'addition',
    example: "2 🍎 + 1 🍎 = 3 🍎",
    narration: "Now let's add with 2! If we have 2 apples and add 1 more apple, how many do we have? That's right - 3 apples!"
  },
  {
    id: 3,
    title: "Adding with 3",
    description: "Practice addition with the number 3",
    type: 'addition',
    example: "3 🦋 + 2 🦋 = 5 🦋",
    narration: "Let's try adding 3 plus 2. Count with me: 3, 4, 5! When we add 3 and 2, we get 5. Great job!"
  },
  {
    id: 4,
    title: "Counting Fingers",
    description: "Use your fingers to add numbers up to 5",
    type: 'addition',
    example: "2 + 3 = 5 fingers",
    narration: "Use your fingers to help! Hold up 2 fingers, then 3 more. Count them all: 1, 2, 3, 4, 5! That's how 2 + 3 = 5!"
  },
  {
    id: 5,
    title: "Adding with 4",
    description: "Learn addition with the number 4",
    type: 'addition',
    example: "4 🍓 + 1 🍓 = 5 🍓",
    narration: "Now we're adding with 4! When we have 4 things and add 1 more, we get 5 things total. Addition makes our numbers bigger!"
  },
  {
    id: 6,
    title: "Fun with 5",
    description: "Addition problems with 5",
    type: 'addition',
    example: "5 🐻 + 2 🐻 = 7 🐻",
    narration: "Let's add 5 plus 2. Start with 5 and count 2 more: 6, 7! So 5 + 2 = 7. You're getting so good at this!"
  },
  {
    id: 7,
    title: "Adding with 6",
    description: "Practice addition with 6",
    type: 'addition',
    example: "6 🐠 + 3 🐠 = 9 🐠",
    narration: "Now let's try 6 + 3. Start at 6 and count up 3 more: 7, 8, 9! So 6 + 3 = 9. Excellent work!"
  },
  {
    id: 8,
    title: "Lucky Number 7",
    description: "Addition with the lucky number 7",
    type: 'addition',
    example: "7 🍀 + 2 🍀 = 9 🍀",
    narration: "Seven is a lucky number! Let's add 7 + 2. Count from 7: 8, 9! So 7 + 2 = 9. You're becoming a math star!"
  },
  {
    id: 9,
    title: "Adding with 8",
    description: "Learn addition with 8",
    type: 'addition',
    example: "8 🐙 + 1 🐙 = 9 🐙",
    narration: "Let's add 8 + 1. When we add just 1 to any number, we get the next number! So 8 + 1 = 9!"
  },
  {
    id: 10,
    title: "Almost Double Digits",
    description: "Addition with 9",
    type: 'addition',
    example: "9 ⭐ + 1 ⭐ = 10 ⭐",
    narration: "9 + 1 is special! It gives us 10 - our first number with two digits! You've learned so much about addition!"
  },
  {
    id: 11,
    title: "Adding to Make 10",
    description: "Different ways to make 10",
    type: 'addition',
    example: "4 🎈 + 6 🎈 = 10 🎈",
    narration: "There are many ways to make 10! Like 4 + 6 = 10. Can you think of other ways? How about 5 + 5 or 3 + 7?"
  },
  {
    id: 12,
    title: "Double Trouble - Adding Same Numbers",
    description: "Adding identical numbers together",
    type: 'addition',
    example: "3 🎭 + 3 🎭 = 6 🎭",
    narration: "When we add the same number to itself, we call it doubling! 3 + 3 = 6. Double means two of the same thing!"
  },
  {
    id: 13,
    title: "Adding Three Numbers",
    description: "Learn to add three small numbers",
    type: 'addition',
    example: "2 🎯 + 2 🎯 + 2 🎯 = 6 🎯",
    narration: "Sometimes we add three numbers! Like 2 + 2 + 2. Add the first two: 2 + 2 = 4, then add the last one: 4 + 2 = 6!"
  },
  {
    id: 14,
    title: "Big Addition",
    description: "Adding larger single-digit numbers",
    type: 'addition',
    example: "8 🏀 + 7 🏀 = 15 🏀",
    narration: "Now for bigger addition! 8 + 7 = 15. Count from 8: 9, 10, 11, 12, 13, 14, 15! You can add big numbers now!"
  },
  {
    id: 15,
    title: "Addition Master",
    description: "You're an addition expert now!",
    type: 'addition',
    example: "9 🏆 + 8 🏆 = 17 🏆",
    narration: "Congratulations! You're an addition master! 9 + 8 = 17. You can add any numbers now. Remember, addition means putting things together!"
  },

  // Subtraction Lessons (15 lessons)
  {
    id: 16,
    title: "Taking Away 1",
    description: "Learn basic subtraction by taking away 1",
    type: 'subtraction',
    example: "2 🍌 - 1 🍌 = 1 🍌",
    narration: "Now let's learn subtraction! When we take away 1 from 2, we get 1. Subtraction means taking things away to have fewer."
  },
  {
    id: 17,
    title: "Birds Flying Away",
    description: "Subtraction with birds",
    type: 'subtraction',
    example: "3 🐦 - 1 🐦 = 2 🐦",
    narration: "Imagine 3 birds on a tree. If 1 bird flies away, how many are left? 3 - 1 = 2 birds! Subtraction shows what's left behind."
  },
  {
    id: 18,
    title: "Eating Cookies",
    description: "Subtraction by eating cookies",
    type: 'subtraction',
    example: "5 🍪 - 2 🍪 = 3 🍪",
    narration: "You have 5 cookies and eat 2. How many are left? 5 - 2 = 3 cookies! When we subtract, we have fewer than before."
  },
  {
    id: 19,
    title: "Counting Down",
    description: "Learn to count backwards for subtraction",
    type: 'subtraction',
    example: "4 🎲 - 2 🎲 = 2 🎲",
    narration: "To subtract 4 - 2, start at 4 and count backwards 2 steps: 4, 3, 2! So 4 - 2 = 2. Counting backwards helps with subtraction!"
  },
  {
    id: 20,
    title: "Taking Away All",
    description: "What happens when you subtract everything",
    type: 'subtraction',
    example: "3 🎪 - 3 🎪 = 0",
    narration: "What if we take away everything? 3 - 3 = 0! When we subtract a number from itself, we get zero - nothing left!"
  },
  {
    id: 21,
    title: "Flowers in a Garden",
    description: "Subtraction story with flowers",
    type: 'subtraction',
    example: "6 🌸 - 2 🌸 = 4 🌸",
    narration: "A garden has 6 flowers. Someone picks 2 flowers. How many flowers are still in the garden? 6 - 2 = 4 flowers!"
  },
  {
    id: 22,
    title: "Balloons Popping",
    description: "Subtraction with balloons",
    type: 'subtraction',
    example: "7 🎈 - 3 🎈 = 4 🎈",
    narration: "You have 7 balloons and 3 pop! How many balloons are left? 7 - 3 = 4 balloons. Pop! Pop! Pop!"
  },
  {
    id: 23,
    title: "Cookie Jar Subtraction",
    description: "Practice subtracting from 10 with cookies",
    type: 'subtraction',
    example: "10 🍪 - 4 🍪 = 6 🍪",
    narration: "There are 10 cookies in the jar! We eat 4 cookies. 10 - 4 = 6 cookies left! Count them: 6 delicious cookies remain!"
  },
  {
    id: 24,
    title: "Cars in a Parking Lot",
    description: "Subtraction story with cars",
    type: 'subtraction',
    example: "8 🚗 - 5 🚗 = 3 🚗",
    narration: "8 cars are parked. 5 cars drive away. How many cars are still parked? 8 - 5 = 3 cars remain!"
  },
  {
    id: 25,
    title: "Cats Going Home",
    description: "Subtraction with cats",
    type: 'subtraction',
    example: "9 🐱 - 4 🐱 = 5 🐱",
    narration: "9 cats are playing. 4 cats go home for dinner. How many cats are still playing? 9 - 4 = 5 cats!"
  },
  {
    id: 26,
    title: "All Birds Fly Away",
    description: "Subtraction to zero with birds",
    type: 'subtraction',
    example: "5 🐦 - 5 🐦 = 0",
    narration: "5 birds are on a tree. All 5 birds fly away! 5 - 5 = 0. Zero means no birds are left on the tree!"
  },
  {
    id: 27,
    title: "Big Subtraction",
    description: "Subtracting larger numbers",
    type: 'subtraction',
    example: "12 🌟 - 7 🌟 = 5 🌟",
    narration: "Now for bigger subtraction! 12 - 7 = 5. Count back from 12: 11, 10, 9, 8, 7, 6, 5! You can subtract big numbers!"
  },
  {
    id: 28,
    title: "Almost Gone",
    description: "Subtracting to leave just 1",
    type: 'subtraction',
    example: "6 🧸 - 5 🧸 = 1 🧸",
    narration: "Sometimes when we subtract, just 1 is left! Like 6 - 5 = 1. Almost everything is gone, but 1 remains!"
  },
  {
    id: 29,
    title: "Subtraction Patterns",
    description: "Notice patterns in subtraction",
    type: 'subtraction',
    example: "8 🔺 - 2 🔺 = 6 🔺",
    narration: "Look for patterns! When we subtract 2 from any number, we go back 2 steps. 8 - 2 = 6. Patterns make math easier!"
  },
  {
    id: 30,
    title: "Subtraction Expert",
    description: "You're a subtraction master!",
    type: 'subtraction',
    example: "15 🏅 - 8 🏅 = 7 🏅",
    narration: "Amazing! You're a subtraction expert! 15 - 8 = 7. You understand that subtraction means taking away to have fewer!"
  },

  // Multiplication Lessons (15 lessons)
  {
    id: 31,
    title: "Groups of 1",
    description: "Introduction to multiplication with 1",
    type: 'multiplication',
    example: "3 🎁 × 1 = 3 🎁",
    narration: "Welcome to multiplication! When we have 3 groups of 1, we have 3 things total. 3 × 1 = 3. Multiplication is about groups!"
  },
  {
    id: 32,
    title: "Pairs of Things",
    description: "Multiplication by 2 - making pairs",
    type: 'multiplication',
    example: "2 🦴 × 2 = 4 🦴",
    narration: "Let's make pairs! 2 groups of 2 things gives us 4 things total. 2 × 2 = 4. Pairs mean groups of 2!"
  },
  {
    id: 33,
    title: "Three Little Pigs",
    description: "Multiplication by 3",
    type: 'multiplication',
    example: "3 🐷 × 2 = 6 sticks",
    narration: "Like the three little pigs! If each pig has 2 sticks, how many sticks total? 3 × 2 = 6 sticks! Three groups of two!"
  },
  {
    id: 34,
    title: "Car Wheels",
    description: "Multiplication with car wheels",
    type: 'multiplication',
    example: "2 🚗 × 4 = 8 wheels",
    narration: "Each car has 4 wheels. If we have 2 cars, how many wheels total? 2 × 4 = 8 wheels! Count them: 4, 8!"
  },
  {
    id: 35,
    title: "Hands and Fingers",
    description: "Multiplication with hands",
    type: 'multiplication',
    example: "2 hands × 5 = 10 fingers",
    narration: "You have 2 hands with 5 fingers each. How many fingers total? 2 × 5 = 10 fingers! Count your fingers!"
  },
  {
    id: 36,
    title: "Spider Legs",
    description: "Multiplication with spiders",
    type: 'multiplication',
    example: "1 🕷️ × 8 = 8 legs",
    narration: "A spider has 8 legs. If we have 1 spider, that's 1 × 8 = 8 legs! Spiders have lots of legs!"
  },
  {
    id: 37,
    title: "Ice Cream Scoops",
    description: "Multiplication with ice cream",
    type: 'multiplication',
    example: "3 🍦 × 2 = 6 scoops",
    narration: "3 ice cream cones, each with 2 scoops. How many scoops total? 3 × 2 = 6 scoops! Yummy multiplication!"
  },
  {
    id: 38,
    title: "Flower Petals",
    description: "Multiplication with flowers",
    type: 'multiplication',
    example: "4 🌸 × 5 = 20 petals",
    narration: "4 flowers, each with 5 petals. How many petals in total? 4 × 5 = 20 petals! Beautiful multiplication!"
  },
  {
    id: 39,
    title: "Pizza Slices",
    description: "Multiplication with pizza",
    type: 'multiplication',
    example: "2 🍕 × 8 = 16 slices",
    narration: "2 pizzas cut into 8 slices each. How many slices total? 2 × 8 = 16 slices! Pizza multiplication is delicious!"
  },
  {
    id: 40,
    title: "Eggs in Cartons",
    description: "Multiplication with egg cartons",
    type: 'multiplication',
    example: "3 📦 × 12 🥚 = 36 🥚",
    narration: "3 egg cartons with 12 eggs each. How many eggs total? 3 × 12 = 36 eggs! That's a lot of eggs!"
  },
  {
    id: 41,
    title: "Double Everything",
    description: "Multiplying by 2 doubles things",
    type: 'multiplication',
    example: "6 🍒 × 2 = 12 🍒",
    narration: "When we multiply by 2, we double everything! 6 × 2 = 12. Double means twice as much!"
  },
  {
    id: 42,
    title: "Flower Garden Groups",
    description: "Multiplying by 3 with flowers",
    type: 'multiplication',
    example: "4 🌸 × 3 = 12 🌸",
    narration: "We have 4 flower groups, each with 3 flowers! 4 × 3 = 12 beautiful flowers total in our garden!"
  },
  {
    id: 43,
    title: "Rabbit Hop Counting",
    description: "Skip counting with rabbit hops",
    type: 'multiplication',
    example: "5 🐰 × 4 hops = 20 hops",
    narration: "5 rabbits each take 4 hops! Count by 4s: 4, 8, 12, 16, 20! That's 5 × 4 = 20 total hops!"
  },
  {
    id: 44,
    title: "Bee Hive Arrays",
    description: "Visualize multiplication with bee arrays",
    type: 'multiplication',
    example: "3 rows × 6 🐝 = 18 🐝",
    narration: "Look at our bee hive! 3 rows of 6 bees each. That's an array! 3 × 6 = 18 busy bees total!"
  },
  {
    id: 45,
    title: "Multiplication Master",
    description: "You're a multiplication expert!",
    type: 'multiplication',
    example: "7 🏆 × 8 = 56 🏆",
    narration: "Fantastic! You're a multiplication master! 7 × 8 = 56. You understand that multiplication means equal groups!"
  },

  // Division Lessons (15 lessons)
  {
    id: 46,
    title: "Sharing Equally",
    description: "Introduction to division as sharing",
    type: 'division',
    example: "4 🍪 ÷ 2 = 2 🍪 each",
    narration: "Division is about sharing equally! If we have 4 cookies to share between 2 friends, each gets 2 cookies. 4 ÷ 2 = 2!"
  },
  {
    id: 47,
    title: "Making Groups",
    description: "Division as making equal groups",
    type: 'division',
    example: "6 🍭 ÷ 3 = 2 🍭",
    narration: "We can divide 6 things into 3 equal groups. Each group has 2 things! 6 ÷ 3 = 2. Division makes equal groups!"
  },
  {
    id: 48,
    title: "Toys for Children",
    description: "Division story with toys",
    type: 'division',
    example: "8 🧸 ÷ 4 = 2 each",
    narration: "8 toys shared among 4 children. How many toys does each child get? 8 ÷ 4 = 2 toys each! Everyone gets the same!"
  },
  {
    id: 49,
    title: "Dividing by 1",
    description: "What happens when we divide by 1",
    type: 'division',
    example: "5 🎨 ÷ 1 = 5 🎨",
    narration: "When we divide by 1, nothing changes! 5 ÷ 1 = 5. Dividing by 1 means keeping everything together!"
  },
  {
    id: 50,
    title: "Same Number Division",
    description: "Dividing a number by itself",
    type: 'division',
    example: "7 ⚽ ÷ 7 = 1 ⚽ each",
    narration: "When we divide a number by itself, we always get 1! 7 ÷ 7 = 1. Each group has 1 thing!"
  },
  {
    id: 51,
    title: "Pencils in Boxes",
    description: "Division with pencils",
    type: 'division',
    example: "12 ✏️ ÷ 3 = 4 each",
    narration: "12 pencils divided into 3 boxes. How many pencils in each box? 12 ÷ 3 = 4 pencils per box!"
  },
  {
    id: 52,
    title: "Slicing Pizza",
    description: "Division with pizza slices",
    type: 'division',
    example: "16 🍕 ÷ 4 = 4 slices each",
    narration: "16 pizza slices shared among 4 people. How many slices each? 16 ÷ 4 = 4 slices per person!"
  },
  {
    id: 53,
    title: "Books on Shelves",
    description: "Division with books",
    type: 'division',
    example: "15 📚 ÷ 5 = 3 each",
    narration: "15 books arranged on 5 shelves equally. How many books per shelf? 15 ÷ 5 = 3 books each!"
  },
  {
    id: 54,
    title: "Candy in Bags",
    description: "Division with candy",
    type: 'division',
    example: "20 🍬 ÷ 4 = 5 each",
    narration: "20 candies divided into 4 bags. How many candies in each bag? 20 ÷ 4 = 5 candies per bag!"
  },
  {
    id: 55,
    title: "Teams for Games",
    description: "Division for making teams",
    type: 'division',
    example: "18 👦👧 ÷ 6 = 3 per team",
    narration: "18 kids want to make 6 equal teams. How many kids per team? 18 ÷ 6 = 3 kids per team!"
  },
  {
    id: 56,
    title: "Dividing by 10",
    description: "Division by 10 patterns",
    type: 'division',
    example: "30 🔢 ÷ 10 = 3 🔢",
    narration: "When we divide by 10, we remove a zero! 30 ÷ 10 = 3. Look for patterns in division!"
  },
  {
    id: 57,
    title: "Fair Sharing",
    description: "Division ensures fairness",
    type: 'division',
    example: "24 🎲 ÷ 6 = 4 🎲 each",
    narration: "Division helps us share fairly! 24 things shared among 6 groups gives 4 in each group. 24 ÷ 6 = 4!"
  },
  {
    id: 58,
    title: "Backwards Multiplication",
    description: "Division is the opposite of multiplication",
    type: 'division',
    example: "35 🔄 ÷ 7 = 5 🔄",
    narration: "Division is backwards multiplication! If 7 × 5 = 35, then 35 ÷ 7 = 5. They're opposites!"
  },
  {
    id: 59,
    title: "No Remainder",
    description: "Division with perfect sharing",
    type: 'division',
    example: "36 ✨ ÷ 9 = 4 ✨ each",
    narration: "Perfect division means everyone gets the same with nothing left over! 36 ÷ 9 = 4 exactly!"
  },
  {
    id: 60,
    title: "Division Champion",
    description: "You're a division expert!",
    type: 'division',
    example: "48 🏆 ÷ 8 = 6 🏆 each",
    narration: "Excellent! You're a division champion! 48 ÷ 8 = 6. You understand division means sharing equally and making fair groups!"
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
  },

  // Additional Addition Questions (to reach 15 total)
  {
    id: 31,
    question: "What is 4 + 4?",
    options: ["7", "8", "9"],
    correctAnswer: "8",
    type: 'addition',
    difficulty: 'beginner'
  },
  {
    id: 32,
    question: "What is 6 + 3?",
    options: ["8", "9", "10"],
    correctAnswer: "9",
    type: 'addition',
    difficulty: 'beginner'
  },
  {
    id: 33,
    question: "What is 8 + 7?",
    options: ["14", "15", "16"],
    correctAnswer: "15",
    type: 'addition',
    difficulty: 'intermediate'
  },
  {
    id: 34,
    question: "What is 9 + 8?",
    options: ["16", "17", "18"],
    correctAnswer: "17",
    type: 'addition',
    difficulty: 'intermediate'
  },
  {
    id: 35,
    question: "What is 11 + 9?",
    options: ["19", "20", "21"],
    correctAnswer: "20",
    type: 'addition',
    difficulty: 'intermediate'
  },
  {
    id: 36,
    question: "What is 25 + 18?",
    options: ["42", "43", "44"],
    correctAnswer: "43",
    type: 'addition',
    difficulty: 'advanced'
  },
  {
    id: 37,
    question: "What is 34 + 27?",
    options: ["60", "61", "62"],
    correctAnswer: "61",
    type: 'addition',
    difficulty: 'advanced'
  },

  // Additional Subtraction Questions (to reach 15 total)
  {
    id: 38,
    question: "What is 6 - 3?",
    options: ["2", "3", "4"],
    correctAnswer: "3",
    type: 'subtraction',
    difficulty: 'beginner'
  },
  {
    id: 39,
    question: "What is 8 - 5?",
    options: ["2", "3", "4"],
    correctAnswer: "3",
    type: 'subtraction',
    difficulty: 'beginner'
  },
  {
    id: 40,
    question: "What is 9 - 4?",
    options: ["4", "5", "6"],
    correctAnswer: "5",
    type: 'subtraction',
    difficulty: 'beginner'
  },
  {
    id: 41,
    question: "What is 12 - 7?",
    options: ["4", "5", "6"],
    correctAnswer: "5",
    type: 'subtraction',
    difficulty: 'intermediate'
  },
  {
    id: 42,
    question: "What is 18 - 9?",
    options: ["8", "9", "10"],
    correctAnswer: "9",
    type: 'subtraction',
    difficulty: 'intermediate'
  },
  {
    id: 43,
    question: "What is 20 - 13?",
    options: ["6", "7", "8"],
    correctAnswer: "7",
    type: 'subtraction',
    difficulty: 'intermediate'
  },
  {
    id: 44,
    question: "What is 40 - 23?",
    options: ["16", "17", "18"],
    correctAnswer: "17",
    type: 'subtraction',
    difficulty: 'advanced'
  },
  {
    id: 45,
    question: "What is 50 - 28?",
    options: ["21", "22", "23"],
    correctAnswer: "22",
    type: 'subtraction',
    difficulty: 'advanced'
  },

  // Additional Multiplication Questions (to reach 15 total)
  {
    id: 46,
    question: "What is 3 × 3?",
    options: ["8", "9", "10"],
    correctAnswer: "9",
    type: 'multiplication',
    difficulty: 'beginner'
  },
  {
    id: 47,
    question: "What is 4 × 2?",
    options: ["6", "8", "10"],
    correctAnswer: "8",
    type: 'multiplication',
    difficulty: 'beginner'
  },
  {
    id: 47,
    question: "What is 5 × 2?",
    options: ["8", "10", "12"],
    correctAnswer: "10",
    type: 'multiplication',
    difficulty: 'beginner'
  },
  {
    id: 48,
    question: "What is 6 × 3?",
    options: ["16", "18", "20"],
    correctAnswer: "18",
    type: 'multiplication',
    difficulty: 'intermediate'
  },
  {
    id: 49,
    question: "What is 7 × 4?",
    options: ["26", "28", "30"],
    correctAnswer: "28",
    type: 'multiplication',
    difficulty: 'intermediate'
  },
  {
    id: 50,
    question: "What is 8 × 5?",
    options: ["38", "40", "42"],
    correctAnswer: "40",
    type: 'multiplication',
    difficulty: 'intermediate'
  },
  {
    id: 51,
    question: "What is 9 × 6?",
    options: ["52", "54", "56"],
    correctAnswer: "54",
    type: 'multiplication',
    difficulty: 'advanced'
  },
  {
    id: 52,
    question: "What is 12 × 3?",
    options: ["34", "36", "38"],
    correctAnswer: "36",
    type: 'multiplication',
    difficulty: 'advanced'
  },

  // Additional Division Questions (to reach 15 total)
  {
    id: 53,
    question: "What is 10 ÷ 2?",
    options: ["4", "5", "6"],
    correctAnswer: "5",
    type: 'division',
    difficulty: 'beginner'
  },
  {
    id: 54,
    question: "What is 9 ÷ 3?",
    options: ["2", "3", "4"],
    correctAnswer: "3",
    type: 'division',
    difficulty: 'beginner'
  },
  {
    id: 55,
    question: "What is 14 ÷ 2?",
    options: ["6", "7", "8"],
    correctAnswer: "7",
    type: 'division',
    difficulty: 'beginner'
  },
  {
    id: 56,
    question: "What is 16 ÷ 4?",
    options: ["3", "4", "5"],
    correctAnswer: "4",
    type: 'division',
    difficulty: 'intermediate'
  },
  {
    id: 57,
    question: "What is 18 ÷ 6?",
    options: ["2", "3", "4"],
    correctAnswer: "3",
    type: 'division',
    difficulty: 'intermediate'
  },
  {
    id: 58,
    question: "What is 21 ÷ 7?",
    options: ["2", "3", "4"],
    correctAnswer: "3",
    type: 'division',
    difficulty: 'intermediate'
  },
  {
    id: 60,
    question: "What is 42 ÷ 6?",
    options: ["6", "7", "8"],
    correctAnswer: "7",
    type: 'division',
    difficulty: 'advanced'
  }
];
