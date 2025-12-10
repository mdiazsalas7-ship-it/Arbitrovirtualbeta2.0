import React, { useState } from 'react';
import { Search, BookOpen, ChevronRight, X, GraduationCap, Book } from 'lucide-react';
import { FIBA_DATA } from '../constants';
import { Rule } from '../types';
import { getRuleExplanation } from '../services/geminiService';

interface SearchViewProps {
  onSelectRule: (rule: Rule) => void;
}

const SearchView: React.FC<SearchViewProps> = ({ onSelectRule }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedRule, setExpandedRule] = useState<string | null>(null);
  const [aiExplanation, setAiExplanation] = useState<string>('');
  const [loading, setLoading] = useState(false);

  // Filtramos las reglas
  const filteredRules = FIBA_DATA.filter(rule => 
    rule.titulo.toLowerCase().includes(searchTerm.toLowerCase()) ||
    rule.texto_regla.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (rule.palabras_clave || []).some(k => k.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const handleExpandRule = async (ruleTitle: string) => {
    setExpandedRule(ruleTitle);
    setLoading(true);
    setAiExplanation(''); 

    const explanation = await getRuleExplanation(ruleTitle);
    
    setAiExplanation(explanation);
    setLoading(false);
  };

  const closeDetail = () => {
    setExpandedRule(null);
    setAiExplanation('');
  };

  const cleanAiText = (text: string) => {
    return text
      .replace(/^```html\s*/i, '') 
      .replace(/^```\s*/i, '')     
      .replace(/```\s*$/i, '')     
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') 
      .replace(/###\s*(.*?)$/gm, '<h3 class="font-bold text-orange-700 mt-4 mb-2 text-sm uppercase">$1</h3>') 
      .replace(/^\s*[\r\n]/gm, '')
      .replace(/\n{3,}/g, '\n\n')
      .replace(/\n/g, '<br />');
  };

  return (
    <div className="h-full flex flex-col bg-slate-50">
      
      {/* Header de Biblioteca */}
      <div className="bg-white p-4 shadow-sm border-b border-slate-200 sticky top-0 z-10">
        <h2 className="text-lg font-black text-slate-800 mb-3 flex items-center gap-2">
            <Book className="text-orange-600" size={24} /> BIBLIOTECA OFICIAL
        </h2>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
          <input
            type="text"
            placeholder="Buscar Artículo (Ej: Art. 36, Pasos...)"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-100 text-slate-900 rounded-xl pl-10 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-500/50 transition-all placeholder:text-slate-400"
          />
        </div>
      </div>

      {/* Lista de Artículos */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3 pb-24">
        {filteredRules.length === 0 ? (
          <div className="text-center text-slate-400 mt-10">
            <p>No se encontró ese artículo en el reglamento.</p>
          </div>
        ) : (
          filteredRules.map((rule) => (
            <div key={rule.id} className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden transition-all hover:shadow-md">
              
              {/* Cabecera de la Tarjeta */}
              <div 
                className="p-4 flex items-center justify-between cursor-pointer bg-white hover:bg-slate-50"
                onClick={() => handleExpandRule(rule.titulo)}
              >
                <div className="flex-1 pr-2">
                  <h3 className="font-bold text-slate-800">{rule.titulo}</h3>
                  <p className="text-xs text-slate-500 mt-1 line-clamp-2 font-serif italic">
                    {rule.texto_regla.substring(0, 120).replace(/\n/g, ' ')}...
                  </p>
                </div>
                <div className="bg-slate-100 p-2 rounded-full text-slate-400">
                    <ChevronRight size={20} />
                </div>
              </div>

              {/* Área Expandida (Instructor) */}
              {expandedRule === rule.titulo && (
                <div className="bg-orange-50/30 border-t border-orange-100 p-5 animate-in fade-in slide-in-from-top-2">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center gap-2">
                        <div className="bg-orange-100 p-1.5 rounded-lg">
                            <GraduationCap size={18} className="text-orange-600" /> 
                        </div>
                        <span className="text-xs font-bold text-orange-800 uppercase tracking-wider">
                            Explicación del Instructor
                        </span>
                    </div>
                    <button onClick={(e) => { e.stopPropagation(); closeDetail(); }} className="p-1 hover:bg-orange-200 rounded-full text-orange-700 transition-colors">
                      <X size={20} />
                    </button>
                  </div>

                  {loading ? (
                    <div className="space-y-3 opacity-60 py-4">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-4 h-4 border-2 border-orange-500 border-t-transparent rounded-full animate-spin"></div>
                        <span className="text-xs font-bold text-orange-600">Analizando reglamento...</span>
                      </div>
                      <div className="h-2 bg-slate-200 rounded w-3/4 animate-pulse"></div>
                      <div className="h-2 bg-slate-200 rounded w-full animate-pulse"></div>
                      <div className="h-2 bg-slate-200 rounded w-5/6 animate-pulse"></div>
                    </div>
                  ) : (
                    <div className="prose prose-sm prose-orange max-w-none text-slate-700 text-sm leading-relaxed">
                       <div dangerouslySetInnerHTML={{ 
                          __html: cleanAiText(aiExplanation)
                        }} 
                      />
                    </div>
                  )}
                  
                  {!loading && (
                    <div className="mt-6 pt-4 border-t border-orange-200/50">
                        <button 
                        onClick={() => onSelectRule(rule)}
                        className="w-full py-3 bg-white border-2 border-slate-200 text-slate-700 font-bold rounded-xl text-xs hover:bg-slate-50 hover:border-slate-300 transition-all flex items-center justify-center gap-2"
                        >
                        <BookOpen size={16} /> LEER TEXTO OFICIAL COMPLETO
                        </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default SearchView;