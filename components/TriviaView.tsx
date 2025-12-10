import React, { useState, useEffect } from 'react';
import { Trophy, AlertCircle, CheckCircle, XCircle, RefreshCw, Brain, RotateCcw, Medal, Crown, Award, Star, User, Clock, Timer } from 'lucide-react';
import { generateTriviaQuestion } from '../services/geminiService';
import clsx from 'clsx';
import { LocalScore } from '../types';

// ⏱️ CONSTANTES DEL JUEGO
const SHOT_CLOCK_TIME = 24;
const MAX_LEADERBOARD_SIZE = 10;

// 🏆 SISTEMA DE RANGOS
const LEVELS = [
  { min: 0, title: "ASPIRANTE", color: "text-slate-400", bg: "bg-slate-800", border: "border-slate-600", icon: User, animation: "" },
  { min: 5, title: "ÁRBITRO PROVINCIAL", color: "text-blue-400", bg: "bg-blue-900", border: "border-blue-500", icon: Award, animation: "animate-levelup-blue" },
  { min: 15, title: "ÁRBITRO NACIONAL", color: "text-purple-400", bg: "bg-purple-900", border: "border-purple-500", icon: Star, animation: "animate-levelup-purple" },
  { min: 30, title: "ÁRBITRO FIBA", color: "text-orange-400", bg: "bg-orange-900", border: "border-orange-500", icon: Medal, animation: "animate-levelup-orange" },
  { min: 50, title: "LEYENDA / JUEGO DE ESTRELLAS", color: "text-yellow-400", bg: "bg-yellow-900", border: "border-yellow-500", icon: Crown, animation: "animate-levelup-yellow" },
];

