# 🎓 MathKidsInteractive

An immersive 3D educational math application designed to make learning mathematics fun and engaging for children. Built with React Three Fiber, this interactive classroom environment features voice narration, adaptive learning, and rich visual representations.

![MathKidsInteractive](https://img.shields.io/badge/React-Three.js-blue?style=for-the-badge)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)

## ✨ Features

### 🏫 **3D Interactive Classroom**
- Immersive classroom environment with camera integration
- 6 student avatars positioned around the classroom
- Interactive teacher character positioned strategically
- Live camera walls replacing traditional blue backgrounds
- Enhanced blackboard (8×4.5) with optimized visual display

### 📚 **Learning Mode**
- **60 comprehensive lessons** across 4 math operations:
  - ➕ Addition (15 lessons)
  - ➖ Subtraction (15 lessons)  
  - ✖️ Multiplication (15 lessons)
  - ➗ Division (15 lessons)
- Rich voice narration with detailed explanations
- Visual learning with animal/fruit emojis and representations
- Progressive difficulty levels (beginner → intermediate → advanced)

### 🎯 **Adventure Mode**
- **60 interactive quiz questions** (15 per operation type)
- Section-specific question filtering
- Adaptive difficulty progression
- Detailed voice feedback for correct and incorrect answers
- Visual question representations with contextual explanations
- Star-based scoring system with achievement badges

### 🔊 **Enhanced Voice System**
- Text-to-speech narration for all educational content
- Detailed question explanations with real-world examples
- Comprehensive answer feedback with mathematical reasoning
- Child-friendly voice selection and timing optimization

### 📱 **User Experience**
- Responsive design optimized for various screen sizes
- Intuitive navigation between learning and adventure modes
- Camera controls for 3D scene exploration
- Progress tracking and scoring system
- Smooth animations and transitions

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn package manager
- Modern web browser with WebGL support

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/KRAZATEC/MathKidsInteractive.git
cd MathKidsInteractive
```

2. **Install dependencies**
```bash
npm install
```

3. **Set environment variables**
```bash
# Windows PowerShell
$env:DATABASE_URL="postgresql://placeholder:placeholder@localhost:5432/mathkids"

# Linux/macOS
export DATABASE_URL="postgresql://placeholder:placeholder@localhost:5432/mathkids"
```

4. **Start the development server**
```bash
npm run dev
```

5. **Open your browser**
Navigate to `http://localhost:5000` to access the application.

## 🎮 How to Use

### Learning Mode
1. Select from 4 math operation sections (Addition, Subtraction, Multiplication, Division)
2. Navigate through 15 lessons per section using arrow controls
3. Listen to detailed voice narrations explaining each concept
4. Watch visual representations on the interactive blackboard
5. Progress through beginner to advanced difficulty levels

### Adventure Mode  
1. Choose your preferred math operation section
2. Answer interactive quiz questions with multiple choice options
3. Receive immediate voice feedback with explanations
4. Earn stars based on performance (Gold, Silver, Bronze)
5. Track progress through adaptive difficulty progression

## 🛠️ Technology Stack

### Frontend
- **React 18** - Modern React with hooks and suspense
- **TypeScript** - Type-safe development
- **React Three Fiber** - 3D graphics and animations
- **THREE.js** - WebGL 3D library
- **Zustand** - State management
- **Tailwind CSS** - Utility-first styling
- **Framer Motion** - Smooth animations

### Backend
- **Express.js** - Web server framework
- **TypeScript** - Server-side type safety
- **Vite** - Fast build tool and dev server

### Development Tools
- **ESLint** - Code linting
- **Prettier** - Code formatting
- **PostCSS** - CSS processing
- **TSX** - TypeScript execution

## 📁 Project Structure

```
MathKidsInteractive/
├── client/                    # Frontend React application
│   ├── src/
│   │   ├── components/        # React components
│   │   │   ├── ui/           # Reusable UI components
│   │   │   ├── Classroom3D.tsx
│   │   │   ├── LearningMode.tsx
│   │   │   ├── AdventureMode.tsx
│   │   │   └── VoiceManager.tsx
│   │   ├── lib/
│   │   │   ├── stores/       # Zustand state management
│   │   │   ├── mathData.ts   # Educational content data
│   │   │   └── utils.ts      # Utility functions
│   │   └── pages/            # Application pages
│   └── public/               # Static assets
├── server/                   # Backend Express application
│   ├── index.ts             # Server entry point
│   ├── routes.ts            # API routes
│   └── storage.ts           # Data storage logic
├── shared/                  # Shared TypeScript types
└── docs/                    # Documentation
```

## 🎯 Educational Content

### Math Operations Coverage
- **Addition**: Basic counting, finger math, visual groups, double digits
- **Subtraction**: Taking away, counting backwards, visual removal
- **Multiplication**: Equal groups, arrays, repeated addition
- **Division**: Fair sharing, equal distribution, grouping

### Learning Progression
- **Beginner**: Numbers 1-10, basic concepts with visual aids
- **Intermediate**: Numbers 10-20, pattern recognition
- **Advanced**: Larger numbers, complex problem solving

### Voice Narration Features
- Contextual explanations for each math operation
- Real-world examples (apples, toys, cookies, animals)
- Encouraging feedback and error correction
- Mathematical reasoning and process explanation

## 🤝 Contributing

We welcome contributions to make MathKidsInteractive even better! Please feel free to:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Built with love for educational technology
- Inspired by interactive learning methodologies
- Designed to make mathematics accessible and enjoyable for all children

## 📞 Support

If you encounter any issues or have questions:
- Open an issue on GitHub
- Check the documentation in the `/docs` folder
- Ensure your browser supports WebGL for 3D features

---

**Made with ❤️ for young mathematicians everywhere!**