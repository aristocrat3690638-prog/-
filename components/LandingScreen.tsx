import React, { useState } from 'react';
import { APP_TITLE, APP_SUBTITLE, MARKETING_ASSETS } from '../constants';
import { Button } from './Button';
import { MarketingModal } from './MarketingModal';

interface LandingScreenProps {
  onStart: () => void;
}

export const LandingScreen: React.FC<LandingScreenProps> = ({ onStart }) => {
  const [showMarketing, setShowMarketing] = useState(false);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-6 text-center bg-[#0B0C15] relative overflow-hidden">
      
      {/* Background Ambience */}
      <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/night_forest/1080/1920')] bg-cover bg-center opacity-20 z-0"></div>
      <div className="absolute inset-0 bg-gradient-to-t from-[#0B0C15] via-transparent to-[#0B0C15] z-0"></div>
      
      {/* Magic Circle / Portal Effect */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-3xl animate-pulse z-0"></div>

      <div className="relative z-10 max-w-md w-full flex flex-col items-center animate-fade-in">
        
        <div className="mb-6 p-6 rounded-full border-2 border-[#2DE2E6] bg-slate-900/50 shadow-[0_0_20px_#2DE2E6] backdrop-blur-sm relative group">
           <div className="absolute inset-0 rounded-full border border-white opacity-20 animate-ping"></div>
           <span className="text-4xl filter drop-shadow-[0_0_10px_rgba(45,226,230,0.8)]">🔮</span>
        </div>

        <h1 className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-br from-white via-[#2DE2E6] to-purple-400 mb-4 drop-shadow-sm tracking-tight">
          {APP_TITLE}
        </h1>
        <p className="text-lg text-slate-300 font-medium mb-12 leading-relaxed">
          {APP_SUBTITLE}
        </p>

        <div className="space-y-6 w-full px-4">
          <Button 
            onClick={onStart} 
            fullWidth 
            className="text-xl py-5 bg-[#39FF14] hover:bg-[#32cc12] text-black font-black shadow-[0_0_20px_rgba(57,255,20,0.4)] border-none uppercase tracking-widest"
          >
            ⚔️ 立即開啟傳送門
          </Button>
          
          <button 
            onClick={() => setShowMarketing(true)}
            className="text-xs text-slate-500 hover:text-[#2DE2E6] transition-colors tracking-wider uppercase"
          >
          
          </button>
        </div>

        <div className="mt-16 text-[10px] text-slate-600 max-w-xs font-mono">
          已有 12,405 位冒險者完成了他們的壓力屬性鑑定
        </div>
      </div>

      {showMarketing && (
        <MarketingModal 
          onClose={() => setShowMarketing(false)} 
          assets={MARKETING_ASSETS} 
        />
      )}
    </div>
  );
};