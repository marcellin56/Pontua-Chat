import React from 'react';
import { RewriteSuggestion } from '../types';
import { ArrowRight, Edit3, X, Check } from 'lucide-react';

interface RewritesProps {
  rewrites: RewriteSuggestion[];
}

const Rewrites: React.FC<RewritesProps> = ({ rewrites }) => {
  if (rewrites.length === 0) return null;

  return (
    <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-sm dark:shadow-none border border-slate-100 dark:border-slate-800 p-8 mb-10 transition-all">
      <div className="flex items-center gap-4 mb-8">
        <div className="p-3 bg-indigo-50 dark:bg-indigo-900/20 rounded-xl text-indigo-600 dark:text-indigo-400 transition-colors">
            <Edit3 size={24} />
        </div>
        <div>
           <h2 className="text-xl font-bold text-slate-800 dark:text-white transition-colors">Reescrita Inteligente</h2>
           <p className="text-slate-500 dark:text-slate-400 text-sm transition-colors">Otimizações sugeridas para comunicação mais eficiente.</p>
        </div>
      </div>
      
      <div className="space-y-8">
        {rewrites.map((item, index) => (
          <div key={index} className="relative flex flex-col md:flex-row gap-0 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700 transition-colors">
            
            {/* Original */}
            <div className="flex-1 bg-red-50/30 dark:bg-red-900/10 p-6 md:pr-12 border-b md:border-b-0 md:border-r border-slate-200 dark:border-slate-700 relative group transition-colors">
               <div className="absolute top-4 right-4 text-red-300 dark:text-red-500/50 group-hover:text-red-400 dark:group-hover:text-red-400 transition-colors">
                 <X size={20} />
               </div>
              <div className="text-xs font-bold text-red-600 dark:text-red-400 uppercase mb-3 tracking-widest flex items-center gap-2">
                 <span className="w-1.5 h-1.5 rounded-full bg-red-500 dark:bg-red-400"></span> Original
              </div>
              <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed font-medium line-through decoration-red-300/50 dark:decoration-red-400/30 decoration-2 transition-colors">
                "{item.original}"
              </p>
            </div>
            
            {/* Arrow Icon Indicator */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 hidden md:flex items-center justify-center w-8 h-8 bg-white dark:bg-slate-800 rounded-full border border-slate-200 dark:border-slate-700 shadow-sm z-10 text-slate-400 dark:text-slate-500 transition-all">
              <ArrowRight size={14} />
            </div>

            {/* Optimized */}
            <div className="flex-1 bg-emerald-50/30 dark:bg-emerald-900/10 p-6 md:pl-12 relative group transition-colors">
               <div className="absolute top-4 right-4 text-emerald-300 dark:text-emerald-500/50 group-hover:text-emerald-400 dark:group-hover:text-emerald-400 transition-colors">
                 <Check size={20} />
               </div>
              <div className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase mb-3 tracking-widest flex items-center gap-2">
                 <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 dark:bg-emerald-400"></span> Otimizada
              </div>
              <p className="text-slate-800 dark:text-slate-100 text-sm leading-relaxed font-semibold transition-colors">
                "{item.optimized}"
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Rewrites;