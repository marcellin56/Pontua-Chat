import React from 'react';
import { FinalConsiderations } from '../types';
import { FileText, Star, Clock } from 'lucide-react';

interface FooterSummaryProps {
  data: FinalConsiderations;
}

const FooterSummary: React.FC<FooterSummaryProps> = ({ data }) => {
  return (
    <div className="bg-slate-900 dark:bg-slate-950 rounded-3xl shadow-2xl dark:shadow-slate-950/50 p-8 md:p-10 text-white relative overflow-hidden transition-all duration-300 border border-transparent dark:border-slate-800">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 -mt-10 -mr-10 w-64 h-64 bg-blue-600 opacity-20 dark:opacity-10 blur-3xl rounded-full"></div>
      <div className="absolute bottom-0 left-0 -mb-10 -ml-10 w-64 h-64 bg-indigo-600 opacity-10 dark:opacity-5 blur-3xl rounded-full"></div>

      <div className="relative z-10">
        <div className="flex items-center gap-3 mb-8 pb-8 border-b border-slate-700/50">
          <div className="p-2 bg-blue-500/20 rounded-lg text-blue-400">
             <FileText size={24} />
          </div>
          <h2 className="text-2xl font-bold tracking-tight">Considerações Finais</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          <div className="lg:col-span-12">
            <p className="text-slate-300 leading-relaxed text-lg font-light">
              {data.summary}
            </p>
          </div>

          <div className="lg:col-span-7 bg-slate-800/50 dark:bg-slate-900/50 rounded-2xl p-6 border border-slate-700/50">
            <h4 className="text-blue-300 text-xs font-bold uppercase tracking-widest mb-4 flex items-center gap-2">
              <Star size={14} /> Recomendação Prioritária
            </h4>
             <ul className="space-y-4">
              {data.recommendations.map((rec, i) => (
                <li key={i} className="flex items-start gap-3 text-slate-200 text-sm font-medium">
                   <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-blue-400 shrink-0 shadow-[0_0_8px_rgba(96,165,250,0.8)]"></span>
                   {rec}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5 bg-slate-800/50 dark:bg-slate-900/50 rounded-2xl p-6 border border-slate-700/50">
            <h4 className="text-blue-300 text-xs font-bold uppercase tracking-widest mb-4 flex items-center gap-2">
              <Clock size={14} /> Impacto no TMA
            </h4>
            <p className="text-slate-300 text-sm leading-relaxed">
              {data.tmaImpact}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FooterSummary;