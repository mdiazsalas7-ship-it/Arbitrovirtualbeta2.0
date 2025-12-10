
import React, { useState } from 'react';
import { FIBA_SIGNALS } from '../constants';
import { Signal } from '../types';
import clsx from 'clsx';
import { Filter, X, ZoomIn, Info } from 'lucide-react';

const SignalsView: React.FC = () => {
  // Added 'administrativa' to the state type
  const [filter, setFilter] = useState<'all' | 'reloj' | 'tanteo' | 'violacion' | 'falta' | 'numeros' | 'administrativa'>('all');
  const [selectedSignal, setSelectedSignal] = useState<Signal | null>(null);

  // Added 'Administrativa' to the categories array
  const categories = [
    { id: 'all', label: 'Todas' },
    { id: 'numeros', label: 'Números' },
    { id: 'reloj', label: 'Reloj' },
    { id: 'tanteo', label: 'Tanteo' },
    { id: 'administrativa', label: 'Admin' },
    { id: 'violacion', label: 'Violaciones' },
    { id: 'falta', label: 'Faltas' },
  ];

  const filteredSignals = filter === 'all' 
    ? FIBA_SIGNALS 
    : FIBA_SIGNALS.filter(s => s.categoria === filter);

  return (
    <div className="flex flex-col h-full bg-slate-50 relative">
      
      {/* Header */}
      <div className="bg-white border-b border-slate-200 p-4 sticky top-0 z-20">
        <h1 className="text-xl font-black uppercase text-slate-800 flex items-center gap-2">
           <span className="bg-orange-600 text-white p-1 rounded">A</span> Apéndice: Señales
        </h1>
        <p className="text-xs text-slate-500 mt-1">Manual oficial de los Árbitros FIBA</p>
      </div>

      {/* Filter Tabs (Horizontal Scroll) */}
      <div className="bg-white border-b border-slate-200 py-3 sticky top-[73px] z-10 shadow-sm">
        <div className="flex overflow-x-auto px-4 gap-2 no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setFilter(cat.id as any)}
              className={clsx(
                "whitespace-nowrap px-4 py-1.5 rounded-full text-xs font-bold transition-all border",
                filter === cat.id 
                  ? "bg-slate-900 text-white border-slate-900" 
                  : "bg-white text-slate-500 border-slate-200 hover:bg-slate-50"
              )}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Grid Content */}
      <div className="flex-1 overflow-y-auto p-4">
        <div className="grid grid-cols-2 gap-4 pb-4">
          {filteredSignals.map((signal) => (
            <button 
              key={signal.id} 
              onClick={() => setSelectedSignal(signal)}
              className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden flex flex-col h-full hover:shadow-md transition-all active:scale-95 text-left group"
            >
              <div className="aspect-[4/3] bg-slate-100 relative overflow-hidden">
                <img 
                  src={signal.imagen_url} 
                  alt={signal.nombre} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                    <div className="bg-white/90 rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity transform scale-75 group-hover:scale-100 shadow-sm">
                        <ZoomIn size={20} className="text-slate-800" />
                    </div>
                </div>
                <div className="absolute top-2 right-2 bg-black/60 backdrop-blur text-white text-[10px] px-2 py-0.5 rounded font-mono uppercase">
                    {signal.categoria.slice(0,3)}
                </div>
              </div>
              <div className="p-3 flex-1 flex flex-col border-t border-slate-100">
                <h3 className="font-bold text-slate-800 text-sm leading-tight mb-1">
                  {signal.nombre}
                </h3>
                <p className="text-[10px] text-slate-400 font-medium uppercase mt-auto">
                   Ver Gráfica Oficial &rarr;
                </p>
              </div>
            </button>
          ))}
        </div>
        
        {filteredSignals.length === 0 && (
            <div className="text-center py-10 opacity-50">
                <Filter size={32} className="mx-auto mb-2 text-slate-400" />
                <p className="text-sm">No hay señales en esta categoría.</p>
            </div>
        )}
      </div>

      {/* MODAL: VISOR DE GRÁFICA (TIPO APÉNDICE A) */}
      {selectedSignal && (
        <div className="absolute inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/90 backdrop-blur-sm animate-in fade-in duration-200">
           <div className="bg-white w-full max-w-sm rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[85vh] animate-in zoom-in-95 duration-200">
              
              {/* Modal Header */}
              <div className="flex items-center justify-between p-4 border-b border-slate-100 bg-white">
                 <div>
                    <h2 className="font-black text-slate-800 text-lg leading-none">{selectedSignal.nombre}</h2>
                    <span className="text-[10px] font-bold text-orange-600 uppercase tracking-widest mt-1 block">
                      Apéndice A: {selectedSignal.categoria}
                    </span>
                 </div>
                 <button 
                   onClick={() => setSelectedSignal(null)}
                   className="p-2 bg-slate-100 rounded-full hover:bg-slate-200 text-slate-600 transition-colors"
                 >
                    <X size={20} />
                 </button>
              </div>

              {/* Modal Image Area */}
              <div className="flex-1 bg-slate-50 relative overflow-y-auto flex flex-col">
                 <div className="p-6 flex items-center justify-center min-h-[300px]">
                    <img 
                      src={selectedSignal.imagen_url} 
                      alt={selectedSignal.nombre} 
                      className="w-full h-auto object-contain shadow-lg rounded-lg border border-white/50"
                    />
                 </div>
                 
                 {/* Technical Description Box */}
                 <div className="bg-white p-5 border-t border-slate-200 mt-auto">
                    <div className="flex gap-3">
                       <Info size={20} className="text-slate-400 shrink-0 mt-0.5" />
                       <div>
                         <h3 className="text-xs font-bold text-slate-400 uppercase mb-1">Descripción Técnica</h3>
                         <p className="text-slate-800 text-sm leading-relaxed font-medium">
                            {selectedSignal.descripcion}
                         </p>
                       </div>
                    </div>
                 </div>
              </div>

           </div>
           
           {/* Close overlay click */}
           <div className="absolute inset-0 -z-10" onClick={() => setSelectedSignal(null)}></div>
        </div>
      )}

    </div>
  );
};

export default SignalsView;
