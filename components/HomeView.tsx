import React from 'react';
import { Search, Gavel, FileText, Trophy, GraduationCap, Award } from 'lucide-react'; 
import { ViewState } from '../types';
import clsx from 'clsx';

interface HomeViewProps {
  onNavigate: (view: ViewState) => void;
}

const HomeView: React.FC<HomeViewProps> = ({ onNavigate }) => {
  
  const navItems = [
    // Fila 1
    { view: ViewState.CLASSROOM, label: 'Aula Virtual', icon: GraduationCap, color: 'orange', description: 'Cursos y Certificación' },
    { view: ViewState.SEARCH, label: 'Biblioteca FIBA', icon: Search, color: 'blue', description: '50 Artículos Oficiales' },
    // Fila 2
    { view: ViewState.JUDGE, label: 'Juez Virtual (IA)', icon: Gavel, color: 'red', description: 'Resolución de Jugadas' },
    { view: ViewState.TRIVIA, label: 'Desafío Trivia', icon: Trophy, color: 'yellow', description: 'Rango Leyenda' },
    // Fila 3 (Destacado)
    { view: ViewState.REPORT, label: 'Acta Digital de Partido', icon: FileText, color: 'purple', description: 'Generar Informes' },
  ];

  const getColorClasses = (color: string, base: 'text' | 'bg' | 'border') => {
    switch (color) {
      case 'orange': return `${base}-orange-500`;
      case 'blue': return `${base}-blue-500`;
      case 'red': return `${base}-red-500`;
      case 'yellow': return `${base}-yellow-500`;
      case 'emerald': return `${base}-emerald-500`;
      case 'purple': return `${base}-purple-500`;
      case 'cyan': return `${base}-cyan-500`;
      default: return `${base}-gray-500`;
    }
  };

  return (
    <div className="flex flex-col min-h-full bg-slate-900 relative overflow-hidden">
      
      {/* Fondo Premium con Degradados */}
      <div className="absolute top-[-20%] left-[-10%] w-[150%] h-[60%] bg-orange-600/20 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[100%] h-[50%] bg-blue-600/10 rounded-full blur-[80px] pointer-events-none"></div>

      <div className="relative z-10 flex flex-col h-full p-6 items-center">
        
        {/* TÍTULO CENTRAL */}
        <div className="mt-2 text-center flex flex-col items-center animate-in slide-in-from-top-4 duration-700">
          <h1 className="text-2xl font-black text-white leading-none tracking-tight drop-shadow-2xl">
            ÁRBITRO VIRTUAL
          </h1>
          <h2 className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-600 leading-tight drop-shadow-sm mt-1">
            FIBA
          </h2>
          {/* LOGO FIBA */}
          <img 
            src="https://i.postimg.cc/CMk5JrJS/International-Basketball-Federation-Logo.png" 
            alt="Logo FIBA" 
            className="w-16 h-auto mt-2 opacity-90 animate-in fade-in zoom-in-50 duration-1000"
          />
          
          {/* ETIQUETA VERSIÓN BETA 2.0 */}
          <span className="inline-block bg-slate-800/80 backdrop-blur-md text-green-400 text-[9px] px-3 py-0.5 rounded-full font-bold tracking-widest border border-green-900/50 shadow-lg mt-2">
              v2.0 BETA
          </span>
        </div>

        {/* CAMISETA FLOTANTE */}
        <div className="w-full my-4 flex justify-center perspective-1000">
            <div className="relative w-full max-w-[260px] aspect-[3/4] transition-transform animate-in zoom-in-50 duration-1000 hover:scale-105">
                 <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-2/3 h-4 bg-black/50 blur-xl rounded-full"></div>
                 <img 
                   src="https://krakenathletic.com/wp-content/uploads/2024/07/Reff_FIBA.png" 
                   alt="Camiseta Árbitro FIBA" 
                   className="w-full h-full object-contain drop-shadow-[0_20px_30px_rgba(0,0,0,0.6)] z-20"
                 />
            </div>
        </div>

        {/* CONTENEDOR DE TARJETAS (GRID BENTO 2 COLUMNAS) */}
        <div className="w-full max-w-sm mt-2 grid grid-cols-2 gap-3 pb-8"> 
          {navItems.map((item, index) => {
            const Icon = item.icon;
            const textClass = getColorClasses(item.color, 'text');
            const bgClass = getColorClasses(item.color, 'bg');
            
            // Si es el último elemento (índice 4) y tenemos un número impar, hacemos que ocupe todo el ancho
            const isLastItem = index === navItems.length - 1;
            const isFullWidth = isLastItem && navItems.length % 2 !== 0;

            return (
              <button
                key={item.view}
                onClick={() => onNavigate(item.view)}
                className={clsx(
                  "relative overflow-hidden rounded-2xl p-3 transition-all duration-200 active:scale-95 shadow-lg border border-slate-700/50 group hover:border-white/30",
                  "bg-slate-800/60 backdrop-blur-md",
                  isFullWidth ? "col-span-2 flex flex-row items-center justify-start gap-4 pl-6" : "flex flex-col items-center justify-center"
                )}
              >
                {/* Efecto de brillo en hover */}
                <div className={clsx("absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-300", bgClass)}></div>
                
                <div className={clsx("relative z-10 p-2.5 rounded-xl mb-1 shadow-inner", textClass, bgClass.replace('500', '900').replace('bg-', 'bg-') + '/40')}>
                  <Icon size={isFullWidth ? 22 : 24} strokeWidth={2.5} /> 
                </div>
                
                <div className={clsx("relative z-10 flex flex-col", isFullWidth ? "text-left items-start" : "text-center items-center")}>
                  <h3 className="text-white font-bold text-xs tracking-wide leading-tight"> 
                    {item.label}
                  </h3>
                  {isFullWidth && (
                    <span className="text-[10px] text-slate-400 font-medium mt-0.5">{item.description}</span>
                  )}
                </div>
              </button>
            );
          })}
        </div>
        
        {/* FOOTER */}
        <div className="mt-auto pt-2 pb-2 w-full text-center">
          <p className="text-slate-600 text-[9px] uppercase font-bold tracking-widest opacity-60">
            CJOBA ACADEMY © 2025
          </p>
        </div>

      </div>
    </div>
  );
};

export default HomeView;