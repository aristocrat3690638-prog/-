import React, { useState } from 'react';
import { QUESTIONS } from '../constants';

interface QuizScreenProps {
  onComplete: (score: number) => void;
}

export const QuizScreen: React.FC<QuizScreenProps> = ({ onComplete }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [totalScore, setTotalScore] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const currentQuestion = QUESTIONS[currentQuestionIndex];
  
  // Calculate Progress for HP Bar
  const progressPercentage = ((currentQuestionIndex + 1) / QUESTIONS.length) * 100;

  const handleOptionClick = (score: number) => {
    if (isTransitioning) return;
    
    setIsTransitioning(true);
    const newScore = totalScore + score;
    setTotalScore(newScore);

    setTimeout(() => {
      if (currentQuestionIndex < QUESTIONS.length - 1) {
        setCurrentQuestionIndex(prev => prev + 1);
        setIsTransitioning(false);
      } else {
        onComplete(newScore);
      }
    }, 400); 
  };

  return (
    <div className="min-h-screen bg-[#0B0C15] flex flex-col items-center pt-6 pb-6 px-4 relative overflow-hidden font-sans">
      
      {/* Background Magical Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute top-10 left-10 w-64 h-64 bg-purple-900/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-indigo-900/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      {/* Top Status Bar (RPG Style) */}
      <div className="relative z-10 w-full max-w-md mb-8">
        <div className="flex justify-between items-end mb-2 text-[#2DE2E6] font-mono text-xs tracking-widest">
            <span>QUEST PROGRESS</span>
            <span>LV. {currentQuestionIndex + 1}/{QUESTIONS.length}</span>
        </div>
        {/* HP Bar Container */}
        <div className="h-4 w-full bg-slate-900 rounded-sm border border-slate-700 relative overflow-hidden shadow-[0_0_10px_rgba(45,226,230,0.2)]">
            {/* HP Bar Fill */}
            <div 
                className="h-full bg-[#39FF14] shadow-[0_0_15px_#39FF14] transition-all duration-500 ease-out"
                style={{ width: `${progressPercentage}%` }}
            />
            {/* Scanline effect */}
            <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.2),transparent)] w-full h-full animate-[shimmer_2s_infinite]"></div>
        </div>
      </div>

      {/* Question Card */}
      <div className={`relative z-10 w-full max-w-md flex-1 flex flex-col justify-center transition-all duration-500 ${isTransitioning ? 'opacity-0 translate-x-10' : 'opacity-100 translate-x-0'}`}>
        
        {/* Question Text Box */}
        <div className="bg-slate-900/80 backdrop-blur-md border-2 border-[#2DE2E6]/50 rounded-xl p-6 shadow-[0_0_20px_rgba(45,226,230,0.15)] mb-8 relative">
          <div className="absolute -top-3 -left-3 w-6 h-6 border-t-2 border-l-2 border-[#2DE2E6]"></div>
          <div className="absolute -bottom-3 -right-3 w-6 h-6 border-b-2 border-r-2 border-[#2DE2E6]"></div>
          
          <h2 className="text-xl md:text-2xl font-bold text-white leading-relaxed tracking-wide drop-shadow-md">
            {currentQuestion.scenario}
          </h2>
        </div>

        {/* Options */}
        <div className="space-y-4">
          {currentQuestion.options.map((option, idx) => (
            <button
              key={idx}
              onClick={() => handleOptionClick(option.score)}
              className="group w-full relative overflow-hidden rounded-lg bg-slate-800/80 border border-slate-600 hover:border-[#39FF14] hover:scale-[1.02] transition-all duration-300 active:scale-98"
            >
              <div className="absolute inset-0 bg-[#39FF14]/0 group-hover:bg-[#39FF14]/10 transition-colors duration-300"></div>
              
              <div className="relative p-5 flex items-center">
                {/* Option Letter Hexagon */}
                <div className="flex-shrink-0 w-8 h-8 flex items-center justify-center mr-4">
                    <div className="absolute w-8 h-8 bg-slate-700 group-hover:bg-[#39FF14] transform rotate-45 transition-colors duration-300 border border-slate-500 group-hover:border-[#39FF14]"></div>
                    <span className="relative z-10 text-xs font-bold text-slate-300 group-hover:text-black">
                        {String.fromCharCode(65 + idx)}
                    </span>
                </div>
                
                <span className="text-slate-200 font-medium text-left group-hover:text-white group-hover:drop-shadow-[0_0_5px_rgba(57,255,20,0.8)] transition-all">
                    {option.text}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};