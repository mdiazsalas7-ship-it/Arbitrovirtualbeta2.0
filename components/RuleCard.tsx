
import React from 'react';
import { Rule } from '../types';
import { BookOpen, AlertCircle, Eye, ArrowLeft, Gavel } from 'lucide-react';

interface RuleCardProps {
  rule: Rule;
  onBack: () => void;
}

const RuleCard: React.FC<RuleCardProps> = ({ rule, onBack }) => {
  return (
    <div className="h-full flex flex-col bg-slate-50 animate-in slide-in-from-right duration-300">
      {/* Header */}
      <div className="sticky top-0 bg-white/95 backdrop-blur-sm border-b border-slate-200 px-4 py-3 flex items-center z-40 shrink-0">
        <button onClick={onBack} className="p-2 -ml-2 text-slate-600 hover:text-orange-600">
          <ArrowLeft size={24} />
        </button>
        <h2 className="ml-2 font-bold text-slate-800 text-lg truncate">
          {rule.titulo}
        </h2>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-6 pb-6">
        {/* 1. Official Rule */}
        <section className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="bg-slate-50 px-4 py-2 border-b border-slate-200 flex items-center gap-2">
            <BookOpen size={16} className="text-slate-500" />
            <span className="text-xs font-bold uppercase text-slate-500 tracking-wider">Reglamento Oficial</span>
          </div>
          <div className="p-4">
            <p className="text-slate-800 leading-relaxed text-sm">
              {rule.texto_regla}
            </p>
          </div>
        </section>

        {/* 2. Interpretations (OBRI) */}
        {rule.interpretaciones_vinculadas && rule.interpretaciones_vinculadas.length > 0 ? (
          <section className="space-y-3">
            <div className="flex items-center gap-2 px-1">
                <AlertCircle size={16} className="text-orange-600" />
                <span className="text-xs font-bold uppercase text-orange-600 tracking-wider">Interpretaciones (OBRI)</span>
            </div>
            
            {rule.interpretaciones_vinculadas.map((interp) => (
              <div key={interp.id} className="bg-orange-50 rounded-xl border border-orange-100 p-4">
                <h3 className="font-semibold text-orange-900 text-sm mb-2">
                  {interp.pregunta}
                </h3>
                <p className="text-slate-700 text-sm mb-3">
                  {interp.respuesta}
                </p>
                {interp.video_ref && (
                  <div className="relative rounded-lg overflow-hidden bg-slate-900 aspect-video w-full">
                     <img src={interp.video_ref} alt="Video reference" className="w-full h-full object-cover opacity-80" />
                     <div className="absolute inset-0 flex items-center justify-center">
                       <div className="w-10 h-10 bg-white/20 backdrop-blur rounded-full flex items-center justify-center">
                          <div className="w-0 h-0 border-t-8 border-t-transparent border-l-12 border-l-white border-b-8 border-b-transparent ml-1"></div>
                       </div>
                     </div>
                  </div>
                )}
              </div>
            ))}
          </section>
        ) : (
          <div className="bg-slate-100 rounded-xl p-4 text-center border border-slate-200 border-dashed">
            <p className="text-sm text-slate-500 italic">
              Para interpretaciones específicas de este artículo, consulta al Juez Virtual.
            </p>
          </div>
        )}

        {/* 3. Officiating Guide (Mechanics) */}
        {rule.guia_arbitros && (
          <section className="bg-slate-800 rounded-xl shadow-sm text-white overflow-hidden">
             <div className="bg-slate-900/50 px-4 py-2 border-b border-slate-700 flex items-center gap-2">
              <Eye size={16} className="text-emerald-400" />
              <span className="text-xs font-bold uppercase text-emerald-400 tracking-wider">Mecánica Arbitral</span>
            </div>
            <div className="p-4 grid grid-cols-1 gap-4">
               <div>
                  <span className="text-xs text-slate-400 uppercase font-semibold">Posición</span>
                  <p className="text-sm mt-1 text-slate-200">{rule.guia_arbitros.posicion}</p>
               </div>
               <div>
                  <span className="text-xs text-slate-400 uppercase font-semibold">Señalización</span>
                  <p className="text-sm mt-1 text-slate-200">{rule.guia_arbitros.senal}</p>
               </div>
               {rule.guia_arbitros.diagrama_ref && (
                 <div className="mt-2 bg-white rounded-lg p-2 flex justify-center">
                   <img src={rule.guia_arbitros.diagrama_ref} alt="Mechanic diagram" className="max-h-32 object-contain" />
                 </div>
               )}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default RuleCard;
