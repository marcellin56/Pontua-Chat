import React, { useState, useEffect } from 'react';
import { MessageSquareCode, Sparkles, Moon, Sun } from 'lucide-react';
import InputSection from './components/InputSection';
import OverallScore from './components/OverallScore';
import CriteriaGrid from './components/CriteriaGrid';
import AnalysisDetails from './components/AnalysisDetails';
import Rewrites from './components/Rewrites';
import FooterSummary from './components/FooterSummary';
import { AnalysisResult } from './types';
import { analyzeChat } from './services/gemini';

const App: React.FC = () => {
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  // Theme State
  const [isDarkMode, setIsDarkMode] = useState(() => {
    if (typeof window !== 'undefined') {
      return window.localStorage.getItem('theme') === 'dark' || 
             (!('theme' in window.localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches);
    }
    return false;
  });

  // Apply Theme Side Effect
  useEffect(() => {
    const html = document.documentElement;
    if (isDarkMode) {
      html.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      html.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  const handleAnalyze = async (text: string) => {
    setLoading(true);
    setError(null);
    setResult(null);
    
    try {
      const analysis = await analyzeChat(text);
      setResult(analysis);
    } catch (err) {
      console.error(err);
      setError("Ocorreu um erro ao processar o atendimento. Verifique sua chave API ou tente novamente.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-transparent pb-24 text-slate-800 dark:text-slate-100 transition-colors duration-300">
      {/* Header */}
      <header className="fixed top-0 inset-x-0 z-50 glass-panel border-b border-slate-200/60 shadow-sm transition-all duration-300">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="relative group cursor-pointer" onClick={() => window.location.reload()}>
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl blur opacity-25 group-hover:opacity-50 transition duration-200"></div>
              <div className="relative w-12 h-12 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-xl flex items-center justify-center text-white shadow-lg transform group-hover:scale-105 transition-transform">
                <MessageSquareCode size={26} />
              </div>
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-700 dark:from-white dark:to-slate-300 tracking-tight">
                PontuaChat
              </h1>
              <div className="flex items-center gap-1.5">
                <Sparkles size={12} className="text-blue-500" />
                <p className="text-xs text-slate-500 dark:text-slate-400 font-medium uppercase tracking-wider">Auditoria IA</p>
              </div>
            </div>
          </div>

          <button 
            onClick={toggleTheme}
            className="p-2.5 rounded-xl bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
            aria-label="Alternar tema"
          >
            {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-6 py-10 mt-24">
        
        {/* Intro / Input */}
        <div className="max-w-4xl mx-auto">
          <InputSection onAnalyze={handleAnalyze} isLoading={loading} />

          {/* Error State */}
          {error && (
            <div className="animate-fade-in-up bg-red-50/90 dark:bg-red-900/20 border border-red-200 dark:border-red-800/50 text-red-700 dark:text-red-300 px-6 py-4 rounded-2xl mb-10 flex items-center gap-3 shadow-sm backdrop-blur-sm">
              <div className="bg-red-100 dark:bg-red-900/50 p-2 rounded-full">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-red-600 dark:text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <span className="font-medium">{error}</span>
            </div>
          )}
        </div>

        {/* Results */}
        {result && (
          <div className="animate-fade-in-up space-y-8">
            <div className="flex flex-col gap-8">
              <OverallScore result={result} />
              <CriteriaGrid criteria={result.criteria} />
              <AnalysisDetails result={result} />
              <Rewrites rewrites={result.rewrites} />
              <FooterSummary data={result.finalConsiderations} />
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default App;