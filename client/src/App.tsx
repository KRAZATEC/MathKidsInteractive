import { Canvas } from "@react-three/fiber";
import { Suspense, useState } from "react";
import { KeyboardControls } from "@react-three/drei";
import "@fontsource/inter";
import Homepage from "./components/Homepage";
import LearningMode from "./components/LearningMode";
import AdventureMode from "./components/AdventureMode";
import NavigationBar from "./components/NavigationBar";
import AudioManager from "./components/AudioManager";
import VoiceManager from "./components/VoiceManager";

// Define control keys for classroom navigation
const controls = [
  { name: "forward", keys: ["KeyW", "ArrowUp"] },
  { name: "backward", keys: ["KeyS", "ArrowDown"] },
  { name: "leftward", keys: ["KeyA", "ArrowLeft"] },
  { name: "rightward", keys: ["KeyD", "ArrowRight"] },
  { name: "interact", keys: ["KeyE", "Space"] },
];

export type AppMode = 'home' | 'learning' | 'adventure';

function App() {
  const [currentMode, setCurrentMode] = useState<AppMode>('home');

  const renderContent = () => {
    switch (currentMode) {
      case 'learning':
        return <LearningMode />;
      case 'adventure':
        return <AdventureMode />;
      default:
        return <Homepage onModeSelect={setCurrentMode} />;
    }
  };

  return (
    <div className="w-full h-full relative overflow-hidden bg-gradient-to-br from-sky-200 via-blue-100 to-yellow-100">
      <KeyboardControls map={controls}>
        {/* Audio and Voice Managers */}
        <AudioManager />
        <VoiceManager />
        
        {/* Navigation Bar */}
        <NavigationBar currentMode={currentMode} onModeChange={setCurrentMode} />
        
        {/* Main Content */}
        <Suspense fallback={
          <div className="flex items-center justify-center h-full bg-gradient-to-br from-sky-200 to-yellow-200">
            <div className="text-center">
              <div className="text-6xl mb-4">🎨</div>
              <div className="text-2xl font-bold text-blue-600 animate-pulse">
                Loading Math Fun...
              </div>
            </div>
          </div>
        }>
          {renderContent()}
        </Suspense>
      </KeyboardControls>
    </div>
  );
}

export default App;
