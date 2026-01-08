import React from 'react';
import { CriterionScore } from '../types';
import { BarChart2, MessageSquare, Clock, Heart, CheckSquare } from 'lucide-react';

interface CriteriaGridProps {
  criteria: CriterionScore[];
}

const CriteriaGrid: React.FC<CriteriaGridProps> = ({ criteria }) => {
  const getIcon = (name: string) => {
    if (name.includes('Clareza')) return <MessageSquare size={20} />;
    if (name.includes('Controle')) return <BarChart2 size={20} />;
    if (name.includes('Eficiência')) return <Clock size={20} />;
    if (name.includes('Empatia')) return <Heart size={20} />;
    return <CheckSquare size={20} />;
  };

  const getScoreColor = (score: number) => {
    if (score >= 9) return 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/30 ring-blue-500/20 dark:ring-blue-400/30';
    if (score >= 7) return 'text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/30 ring-emerald-500/20 dark:ring-emerald-400/30';
    if (score >= 5) return 'text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-900/30 ring-amber-500/20 dark:ring-amber-400/30';
    return 'text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-900/30 ring-red-500/20 dark:ring-red-400/30';
  };

  const getBarColor = (score: number) => {
    if (score >= 9) return 'bg-blue-500 dark:bg-blue-400';
    if (score >= 7) return 'bg-emerald-500 dark:bg-emerald-400';
    if (score >= 5) return 'bg-amber-500 dark:bg-amber-400';
    return 'bg-red-500 dark:bg-red-400';
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
      {criteria.map((item, index) => (
        <div 
          key={index} 
          className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-[0_2px_8px_rgba(0,0,0,0.04)] dark:shadow-none hover:shadow-[0_8px_24px_rgba(0,0,0,0.08)] dark:hover:shadow-[0_8px_24px_rgba(0,0,0,0.2)] dark:hover:border-slate-700 transition-all duration-300 hover:-translate-y-1 group"
        >
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-400 rounded-xl group-hover:bg-slate-100 dark:group-hover:bg-slate-700 group-hover:text-slate-800 dark:group-hover:text-slate-200 transition-colors">
                {getIcon(item.name)}
              </div>
              <h3 className="font-bold text-slate-700 dark:text-slate-200 text-sm leading-tight transition-colors">{item.name}</h3>
            </div>
            <div className={`px-2.5 py-1 rounded-lg text-xs font-black ring-1 inset-ring ${getScoreColor(item.score)} transition-colors`}>
              {item.score.toFixed(1)}
            </div>
          </div>
          
          {/* Progress Bar Visual */}
          <div className="w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full mb-4 overflow-hidden transition-colors">
            <div 
              className={`h-full rounded-full ${getBarColor(item.score)} transition-all duration-1000 ease-out`} 
              style={{ width: `${item.score * 10}%` }}
            ></div>
          </div>

          <p className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed font-medium transition-colors">
            {item.justification}
          </p>
        </div>
      ))}
    </div>
  );
};

export default CriteriaGrid;