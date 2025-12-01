import React, { useEffect, useState } from 'react';
import { ANIMAL_RESULTS, MARKETING_ASSETS, PRODUCT_URL } from '../constants';
import { AnimalResult } from '../types';
import { Button } from './Button';
import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer } from 'recharts';

// --- 介面定義 (保持不變) ---
interface ResultScreenProps {
  score: number;
  onRestart: () => void;
}

// --- 繪製雷達圖數據的函數 (保持不變) ---
const getChartData = (score: number) => {
    const intensity = Math.round((score / 60) * 100);
    const inverse = 120 - intensity;
    return [
      { subject: '壓力值', A: intensity, fullMark: 100 },
      { subject: '焦慮值', A: score > 45 ? 90 : intensity, fullMark: 100 },
      { subject: '睡眠', A: Math.max(20, inverse - 20), fullMark: 100 },
      { subject: '體力', A: Math.max(10, inverse), fullMark: 100 },
      { subject: '防禦', A: score < 30 ? 40 : 90, fullMark: 100 },
    ];
};

// --- 完整的 ResultScreen 元件 ---
export const ResultScreen: React.FC<ResultScreenProps> = ({ score, onRestart }) => {
    
    // 1. 【修正】移除重複的 'const result' 定義，並確保只在元件內部定義一次
    const result: AnimalResult = ANIMAL_RESULTS.find(
        (r) => score >= r.range[0] && score <= r.range[1]
    ) || ANIMAL_RESULTS[ANIMAL_RESULTS.length - 1];

    const chartData = getChartData(score);

    // 2. 【新增】狀態管理：用於複製連結按鈕
    const [copyStatus, setCopyStatus] = useState('複製連結'); 
    
    // 3. 【修正】使用真實公開連結 (請在 constants.ts 中定義 QUIZ_BASE_URL)
    // 由於 AI Studio 連結不公開，這裡暫時使用一個 placeholder
    const QUIZ_BASE_URL = 'https://您的測驗實際公開網址.com'; 

    // --- 分享函數定義 ---
    
    const animalName = result.name; 
    const shareText = `【快看我是哪種動物！】我的異世界壓力類型是：${animalName}！點此測測看你的壓力動物是誰！`; 
    const linkToCopy = `${QUIZ_BASE_URL}?result=${animalName}`; // 複製連結帶上結果參數

    const handleShareLine = () => {
        const lineShareUrl = `https://social-plugins.line.me/lineit/share?url=${encodeURIComponent(linkToCopy)}&text=${encodeURIComponent(shareText)}`;
        // 使用相對路徑，避免導航錯誤
        window.open(lineShareUrl, '_blank', 'width=600,height=600'); 
    };

    const handleCopyLink = () => {
        navigator.clipboard.writeText(linkToCopy).then(() => {
            setCopyStatus('✅ 連結已複製！');
            setTimeout(() => setCopyStatus('複製連結'), 3000);
        }).catch(err => {
            setCopyStatus('複製失敗！');
            alert("複製失敗，請手動複製連結。");
        });
    };
    
    // --- 頁面邏輯 ---
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    // 舊的 handleCTAClick 函數已移除，因為 CTA 已經直接用 <a> 標籤處理了。
    
    return (
        <div className="min-h-screen bg-[#0B0C15] text-white font-sans overflow-x-hidden pb-12">
            
            {/* Top Banner / Card Header */}
            <div className="relative pt-8 pb-4 px-6 text-center bg-gradient-to-b from-indigo-900/40 to-transparent">
                <div className="inline-block px-4 py-1 border border-[#2DE2E6] bg-[#2DE2E6]/10 rounded text-[#2DE2E6] text-xs tracking-[0.2em] font-bold mb-4 uppercase shadow-[0_0_10px_#2DE2E6]">
                    鑑定結果 Result
                </div>
                <h1 className="text-3xl font-black text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.5)]">
                    {result.name}
                </h1>
                <p className="text-indigo-300 mt-2 font-mono text-sm">
                    綜合壓力積分：<span className="text-[#39FF14] text-lg font-bold">{score}</span>
                </p>
            </div>
            
            <div className="max-w-xl mx-auto px-4">
                
                {/* Character Card (圖像、診斷、雷達圖... 保持不變) */}
                <div className="bg-slate-900/60 backdrop-blur-md border border-indigo-500/30 rounded-2xl p-1 shadow-2xl relative mb-8 overflow-hidden">
                    {/* Glowing borders */}
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#2DE2E6] to-transparent opacity-50"></div>
                    <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#2DE2E6] to-transparent opacity-50"></div>

                    <div className="p-4 flex flex-col items-center">
                        {/* Image Container */}
                        <div className="w-48 h-48 mb-6 relative">
                            <div className="absolute inset-0 bg-gradient-to-tr from-[#2DE2E6] to-[#39FF14] rounded-full blur opacity-20 animate-pulse"></div>
                            <img 
                                src={result.imageUrl} 
                                alt={result.name}
                                className="w-full h-full object-cover rounded-full border-4 border-slate-800 shadow-xl relative z-10"
                            />
                            <div className="absolute bottom-0 right-0 bg-[#39FF14] text-black text-xs font-bold px-2 py-1 rounded border border-white z-20">
                                S 級生物
                            </div>
                        </div>

                        {/* Diagnosis Text */}
                        <div className="text-center mb-6">
                            <p className="text-lg text-white font-bold leading-relaxed">
                                {result.diagnosis}
                            </p>
                        </div>

                        {/* Radar Chart */}
                        <div className="w-full h-56 relative z-10">
                            <ResponsiveContainer width="100%" height="100%">
                                <RadarChart cx="50%" cy="50%" outerRadius="70%" data={chartData}>
                                    <PolarGrid stroke="#4a5568" />
                                    <PolarAngleAxis dataKey="subject" tick={{ fill: '#a5b4fc', fontSize: 10, fontWeight: 'bold' }} />
                                    <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                                    <Radar
                                        name={result.name}
                                        dataKey="A"
                                        stroke="#2DE2E6"
                                        strokeWidth={2}
                                        fill="#2DE2E6"
                                        fillOpacity={0.3}
                                    />
                                </RadarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                </div>

                {/* Info Grid (Warning & Solution - 保持不變) */}
                <div className="grid gap-4 mb-8">
                    {/* Warning */}
                    <div className="bg-red-900/10 border border-red-500/40 rounded-xl p-5 relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-4 opacity-10">
                            <svg width="60" height="60" viewBox="0 0 24 24" fill="red"><path d="M12 2L1 21h22L12 2zm1 15h-2v-2h2v2zm0-4h-2v-4h2v4z"/></svg>
                        </div>
                        <h3 className="text-red-400 font-bold mb-2 flex items-center">
                            <span className="text-xl mr-2">⚠️</span> 異世界警訊
                        </h3>
                        <p className="text-slate-300 text-sm leading-relaxed">
                            {result.warning}
                        </p>
                    </div>

                    {/* Solution */}
                    <div className="bg-indigo-900/10 border border-[#39FF14]/40 rounded-xl p-5 relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-4 opacity-10">
                            <svg width="60" height="60" viewBox="0 0 24 24" fill="#39FF14"><path d="M12 2l-5.5 9h11z"/><path d="M12 22l5.5-9h-11z"/></svg>
                        </div>
                        <h3 className="text-[#39FF14] font-bold mb-2 flex items-center">
                            <span className="text-xl mr-2">🧪</span> 專屬解方
                        </h3>
                        <p className="text-slate-300 text-sm leading-relaxed">
                            {result.solution}
                        </p>
                    </div>
                </div>

                {/* 【修正】Social Share 區塊 - 整合 LINE 和 複製連結功能 */}
                <div className="bg-slate-800 rounded-xl p-4 flex items-center justify-between border border-slate-700 mb-8">
                    
                    {/* Best Teammate Info */}
                    <div>
                        <div className="text-[10px] text-slate-500 uppercase tracking-widest mb-1">BEST TEAMMATE</div>
                        <div className="text-indigo-300 font-bold text-sm">❤️ 最佳組隊: {result.bestFriend}</div>
                    </div>
                    
                    {/* Share Buttons */}
                    <div className="flex space-x-2">
                        {/* 1. LINE 分享按鈕 */}
                        <button 
                            onClick={handleShareLine} 
                            className="bg-slate-700 hover:bg-slate-600 text-white p-2 rounded-lg text-xs font-bold transition-colors flex items-center"
                            title="分享到 LINE"
                        >
                            <img 
                                src="https://i.postimg.cc/PfDLx73k/wei-ming-ming-she-ji-(25).png" 
                                alt="LINE share" 
                                className="w-4 h-4"
                            />
                        </button>
                        
                        {/* 2. 複製連結按鈕 (解決 IG 分享問題) */}
                        <button 
                            onClick={handleCopyLink} 
                            className="bg-slate-700 hover:bg-slate-600 text-white px-3 py-2 rounded-lg text-xs font-bold transition-colors"
                        >
                            {copyStatus === '複製連結' ? '複製連結' : copyStatus}
                        </button>
                    </div>
                </div>

                {/* Sticky CTA Area (底部導購按鈕) */}
                <div className="sticky bottom-6 z-50 animate-fade-in">
                    <div className="absolute inset-0 bg-[#39FF14] blur-lg opacity-20 rounded-2xl transform translate-y-2"></div>
                    <div className="relative bg-slate-900 border border-[#39FF14] rounded-2xl p-4 shadow-2xl">
                        <div className="text-center mb-3">
                            <p className="text-[#39FF14] font-bold text-sm mb-1">{result.cta}</p>
                            <p className="text-[10px] text-slate-400">{MARKETING_ASSETS.promoTagline}</p>
                        </div>
                        
                        {/* CTA 連結：直接使用 A 標籤包裹 Button，確保跳轉可靠性 */}
                        <a 
                            href={PRODUCT_URL} 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            style={{ textDecoration: 'none', display: 'block' }} 
                        >
                            <Button
                                fullWidth
                                className="Bg-[#39FF14] hover:bg-[#32cc12] text-black font-black text-lg py-4 shadow-[0_0_15px_rgba(57,255,20,0.4)] border-none uppercase tracking-wider"
                            >
                                🛒 立即領取神裝
                            </Button>
                        </a>
                    </div>
                </div>

                {/* Restart Button */}
                <div className="text-center pb-8">
                    <button 
                        onClick={onRestart}
                        className="text-slate-500 hover:text-[#2DE2E6] text-sm underline decoration-dotted transition-colors"
                    >
                        回到異世界入口 (重新測驗)
                    </button>
                </div>

            </div>
        </div>
    );
};