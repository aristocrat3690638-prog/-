import React, { useState } from 'react';
import { LandingScreen } from './components/LandingScreen';
import { QuizScreen } from './components/QuizScreen';
import { ResultScreen } from './components/ResultScreen';
import { ScreenState } from './types';

function App() {
  const [screen, setScreen] = useState<ScreenState>('landing');
  const [score, setScore] = useState(0);

  const startQuiz = () => {
    setScreen('quiz');
  };

  const finishQuiz = (finalScore: number) => {
    setScore(finalScore);
    // Simulate analyzing time for dramatic effect
    setScreen('analyzing');
    setTimeout(() => {
      setScreen('result');
    }, 1500);
  };

  const restart = () => {
    setScore(0);
    setScreen('landing');
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white font-sans antialiased selection:bg-purple-500 selection:text-white">
      {screen === 'landing' && <LandingScreen onStart={startQuiz} />}
      
      {screen === 'quiz' && <QuizScreen onComplete={finishQuiz} />}
      
      {screen === 'analyzing' && (
        <div className="min-h-screen flex flex-col items-center justify-center bg-slate-900">
          <div className="w-16 h-16 border-4 border-purple-500 border-t-transparent rounded-full animate-spin mb-4"></div>
          <p className="text-purple-300 font-bold tracking-widest animate-pulse">正在鑑定靈魂波動...</p>
        </div>
      )}

      {screen === 'result' && <ResultScreen score={score} onRestart={restart} />}
    </div>
  );
}

export default App;