import React, { useState } from 'react';
import { Send, Eraser, Quote } from 'lucide-react';

interface InputSectionProps {
  onAnalyze: (text: string) => void;
  isLoading: boolean;
}

const InputSection: React.FC<InputSectionProps> = ({ onAnalyze, isLoading }) => {
  const [text, setText] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (text.trim()) {
      onAnalyze(text);
    }
  };

  return (
    <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-[0_2px_20px_-5px_rgba(0,0,0,0.1)] dark:shadow-[0_4px_20px_-5px_rgba(0,0,0,0.4)] border border-slate-100 dark:border-slate-800 p-1 mb-10 transition-all duration-300 hover:shadow-[0_8px_30px_-5px_rgba(0,0,0,0.1)] dark:hover:shadow-[0_8px_30px_-5px_rgba(0,0,0,0.5)]">
      <div className="p-6 md:p-8">
        <div className="mb-6 flex items-start gap-4">
          <div className="p-3 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded-2xl transition-colors">
             <Quote size={24} />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-800 dark:text-white transition-colors">Novo Atendimento</h2>
            <p className="text-slate-500 dark:text-slate-400 text-sm mt-1 transition-colors">
              Cole o histórico da conversa abaixo para receber uma análise completa de TMA e qualidade.
            </p>
          </div>
        </div>
        
        <form onSubmit={handleSubmit} className="relative">
          <div className="relative group">
            <textarea
              className="w-full h-72 p-6 rounded-2xl bg-slate-50 dark:bg-slate-950 border-2 border-slate-100 dark:border-slate-800 text-slate-700 dark:text-slate-200 placeholder:text-slate-400 dark:placeholder:text-slate-600 focus:bg-white dark:focus:bg-slate-900 focus:border-blue-500 dark:focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 dark:focus:ring-blue-500/20 transition-all resize-none font-mono text-sm leading-relaxed outline-none shadow-inner dark:shadow-none"
              placeholder={`Cliente: Olá, gostaria de saber sobre meu pedido.\nAtendente: Bom dia! Claro, me informe seu CPF...\nCliente: 123.456.789-00`}
              value={text}
              onChange={(e) => setText(e.target.value)}
              disabled={isLoading}
            />
            {/* Visual corner accents for text area */}
            <div className="absolute top-4 right-4 pointer-events-none opacity-20 dark:opacity-10">
               <div className="w-2 h-2 rounded-full bg-slate-400"></div>
            </div>
          </div>
          
          <div className="flex flex-col-reverse sm:flex-row justify-between items-center mt-6 gap-4">
            <button
              type="button"
              onClick={() => setText('')}
              className="text-slate-400 hover:text-red-500 dark:text-slate-500 dark:hover:text-red-400 flex items-center gap-2 text-sm font-semibold px-4 py-2 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/10 transition-all"
              disabled={isLoading || !text}
            >
              <Eraser size={16} />
              Limpar Texto
            </button>
            
            <button
              type="submit"
              disabled={isLoading || !text.trim()}
              className={`
                relative overflow-hidden flex items-center gap-2.5 px-8 py-3.5 rounded-xl font-bold text-white transition-all duration-300
                ${isLoading || !text.trim() 
                  ? 'bg-slate-200 dark:bg-slate-800 text-slate-400 dark:text-slate-600 cursor-not-allowed' 
                  : 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 shadow-lg shadow-blue-500/30 hover:shadow-blue-600/40 hover:-translate-y-0.5 active:translate-y-0 dark:shadow-blue-900/30'}
              `}
            >
              {isLoading ? (
                <>
                  <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  <span className="tracking-wide">Processando IA...</span>
                </>
              ) : (
                <>
                  <Send size={18} />
                  <span className="tracking-wide">Analisar Agora</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default InputSection;