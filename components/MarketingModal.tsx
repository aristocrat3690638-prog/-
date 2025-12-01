import React from 'react';
import { MarketingAssets } from '../types';

interface MarketingModalProps {
  assets: MarketingAssets;
  onClose: () => void;
}

export const MarketingModal: React.FC<MarketingModalProps> = ({ assets, onClose }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/90 backdrop-blur-sm">
      <div className="bg-white text-slate-800 rounded-2xl max-w-lg w-full max-h-[80vh] overflow-y-auto shadow-2xl flex flex-col">
        <div className="p-6 border-b border-slate-200 flex justify-between items-center sticky top-0 bg-white rounded-t-2xl z-10">
          <h2 className="text-xl font-bold text-slate-900">行銷文案素材</h2>
          <button 
            onClick={onClose} 
            className="text-slate-400 hover:text-slate-600 p-2"
          >
            ✕
          </button>
        </div>
        
        <div className="p-6 space-y-6">
          <div className="space-y-2">
            <h3 className="text-sm font-bold uppercase tracking-wider text-indigo-600">Facebook 廣告文案 (Primary Text)</h3>
            <div className="bg-slate-100 p-4 rounded-lg font-mono text-sm whitespace-pre-line border border-slate-200">
              {assets.adCopy}
            </div>
            <p className="text-xs text-slate-500">適用於：Facebook/Instagram 廣告貼文。</p>
          </div>

          <div className="space-y-2">
            <h3 className="text-sm font-bold uppercase tracking-wider text-indigo-600">零風險促銷標語 (Risk-Free Promo)</h3>
            <div className="bg-slate-100 p-4 rounded-lg font-mono text-sm whitespace-pre-line border border-slate-200">
              {assets.promoTagline}
            </div>
            <p className="text-xs text-slate-500">適用於：結果頁面底部或結帳頁面。</p>
          </div>
        </div>

        <div className="p-4 border-t border-slate-200 bg-slate-50 rounded-b-2xl">
           <button onClick={onClose} className="w-full py-3 bg-slate-800 text-white rounded-lg font-bold hover:bg-slate-700">關閉視窗</button>
        </div>
      </div>
    </div>
  );
};