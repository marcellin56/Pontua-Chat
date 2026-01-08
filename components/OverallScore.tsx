import React from 'react';
import { AnalysisResult, Classification } from '../types';
import { Gauge, CheckCircle2, AlertTriangle, XCircle, Trophy } from 'lucide-react';

interface OverallScoreProps {
  result: AnalysisResult;
}

const OverallScore: React.FC<OverallScoreProps> = ({ result }) => {
  const getTheme = (classification: string) => {
    switch (classification) {
      case Classification.EXCELLENT: return { 
        bg: 'from-blue-500 to-indigo-600', 
        darkBg: 'dark:from-blue-600 dark:to-indigo-800',
        icon: <Trophy size={48} className="text-white drop-shadow-md" />
      };
      case Classification.GOOD: return { 
        bg: 'from-emerald-500 to-green-600', 
        darkBg: 'dark:from-emerald-600 dark:to-green-800',
        icon: <CheckCircle2 size={48} className="text-white drop-shadow-md" />
      };
      case Classification.REGULAR: return { 
        bg: 'from-amber-400 to-orange-500', 
        darkBg: 'dark:from-amber-500 dark:to-orange-700',
        icon: <AlertTriangle size={48} className="text-white drop-shadow-md" />
      };
      case Classification.CRITICAL: return { 
        bg: 'from-red-500 to-rose-600', 
        darkBg: 'dark:from-red-600 dark:to-rose-800',
        icon: <XCircle size={48} className="text-white drop-shadow-md" />
      };
      default: return { 
        bg: 'from-slate-500 to-slate-600', 
        darkBg: 'dark:from-slate-600 dark:to-slate-800',
        icon: <Gauge size={48} className="text-white" />
      };
    }
  };

  const theme = getTheme(result.classification);

  return (
    <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-[0_4px_20px_-2px_rgba(0,0,0,0.06)] dark:shadow-[0_4px_20px_-2px_rgba(0,0,0,0.4)] border border-slate-100 dark:border-slate-800 p-2 overflow-hidden relative transition-all duration-300">
      <div className={`absolute top-0 right-0 w-64 h-64 bg-gradient-to-br ${theme.bg} ${theme.darkBg} opacity-5 dark:opacity-10 blur-3xl rounded-full translate-x-1/3 -translate-y-1/3 pointer-events-none`}></div>
      
      <div className="p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-8 relative z-10">
        
        <div className="flex-1 space-y-2 text-center md:text-left">
          <h2 className="text-2xl font-bold text-slate-800 dark:text-white tracking-tight transition-colors">Resultado da Análise</h2>
          <p className="text-slate-500 dark:text-slate-400 max-w-md text-sm leading-relaxed transition-colors">
            Abaixo você encontra a pontuação consolidada baseada nos 5 pilares de performance e eficiência de atendimento.
          </p>
        </div>

        <div className="flex items-center gap-6">
           {/* Card Result */}
           <div className={`flex items-center gap-6 pl-8 pr-10 py-6 rounded-2xl bg-gradient-to-br ${theme.bg} ${theme.darkBg} shadow-xl shadow-slate-200/50 dark:shadow-slate-950/50 text-white relative overflow-hidden group transition-all duration-300`}>
              <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              
              <div className="flex flex-col items-center justify-center relative">
                 {theme.icon}
              </div>

              <div className="h-12 w-px bg-white/30"></div>

              <div className="flex flex-col">
                  <span className="text-5xl font-black tracking-tighter leading-none filter drop-shadow-sm">
                    {result.overallScore.toFixed(1)}
                  </span>
                  <span className="text-xs font-bold uppercase tracking-widest text-white/90 mt-1">
                    {result.classification}
                  </span>
              </div>
           </div>
        </div>

      </div>
    </div>
  );
};

export default OverallScore;