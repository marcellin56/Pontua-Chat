import React from 'react';
import { AnalysisResult } from '../types';
import { ThumbsUp, AlertTriangle, Zap, Lightbulb } from 'lucide-react';

interface AnalysisDetailsProps {
  result: AnalysisResult;
}

const AnalysisDetails: React.FC<AnalysisDetailsProps> = ({ result }) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-10">
      
      {/* Pontos Fortes */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm dark:shadow-none overflow-hidden flex flex-col h-full transition-all">
        <div className="bg-emerald-50/50 dark:bg-emerald-900/10 px-6 py-4 border-b border-emerald-100/50 dark:border-emerald-900/20 flex items-center gap-3 transition-colors">
          <div className="p-1.5 bg-emerald-100 dark:bg-emerald-900/40 rounded-lg text-emerald-600 dark:text-emerald-400">
            <ThumbsUp size={18} />
          </div>
          <h3 className="font-bold text-emerald-900 dark:text-emerald-300">Pontos Fortes</h3>
        </div>
        <div className="p-6 flex-1">
          <ul className="space-y-4">
            {result.strengths.map((point, i) => (
              <li key={i} className="flex items-start gap-3 text-slate-700 dark:text-slate-300 text-sm">
                <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-emerald-500 dark:bg-emerald-400 shrink-0 shadow-[0_0_8px_rgba(16,185,129,0.5)]"></div>
                <span className="leading-relaxed">{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Pontos de Melhoria */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm dark:shadow-none overflow-hidden flex flex-col h-full transition-all">
        <div className="bg-amber-50/50 dark:bg-amber-900/10 px-6 py-4 border-b border-amber-100/50 dark:border-amber-900/20 flex items-center gap-3 transition-colors">
           <div className="p-1.5 bg-amber-100 dark:bg-amber-900/40 rounded-lg text-amber-600 dark:text-amber-400">
            <AlertTriangle size={18} />
          </div>
          <h3 className="font-bold text-amber-900 dark:text-amber-300">Pontos de Melhoria</h3>
        </div>
        <div className="p-6 flex-1">
          <ul className="space-y-4">
            {result.improvements.map((point, i) => (
              <li key={i} className="flex items-start gap-3 text-slate-700 dark:text-slate-300 text-sm">
                 <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-amber-500 dark:bg-amber-400 shrink-0 shadow-[0_0_8px_rgba(245,158,11,0.5)]"></div>
                <span className="leading-relaxed">{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Oportunidades TMA */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm dark:shadow-none overflow-hidden flex flex-col h-full transition-all">
        <div className="bg-blue-50/50 dark:bg-blue-900/10 px-6 py-4 border-b border-blue-100/50 dark:border-blue-900/20 flex items-center gap-3 transition-colors">
          <div className="p-1.5 bg-blue-100 dark:bg-blue-900/40 rounded-lg text-blue-600 dark:text-blue-400">
            <Zap size={18} />
          </div>
          <h3 className="font-bold text-blue-900 dark:text-blue-300">Redução de TMA</h3>
        </div>
        <div className="p-6 flex-1">
          <ul className="space-y-4">
            {result.tmaOpportunities.map((point, i) => (
              <li key={i} className="flex items-start gap-3 text-slate-700 dark:text-slate-300 text-sm">
                 <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-blue-500 dark:bg-blue-400 shrink-0 shadow-[0_0_8px_rgba(59,130,246,0.5)]"></div>
                <span className="leading-relaxed">{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Sugestões Práticas */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm dark:shadow-none overflow-hidden flex flex-col h-full transition-all">
        <div className="bg-violet-50/50 dark:bg-violet-900/10 px-6 py-4 border-b border-violet-100/50 dark:border-violet-900/20 flex items-center gap-3 transition-colors">
          <div className="p-1.5 bg-violet-100 dark:bg-violet-900/40 rounded-lg text-violet-600 dark:text-violet-400">
            <Lightbulb size={18} />
          </div>
          <h3 className="font-bold text-violet-900 dark:text-violet-300">Sugestões Práticas</h3>
        </div>
        <div className="p-6 flex-1">
          <ul className="space-y-4">
            {result.practicalSuggestions.map((point, i) => (
              <li key={i} className="flex items-start gap-3 text-slate-700 dark:text-slate-300 text-sm">
                 <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-violet-500 dark:bg-violet-400 shrink-0 shadow-[0_0_8px_rgba(139,92,246,0.5)]"></div>
                <span className="leading-relaxed">{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default AnalysisDetails;