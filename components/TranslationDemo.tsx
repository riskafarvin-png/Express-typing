
import React, { useState, useCallback } from 'react';
import { translateText } from '../services/geminiService';
import { Language } from '../types';

const TranslationDemo: React.FC = () => {
  const [inputText, setInputText] = useState('');
  const [resultText, setResultText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [targetLang, setTargetLang] = useState<Language>(Language.TAMIL);

  const handleTranslate = async () => {
    if (!inputText.trim()) return;
    setIsLoading(true);
    const result = await translateText(inputText, targetLang);
    setResultText(result);
    setIsLoading(false);
  };

  const swapLanguages = () => {
    setTargetLang(prev => prev === Language.TAMIL ? Language.ENGLISH : Language.TAMIL);
    setInputText(resultText);
    setResultText('');
  };

  return (
    <section id="translate" className="py-24 bg-[#001f3f]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-900 rounded-[3rem] p-8 md:p-12 border border-white/5 shadow-2xl relative overflow-hidden">
          {/* Subtle glow */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/10 blur-[80px] -z-10"></div>
          
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold mb-2">Instant Demo</h2>
            <p className="text-slate-400">Test our translation precision (English ↔ Tamil)</p>
          </div>

          <div className="flex flex-col md:flex-row items-center gap-4 mb-8">
            <div className="flex-1 w-full">
              <label className="block text-xs uppercase tracking-widest text-blue-400 font-bold mb-2">
                Source ({targetLang === Language.TAMIL ? 'English' : 'Tamil'})
              </label>
              <textarea
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder={targetLang === Language.TAMIL ? "Type English here..." : "இங்கே தமிழைத் தட்டச்சு செய்க..."}
                className="w-full h-40 bg-slate-800 border-2 border-white/5 rounded-2xl p-4 focus:border-blue-500 focus:outline-none text-white resize-none transition-all"
              />
            </div>

            <button 
              onClick={swapLanguages}
              className="p-3 bg-blue-600 rounded-full hover:bg-blue-500 transition-colors shadow-lg shadow-blue-500/20"
              title="Swap Languages"
            >
              <svg className="w-6 h-6 rotate-90 md:rotate-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
              </svg>
            </button>

            <div className="flex-1 w-full">
              <label className="block text-xs uppercase tracking-widest text-blue-400 font-bold mb-2">
                Translation ({targetLang})
              </label>
              <div className="w-full h-40 bg-slate-800/50 border-2 border-dashed border-white/10 rounded-2xl p-4 text-slate-300 overflow-y-auto tamil-font">
                {isLoading ? (
                  <div className="flex items-center justify-center h-full">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
                  </div>
                ) : (
                  resultText || (targetLang === Language.TAMIL ? "மொழிபெயர்ப்பு இங்கே தோன்றும்..." : "Translation will appear here...")
                )}
              </div>
            </div>
          </div>

          <div className="flex justify-center">
            <button
              onClick={handleTranslate}
              disabled={isLoading || !inputText.trim()}
              className={`px-12 py-4 rounded-full font-bold text-lg shadow-xl transition-all flex items-center gap-2 ${
                isLoading || !inputText.trim() 
                ? 'bg-slate-700 text-slate-400 cursor-not-allowed' 
                : 'bg-white text-slate-900 hover:scale-105 active:scale-95'
              }`}
            >
              {isLoading ? 'Translating...' : 'Process Translation'}
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TranslationDemo;
