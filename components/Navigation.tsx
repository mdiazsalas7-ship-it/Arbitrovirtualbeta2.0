import React from 'react';
import { Home } from 'lucide-react';
import { ViewState } from '../types';
import clsx from 'clsx';

interface NavigationProps {
  currentView: ViewState;
  onNavigate: (view: ViewState) => void;
}

const Navigation: React.FC<NavigationProps> = ({ currentView, onNavigate }) => {
  
  // Si la vista actual es HOME, no mostramos el botón de navegación inferior.
  if (currentView === ViewState.HOME) return null;

  return (
    // Contenedor flotante centrado en la parte inferior
    <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-50">
      <button
        onClick={() => onNavigate(ViewState.HOME)}
        className={clsx(
          "p-4 rounded-full transition-all duration-300 shadow-2xl shadow-slate-900/50",
          "bg-gradient-to-r from-orange-600 to-red-500 text-white",
          "hover:from-orange-500 hover:to-red-400 active:scale-90"
        )}
        title="Volver a Inicio Rápido"
      >
        <Home size={24} strokeWidth={3} />
      </button>
    </div>
  );
};

export default Navigation;