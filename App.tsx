import React, { useState } from 'react';
import Navigation from './components/Navigation';
import VirtualJudge from './components/VirtualJudge';
import HomeView from './components/HomeView';
import SearchView from './components/SearchView';
import SignalsView from './components/SignalsView';
import TriviaView from './components/TriviaView';
import ReportView from './components/ReportView';
import RuleCard from './components/RuleCard';
import ClassroomView from './components/ClassroomView';
import ExamView from './components/ExamView';
import { ViewState, Rule } from './types';

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>(ViewState.HOME);
  const [selectedRule, setSelectedRule] = useState<Rule | null>(null);

  const handleNavigate = (newView: ViewState) => {
    setView(newView);
  };

  const handleRuleSelect = (rule: Rule) => {
    setSelectedRule(rule);
    setView(ViewState.RULE_DETAIL);
  };

  const renderContent = () => {
    switch (view) {
      case ViewState.HOME:
        return <HomeView onNavigate={handleNavigate} />;
      case ViewState.SEARCH:
        return <SearchView onSelectRule={handleRuleSelect} />;
      case ViewState.SIGNALS:
        return <SignalsView />;
      case ViewState.TRIVIA:
        return <TriviaView />;
      case ViewState.REPORT:
        return <ReportView />;
      case ViewState.CLASSROOM:
        // Pasa onNavigate para que el botón de "Ir a Examen" funcione
        return <ClassroomView onNavigate={handleNavigate} />;
      case ViewState.EXAM:
        // Pasa onFinish para volver al Aula si terminan el examen
        return <ExamView onFinish={() => setView(ViewState.CLASSROOM)} />;
      case ViewState.JUDGE:
        return <VirtualJudge />;
      case ViewState.RULE_DETAIL:
        if (!selectedRule) return <SearchView onSelectRule={handleRuleSelect} />;
        return <RuleCard rule={selectedRule} onBack={() => setView(ViewState.SEARCH)} />;
      default:
        return <HomeView onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 font-sans selection:bg-orange-200 flex justify-center">
      {/* MODIFICACIÓN PREMIUM:
         Usamos h-[100dvh] para ocupar toda la pantalla del móvil.
      */}
      <main className="w-full max-w-md h-[100dvh] bg-slate-50 shadow-2xl overflow-hidden relative border-x border-slate-200 flex flex-col">
        
        {/* Contenedor del contenido */}
        <div className="flex-1 overflow-hidden relative w-full">
            {/* Añadimos 'pb-24' para que el contenido no quede oculto detrás de la barra flotante. */}
            <div className="h-full overflow-y-auto pb-24 scroll-smooth"> 
              {renderContent()}
            </div>
        </div>

        {/* La navegación (botón de regreso a Home) solo se muestra en vistas secundarias. */}
        <Navigation currentView={view} onNavigate={handleNavigate} />
      </main>
    </div>
  );
};

export default App;