const TriviaView: React.FC = () => {
  const [question, setQuestion] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  
  const [timeLeft, setTimeLeft] = useState(SHOT_CLOCK_TIME);
  const [timeExpired, setTimeExpired] = useState(false);
  
  const [showLevelUp, setShowLevelUp] = useState(false);

  // Estados de Ranking
  const [streak, setStreak] = useState(0);
  const [seenIds, setSeenIds] = useState<number[]>([]);
  const [highScores, setHighScores] = useState<LocalScore[]>([]); 
  const [promptInitials, setPromptInitials] = useState(false); 

  // Nivel Actual
  const currentLevel = LEVELS.reduce((prev, curr) => (streak >= curr.min ? curr : prev), LEVELS[0]);
  const nextLevel = LEVELS.find(l => l.min > streak);
  const LevelIcon = currentLevel.icon;
  
  const progress = nextLevel 
    ? ((streak - currentLevel.min) / (nextLevel.min - currentLevel.min)) * 100 
    : 100;

  // Guardar Récord
  const saveHighScore = (score: number, initials: string) => {
    const newScore: LocalScore = {
        initials: initials.toUpperCase().substring(0, 3), 
        score: score,
        date: Date.now()
    };
    const updatedScores = [...highScores, newScore]
        .sort((a, b) => b.score - a.score) 
        .slice(0, MAX_LEADERBOARD_SIZE); 

    setHighScores(updatedScores);
    localStorage.setItem('fiba_leaderboard', JSON.stringify(updatedScores));
  };

  // Verificar Récord
  const checkForHighScore = (finalStreak: number) => {
    if (finalStreak > 0) {
        if (highScores.length < MAX_LEADERBOARD_SIZE || finalStreak > highScores[highScores.length - 1].score) {
            setPromptInitials(true); 
            return;
        }
    }
    setStreak(0);
    localStorage.setItem('fiba_streak', '0');
  };

  // Carga Inicial
  useEffect(() => {
    const savedStreak = localStorage.getItem('fiba_streak');
    const savedSeen = localStorage.getItem('fiba_seen_ids');
    const savedScores = localStorage.getItem('fiba_leaderboard'); 
    
    if (savedScores) setHighScores(JSON.parse(savedScores));
    if (savedStreak) setStreak(parseInt(savedStreak));
    if (savedSeen) setSeenIds(JSON.parse(savedSeen));
    
    loadQuestion(savedSeen ? JSON.parse(savedSeen) : []);
  }, []);

  // Timer
  useEffect(() => {
    if (selectedOption !== null || loading || timeLeft <= 0) return;

    const timerId = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timerId);
          handleTimeOut(); 
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timerId);
  }, [loading, selectedOption, timeLeft]);

  // Subida de Nivel
  useEffect(() => {
    const checkLevelUp = () => {
        const newLevel = LEVELS.reduce((prev, curr) => (streak >= curr.min ? curr : prev), LEVELS[0]);
        if (newLevel.title !== currentLevel.title && newLevel.min > 0) {
            setShowLevelUp(true);
            setTimeout(() => setShowLevelUp(false), 3000); 
        }
    };
    checkLevelUp();
  }, [streak]); 

  const handleTimeOut = () => {
    setTimeExpired(true);
    setSelectedOption(-1); 
    setIsCorrect(false); 
    checkForHighScore(streak);
    if (navigator.vibrate) navigator.vibrate(500);
  };

  const loadQuestion = async (currentSeenIds: number[]) => {
    setLoading(true);
    setSelectedOption(null);
    setIsCorrect(null);
    setTimeExpired(false);
    setTimeLeft(SHOT_CLOCK_TIME); 
    setPromptInitials(false); 
    
    const q = await generateTriviaQuestion(currentSeenIds);
    setQuestion(q);
    setLoading(false);
  };

  const handleAnswer = (index: number) => {
    if (selectedOption !== null || timeExpired) return; 
    
    setSelectedOption(index);
    const correct = index === question.correcta;
    setIsCorrect(correct);
    
    if (navigator.vibrate) {
        if (correct) navigator.vibrate([50, 50, 50]); 
        else navigator.vibrate(400); 
    }

    if (correct) {
      const newStreak = streak + 1;
      setStreak(newStreak);
      localStorage.setItem('fiba_streak', newStreak.toString());
    } else {
      checkForHighScore(streak); 
    }

    if (question.id) {
      const newSeen = [...seenIds, question.id];
      setSeenIds(newSeen);
      localStorage.setItem('fiba_seen_ids', JSON.stringify(newSeen));
    }
  };

  const resetProgress = () => {
    if(confirm("¿Seguro? Perderás tu licencia actual y volverás a Aspirante.")) {
        localStorage.removeItem('fiba_streak');
        localStorage.removeItem('fiba_seen_ids');
        localStorage.removeItem('fiba_leaderboard');
        setStreak(0);
        setSeenIds([]);
        setHighScores([]);
        loadQuestion([]);
    }
  };

  const getTimerColor = () => {
    if (timeLeft > 14) return 'bg-green-500';
    if (timeLeft > 5) return 'bg-yellow-500';
    return 'bg-red-600 animate-pulse';
  };

  return (
    <div className="h-full flex flex-col bg-slate-900 text-white relative overflow-hidden">
      
      {/* FONDO Y CELEBRACIÓN */}
      {showLevelUp && (
        <div className={clsx(`absolute inset-0 z-50 pointer-events-none`, currentLevel.animation)}>
            <div className={`w-full h-full bg-black/60 backdrop-blur-sm flex items-center justify-center`}>
                <div className={`text-center text-4xl font-black uppercase tracking-widest p-8 rounded-xl ${currentLevel.color.replace('text', 'bg')} bg-opacity-30 border border-white/50 animate-popin`}>
                   ¡ASCENSO A {currentLevel.title}! 👑
                </div>
            </div>
        </div>
      )}

      <div className={`absolute top-0 left-0 w-full h-96 bg-gradient-to-b ${currentLevel.bg} to-slate-900 opacity-30 pointer-events-none transition-colors duration-700`}></div>

      {/* HEADER */}
      <div className="p-6 pb-2 relative z-10">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h2 className="text-2xl font-black flex items-center gap-2 text-white">
              <Brain className="text-white/80" /> DESAFÍO
            </h2>
            <p className="text-slate-400 text-xs font-medium tracking-wider">CARRERA ARBITRAL</p>
          </div>
          <button onClick={resetProgress} className="p-2 text-slate-600 hover:text-white transition-colors" title="Reiniciar carrera">
            <RotateCcw size={14}/>
          </button>
        </div>

        <div className={clsx(`rounded-xl border ${currentLevel.border} bg-slate-800/80 p-4 backdrop-blur-md shadow-xl transition-all duration-500`, showLevelUp && 'scale-[1.02] ring-4 ring-white/50')}>
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-3">
              <div className={`p-2.5 rounded-lg ${currentLevel.bg} border ${currentLevel.border} shadow-inner`}>
                <LevelIcon size={28} className={currentLevel.color} />
              </div>
              <div>
                <p className="text-[9px] text-slate-300 uppercase font-bold tracking-widest mb-0.5">Licencia Actual</p>
                <h3 className={`text-lg font-black ${currentLevel.color} tracking-tight leading-none`}>
                  {currentLevel.title}
                </h3>
              </div>
            </div>
            <div className="text-right">
              <p className="text-4xl font-black text-white tracking-tighter">{streak}</p>
              <p className="text-[9px] text-slate-400 uppercase font-bold">Seguidas</p>
            </div>
          </div>

          {nextLevel ? (
            <div className="mt-3">
              <div className="flex justify-between text-[10px] text-slate-300 font-medium mb-1.5 px-0.5">
                <span>Progreso de ascenso</span>
                <span>Meta: {nextLevel.min} aciertos</span>
              </div>
              <div className="h-2 w-full bg-slate-900/50 rounded-full overflow-hidden border border-slate-700/50">
                <div className={`h-full ${currentLevel.color.replace('text', 'bg')} transition-all duration-700 ease-out shadow-[0_0_10px_rgba(255,255,255,0.3)]`} style={{ width: `${progress}%` }}></div>
              </div>
            </div>
          ) : (
            <div className="mt-3 text-center bg-yellow-500/10 border border-yellow-500/30 rounded-lg py-1.5">
              <span className="text-xs text-yellow-400 font-bold animate-pulse flex items-center justify-center gap-2">
                <Crown size={12} /> NIVEL MÁXIMO ALCANZADO <Crown size={12} />
              </span>
            </div>
          )}
        </div>
      </div>

      {/* ÁREA DE JUEGO */}
      <div className="flex-1 p-6 pt-2 overflow-y-auto pb-24">
        {loading ? (
          <div className="flex flex-col items-center justify-center h-48 space-y-4 animate-pulse mt-8">
            <div className={`w-14 h-14 border-4 ${currentLevel.color.replace('text', 'border')} border-t-transparent rounded-full animate-spin`}></div>
            <p className="text-slate-400 text-sm font-mono tracking-wide">Preparando jugada...</p>
          </div>
        ) : question ? (
          <div className="space-y-4 animate-in slide-in-from-bottom-4 duration-500">
            
            {/* RELOJ */}
            <div className="relative mb-2">
                <div className="flex justify-between items-end mb-1 px-1">
                    <span className={`text-[10px] font-black uppercase tracking-widest ${timeLeft <= 5 ? 'text-red-500 animate-pulse' : 'text-slate-400'}`}>Reloj de Posesión</span>
                    <span className={`text-xl font-mono font-black ${timeLeft <= 5 ? 'text-red-500' : 'text-white'}`}>{timeLeft}s</span>
                </div>
                <div className="h-3 w-full bg-slate-800 rounded-full overflow-hidden border border-slate-700 relative">
                    <div className={`h-full ${getTimerColor()} transition-all duration-1000 ease-linear`} style={{ width: `${(timeLeft / SHOT_CLOCK_TIME) * 100}%` }}></div>
                </div>
            </div>

            {/* PREGUNTA */}
            <div className="bg-white text-slate-900 p-6 rounded-2xl shadow-lg relative border-b-4 border-slate-200">
              <div className="absolute -top-3 -left-2 bg-slate-800 text-white p-2 rounded-lg shadow-lg rotate-[-3deg] border border-slate-600">
                <AlertCircle size={20} />
              </div>
              <h3 className="text-lg font-bold leading-snug mt-1">{question.pregunta}</h3>
            </div>

            {/* OPCIONES (CORREGIDO EL BUG DE SPOILER) */}
            <div className="space-y-3">
              {question.opciones.map((opcion: string, idx: number) => {
                const isRevealed = selectedOption !== null || timeExpired; // ¿Ya se respondió o acabó el tiempo?
                
                // Lógica del estilo del botón (Fondo)
                let buttonStyle = "bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700 hover:border-slate-600 hover:text-white";
                if (isRevealed) {
                  if (idx === question.correcta) buttonStyle = "bg-green-600 border-green-500 text-white ring-2 ring-green-400 ring-offset-2 ring-offset-slate-900 font-bold";
                  else if (idx === selectedOption && !isCorrect) buttonStyle = "bg-red-600 border-red-500 text-white opacity-60";
                  else buttonStyle = "bg-slate-800 border-slate-700 text-slate-500 opacity-30 blur-[1px]";
                }

                // Lógica del círculo con la letra (CORREGIDA AQUI)
                // Antes: idx === question.correcta (Siempre era true)
                // Ahora: (isRevealed && idx === question.correcta)
                const isCircleActive = (selectedOption === idx) || (isRevealed && idx === question.correcta);
                const circleStyle = isCircleActive ? 'border-white text-white' : 'border-slate-600 text-slate-500';

                return (
                  <button
                    key={idx}
                    onClick={() => handleAnswer(idx)}
                    disabled={isRevealed}
                    className={`w-full p-4 rounded-xl border-2 text-left font-medium transition-all active:scale-[0.98] touch-manipulation ${buttonStyle}`}
                  >
                    <div className="flex items-start gap-3">
                      <div className={`w-6 h-6 rounded-full border-2 shrink-0 flex items-center justify-center text-xs font-bold mt-0.5 ${circleStyle}`}>
                        {String.fromCharCode(65 + idx)}
                      </div>
                      <span className="text-sm leading-tight">{opcion}</span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* EXPLICACIÓN */}
            {(selectedOption !== null || timeExpired) && (
              <div className={clsx(`p-5 rounded-xl border-2 animate-in fade-in slide-in-from-bottom-2`, isCorrect ? 'bg-green-900/20 border-green-600/50 text-green-100' : 'bg-red-900/20 border-red-600/50 text-red-100')}>
                <div className="flex items-start gap-3">
                  {isCorrect ? <CheckCircle className="shrink-0 text-green-400 mt-0.5" size={24} /> : timeExpired ? <Timer className="shrink-0 text-red-400 mt-0.5" size={24} /> : <XCircle className="shrink-0 text-red-400 mt-0.5" size={24} />}
                  <div>
                    <h4 className="font-bold text-base mb-1">
                      {timeExpired ? '¡VIOLACIÓN DE 24 SEGUNDOS!' : isCorrect ? '¡Correcto! Mantienes la racha.' : 'Incorrecto. Licencia REVOCADA.'}
                    </h4>
                    <p className="text-sm leading-relaxed opacity-90 text-slate-200 border-l-2 border-white/20 pl-3 mt-2">
                      {question.explicacion}
                    </p>
                  </div>
                </div>
                
                <button onClick={() => loadQuestion(seenIds)} className={clsx(`mt-5 w-full py-3.5 font-bold rounded-xl transition-all flex items-center justify-center gap-2 shadow-lg active:scale-95`, isCorrect ? 'bg-green-600 hover:bg-green-500 text-white' : 'bg-slate-700 hover:bg-slate-600 text-white')}>
                  <RefreshCw size={18} className={loading ? "animate-spin" : ""} /> 
                  {isCorrect ? "Siguiente Jugada" : "Volver a Empezar"}
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="text-center text-slate-500 mt-20">
            <p>No se pudo cargar la jugada.</p>
            <button onClick={() => loadQuestion([])} className="text-orange-400 underline mt-2 font-bold">Reintentar</button>
          </div>
        )}
      </div>

      {/* MODAL PARA INICIALES (¡AÑADIDO!) */}
      {promptInitials && (
        <div className="absolute inset-0 z-50 flex items-center justify-center p-6 bg-black/70 backdrop-blur-sm">
          <div className="bg-white p-6 rounded-xl shadow-2xl text-slate-900 w-full max-w-xs animate-in zoom-in-95 duration-300">
            <h3 className="text-xl font-black mb-2 text-orange-600">¡Nuevo Récord!</h3>
            <p className="text-sm mb-4">Guardaste una racha de **{streak}** aciertos.</p>
            <input
              type="text"
              placeholder="Tus Iniciales (Máx 3)"
              maxLength={3}
              autoFocus
              onKeyDown={(e) => {
                if (e.key === 'Enter' && e.currentTarget.value.trim().length > 0) {
                  saveHighScore(streak, e.currentTarget.value);
                  setPromptInitials(false);
                  setStreak(0); 
                  localStorage.setItem('fiba_streak', '0');
                }
              }}
              className="w-full bg-slate-100 p-3 rounded-lg border border-slate-300 uppercase font-bold text-center"
            />
            <button
              onClick={() => {
                setPromptInitials(false);
                setStreak(0);
                localStorage.setItem('fiba_streak', '0');
              }}
              className="mt-4 w-full py-2 text-sm font-semibold text-slate-500 hover:text-red-500"
            >
              Cancelar y Reiniciar
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default TriviaView;