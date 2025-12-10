import React, { useState, useEffect } from 'react';
import { Play, Lock, CheckCircle2, Clock, BookOpen, X, ExternalLink, Award, FileText, StickyNote, AlertTriangle, GraduationCap, BrainCircuit, Briefcase, Hand, FileDown, ClipboardList, Link as LinkIcon, Send, ShieldCheck, KeyRound } from 'lucide-react';
import { LearningUnit, ViewState } from '../types';
import clsx from 'clsx';

interface ClassroomViewProps {
  onNavigate?: (view: ViewState) => void;
}

// 🔒 CLAVE DE ACCESO MAESTRA
const ACCESS_CODE = "CJOBA2025"; // ¡Cambia esto por la clave que tú quieras!

// ... (El SYLLABUS se mantiene igual que antes, no lo repito para ahorrar espacio pero está ahí) ...
// --- CURRÍCULO DE FORMACIÓN OFICIAL (TOTAL: 7 Unidades) ---
const SYLLABUS: LearningUnit[] = [
  // ==========================================
  // MÓDULO 1: FUNDAMENTOS Y FILOSOFÍA
  // ==========================================
  {
    id: 'mech-read-1',
    title: 'MASTER CLASS: El Árbitro Moderno y la Filosofía FIBA',
    type: 'article',
    duration: '50 min lectura',
    category: 'Módulo 1: Fundamentos y Filosofía',
    pdfUrl: 'https://www.canva.com/design/DAG6Rk_dqbA/97MiafkEl3b6X9CBJZo43g/view?utm_content=DAG6Rk_dqbA&utm_campaign=designshare&utm_medium=link2&utm_source=uniquelinks&utlId=h1e9f8c35c1', 
    isLocked: false
  },
  {
    id: 'gen-vid-1',
    title: 'CLASE 1: Reglas Básicas y Administración',
    type: 'video',
    duration: '01:06:00', 
    category: 'Módulo 1: Fundamentos y Filosofía',
    thumbnail: 'https://img.youtube.com/vi/llBtCCcvJqU/hqdefault.jpg',
    youtubeId: 'llBtCCcvJqU', // Curso AAAB La Pampa Clase 1
    isLocked: false
  },

  // ==========================================
  // MÓDULO 2: GESTIÓN Y PREPARACIÓN
  // ==========================================
  {
    id: 'prep-masterclass',
    title: 'MASTER CLASS: Dominando el Pre-Game',
    type: 'article',
    duration: '50 min lectura',
    category: 'Módulo 2: Gestión y Preparación',
    pdfUrl: 'https://www.canva.com/design/DAG6SUYX5Xo/ohAgcJ9ayO1ezmGeXHeJ5A/view?utm_content=DAG6SUYX5Xo&utm_campaign=designshare&utm_medium=link2&utm_source=uniquelinks&utlId=he944586ad8',
    isLocked: false
  },
  {
    id: 'man-vid-2',
    title: 'CLASE 2: Gestión de Partido y Situaciones',
    type: 'video',
    duration: '01:41:00',
    category: 'Módulo 2: Gestión y Preparación',
    thumbnail: 'https://img.youtube.com/vi/BhpT5RWYo7s/hqdefault.jpg',
    youtubeId: 'BhpT5RWYo7s', // Curso AAAB La Pampa Clase 2
    isLocked: false
  },
  {
    id: 'task-crew-chief',
    title: 'TAREA FINAL: El Desafío del Crew Chief',
    type: 'article',
    duration: '60 min actividad',
    category: 'Módulo 2: Gestión y Preparación',
    textContent: `
      <h2 style="color: #ea580c; text-transform: uppercase; border-bottom: 2px solid #ea580c; padding-bottom: 10px; margin-bottom: 20px;">TAREA PRÁCTICA FINAL: "El Desafío del Crew Chief"</h2>
      
      <div style="background-color: #f0fdf4; padding: 15px; border-radius: 6px; border-left: 4px solid #16a34a; margin-bottom: 20px;">
        <strong>OBJETIVO DE LA ACTIVIDAD:</strong><br>
        Demostrar la capacidad de sintetizar la preparación táctica (scouting) y transformarla en un plan de partido claro, conciso y ejecutable, asumiendo el rol de liderazgo como Crew Chief en una simulación realista de charla pre-partido.
      </div>

      <h3>INSTRUCCIONES PARA EL ESTUDIANTE</h3>
      <p>Esta es una actividad individual que consta de tres pasos, pero que culmina en un único entregable (video).</p>

      <h4>PASO 1: Selección y Scouting (Investigación)</h4>
      <p>Elige un partido reciente (de la última temporada) de alto nivel (Euroliga, ACB, NBA, o Torneo Internacional FIBA) del cual tengas acceso a estadísticas y, idealmente, hayas visto o puedas ver resúmenes extendidos.</p>
      <p><strong>Tu misión:</strong> Realiza un "scouting arbitral" rápido pero profundo de ese partido específico, como si te hubieran asignado para dirigirlo mañana. Debes identificar:</p>
      <ul>
        <li><strong>El Contexto:</strong> ¿Qué se jugaban? (Ej. Playoffs, evitar descenso, rivalidad histórica, partido de trámite).</li>
        <li><strong>Estilos de Juego:</strong> ¿Equipos físicos? ¿Equipos rápidos de transición? ¿Dependientes del tiro exterior o del poste bajo?</li>
        <li><strong>Jugadores Clave (Key Players):</strong> Identifica 2-3 jugadores por equipo que requieran atención especial (la estrella, el tirador, el jugador conflictivo/físico).</li>
        <li><strong>Entrenadores:</strong> ¿Cuál es su comportamiento habitual hacia los árbitros?</li>
      </ul>

      <h4>PASO 2: Preparación de la Agenda</h4>
      <p>Basándote en tu scouting, prepara mentalmente o en notas los puntos clave que debes comunicar a tus compañeros (Umpire 1 y Umpire 2) en el vestuario. Utiliza la estructura de la "Checklist de Vestuario" vista en el módulo.</p>

      <h4>PASO 3: La Grabación (Simulación de Role-Play)</h4>
      <p>Graba un video tuyo de mínimo 5 y máximo 10 minutos.</p>
      <ul>
        <li><strong>Tu Rol:</strong> Eres el Crew Chief (Árbitro Principal).</li>
        <li><strong>El Escenario:</strong> Estás en el vestuario, faltando 60 minutos para el salto inicial. Estás hablando directamente a la cámara como si fueran tus dos compañeros de equipo.</li>
        <li><strong>El Contenido:</strong> Debes dirigir la charla pre-partido. No se trata de contar historias, sino de preparar tácticamente el juego que has elegido.</li>
      </ul>

      <div style="border: 1px dashed #cbd5e1; padding: 15px; border-radius: 8px; background-color: #fff; margin: 20px 0;">
        <strong>TU VIDEO DEBE CUBRIR OBLIGATORIAMENTE ESTOS 4 PUNTOS:</strong>
        <ol style="margin-top: 10px;">
          <li><strong>Contexto y Scouting:</strong> "Compañeros, hoy tenemos un partido difícil porque..." (Explica brevemente el contexto y los 2-3 jugadores clave que identificaste y cómo vamos a gestionarlos).</li>
          <li><strong>Criterio de Contacto (La Línea de la Noche):</strong> Define qué nivel de físico vamos a permitir hoy. (Ej. "Hoy el equipo A va a presionar mucho el balón, tolerancia cero al uso ilegal de manos en el perímetro desde el minuto 1").</li>
          <li><strong>Mecánica y Zonas de Responsabilidad:</strong> Recordatorio breve sobre confiar en las zonas primarias. ¿Habrá alguna situación especial de rotación por el estilo de juego de los equipos?</li>
          <li><strong>Situaciones Especiales / Gestión:</strong> Protocolo de final de partido, uso de IRS o manejo de un entrenador específico si es necesario.</li>
        </ol>
      </div>

      <h3>ENTREGABLE</h3>
      <p>Sube tu video a una plataforma (YouTube, Vimeo, Drive) y pega el enlace en el campo de abajo para su evaluación.</p>

      <div style="margin-top: 20px; padding: 15px; background-color: #fff7ed; border-radius: 8px;">
        <strong>CRITERIOS DE EVALUACIÓN:</strong><br>
        Se evaluará la profundidad del scouting, el enfoque táctico (línea de la noche), el liderazgo en la comunicación (tono, seguridad) y la estructura/claridad de la charla.
      </div>
    `,
    isLocked: false
  },

  // ==========================================
  // MÓDULO 3: COGNICIÓN Y CRITERIO
  // ==========================================
  {
    id: 'psy-masterclass',
    title: 'MASTER CLASS: Arquitectura Cognitiva del Árbitro',
    type: 'article',
    duration: '60 min lectura',
    category: 'Módulo 3: Cognición y Criterio',
    pdfUrl: 'https://www.canva.com/design/DAG6SjsJw9o/pGVg8OVbzUgk9BEc6WNiRw/view?utm_content=DAG6SjsJw9o&utm_campaign=designshare&utm_medium=link2&utm_source=uniquelinks&utlId=hed46d2a9b0',
    isLocked: false
  },
  {
    id: 'gen-vid-3',
    title: 'CLASE 3: Acción de Tiro y Control de Balón',
    type: 'video',
    duration: '01:04:00',
    category: 'Módulo 3: Cognición y Criterio',
    thumbnail: 'https://img.youtube.com/vi/Zp4BEp4y4oU/hqdefault.jpg',
    youtubeId: 'Zp4BEp4y4oU', // Curso AAAB La Pampa Clase 3
    isLocked: false
  }
];


const ClassroomView: React.FC<ClassroomViewProps> = ({ onNavigate }) => {
  // ESTADOS DE LA VISTA
  const [selectedUnit, setSelectedUnit] = useState<LearningUnit | null>(null);
  const [activeTab, setActiveTab] = useState<'all' | 'Módulo 1: Fundamentos y Filosofía' | 'Módulo 2: Gestión y Preparación' | 'Módulo 3: Cognición y Criterio'>('all');
  const [videoError, setVideoError] = useState(false);
  const [submissionLink, setSubmissionLink] = useState('');
  const [completedIds, setCompletedIds] = useState<string[]>([]);

  // 🔐 ESTADO DE ACCESO (NUEVO)
  const [isAccessGranted, setIsAccessGranted] = useState(false);
  const [inputCode, setInputCode] = useState('');
  const [accessError, setAccessError] = useState(false);

  // EFECTO DE INICIO: Comprobar si ya tiene acceso guardado
  useEffect(() => {
    const hasAccess = localStorage.getItem('fiba_pro_access') === 'true';
    if (hasAccess) {
      setIsAccessGranted(true);
    }
    
    const saved = localStorage.getItem('fiba_completed_units');
    if (saved) setCompletedIds(JSON.parse(saved));
  }, []);

  // LÓGICA DE DESBLOQUEO
  const handleUnlock = () => {
    if (inputCode.toUpperCase() === ACCESS_CODE) {
      localStorage.setItem('fiba_pro_access', 'true');
      setIsAccessGranted(true);
      setAccessError(false);
    } else {
      setAccessError(true);
    }
  };

  // LÓGICA DE TAREAS
  useEffect(() => {
    setVideoError(false);
    setSubmissionLink('');
  }, [selectedUnit]);

  const modules: { [key: string]: LearningUnit[] } = SYLLABUS.reduce((acc, unit) => {
    const category = unit.category;
    if (!acc[category]) acc[category] = [];
    acc[category].push(unit);
    return acc;
  }, {} as { [key: string]: LearningUnit[] });

  const unlockableUnits = SYLLABUS.filter(u => !u.isLocked);
  const progress = Math.round((completedIds.length / unlockableUnits.length) * 100);

  const handleMarkComplete = (id: string) => {
    if (id.includes('task')) {
        if (!submissionLink.trim()) {
            alert("⚠️ Debes ingresar el enlace de tu video para entregar la tarea.");
            return;
        }
        alert(`✅ Tarea enviada correctamente para evaluación.\nEnlace: ${submissionLink}`);
    }

    if (!completedIds.includes(id)) {
      const newCompleted = [...completedIds, id];
      setCompletedIds(newCompleted);
      localStorage.setItem('fiba_completed_units', JSON.stringify(newCompleted));
    }
    setSelectedUnit(null);
  };

  // 🔐 PANTALLA DE BLOQUEO (SI NO TIENE ACCESO)
  if (!isAccessGranted) {
    return (
      <div className="flex flex-col h-full bg-slate-900 relative items-center justify-center p-6 text-center">
        <div className="absolute inset-0 bg-gradient-to-b from-orange-600/10 to-slate-900 pointer-events-none"></div>
        
        <div className="bg-slate-800/80 backdrop-blur-lg p-8 rounded-2xl border border-slate-700 shadow-2xl max-w-sm w-full relative z-10 animate-in zoom-in-95 duration-500">
          <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-6 shadow-orange-500/20 shadow-lg">
            <Lock size={32} className="text-orange-600" />
          </div>
          
          <h2 className="text-2xl font-black text-white mb-2">ZONA PRO</h2>
          <p className="text-slate-400 text-sm mb-6">
            El Aula Virtual es exclusiva para árbitros certificados. Ingresa tu código de acceso para continuar.
          </p>

          <div className="relative mb-4">
            <KeyRound className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
            <input 
              type="text" 
              placeholder="CÓDIGO DE ACCESO" 
              className={clsx(
                "w-full bg-slate-900 text-white pl-10 pr-4 py-3 rounded-xl border outline-none transition-all font-mono text-center tracking-widest uppercase",
                accessError ? "border-red-500 focus:border-red-500" : "border-slate-600 focus:border-orange-500"
              )}
              value={inputCode}
              onChange={(e) => setInputCode(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleUnlock()}
            />
          </div>

          {accessError && (
            <p className="text-red-500 text-xs font-bold mb-4 animate-bounce">
              ⚠️ Código incorrecto. Intenta de nuevo.
            </p>
          )}

          <button 
            onClick={handleUnlock}
            className="w-full bg-gradient-to-r from-orange-600 to-red-600 text-white font-bold py-3 rounded-xl hover:from-orange-500 hover:to-red-500 transition-all active:scale-95 shadow-lg"
          >
            DESBLOQUEAR AULA
          </button>
          
          <p className="text-[10px] text-slate-600 mt-6">
            Solicita tu acceso a la administración de CJOBA.
          </p>
        </div>
      </div>
    );
  }

  // --- VISTA DEL AULA (SI TIENE ACCESO) ---
  return (
    <div className="flex flex-col h-full bg-slate-50 relative">
      
      {/* Header con Progreso */}
      <div className="bg-slate-900 px-6 pt-8 pb-16 relative overflow-hidden shrink-0">
        <div className="absolute top-0 right-0 w-64 h-64 bg-orange-600/20 rounded-full blur-[80px] pointer-events-none -translate-y-1/2 translate-x-1/2"></div>
        <div className="relative z-10">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h1 className="text-2xl font-black text-white tracking-tight">ACADEMIA</h1>
              <p className="text-orange-400 text-xs font-bold uppercase tracking-widest flex items-center gap-1">
                <ShieldCheck size={12} /> ACCESO PRO VERIFICADO
              </p>
            </div>
            <div className="bg-white/10 backdrop-blur-md px-3 py-1 rounded-full border border-white/10">
               <span className="text-xs text-white font-medium">Nivel 1</span>
            </div>
          </div>

          <div className="bg-slate-800/50 rounded-xl p-3 border border-white/10">
            <div className="flex justify-between text-xs text-slate-300 mb-2">
              <span>Progreso del Certificado</span>
              <span className={clsx("font-bold", progress === 100 ? "text-green-400" : "text-white")}>{progress}%</span>
            </div>
            <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
              <div className={clsx("h-full transition-all duration-1000 ease-out", progress === 100 ? "bg-green-500" : "bg-gradient-to-r from-orange-500 to-orange-400")} style={{ width: `${progress}%` }}></div>
            </div>
          </div>
        </div>
      </div>

      {/* Contenido Principal */}
      <div className="flex-1 bg-slate-50 -mt-6 rounded-t-3xl relative z-20 flex flex-col overflow-hidden">
        
        {/* Filtros */}
        <div className="flex px-6 pt-6 pb-2 gap-4 overflow-x-auto no-scrollbar shrink-0">
          <button onClick={() => setActiveTab('all')} className={clsx("whitespace-nowrap pb-2 text-sm font-bold border-b-2 transition-colors", activeTab === 'all' ? "text-orange-600 border-orange-600" : "text-slate-400 border-transparent")}>Todos</button>
          <button onClick={() => setActiveTab('Módulo 1: Fundamentos y Filosofía')} className={clsx("whitespace-nowrap pb-2 text-sm font-bold border-b-2 transition-colors", activeTab === 'Módulo 1: Fundamentos y Filosofía' ? "text-orange-600 border-orange-600" : "text-slate-400 border-transparent")}>Mód. 1</button>
          <button onClick={() => setActiveTab('Módulo 2: Gestión y Preparación')} className={clsx("whitespace-nowrap pb-2 text-sm font-bold border-b-2 transition-colors", activeTab === 'Módulo 2: Gestión y Preparación' ? "text-orange-600 border-orange-600" : "text-slate-400 border-transparent")}>Mód. 2</button>
          <button onClick={() => setActiveTab('Módulo 3: Cognición y Criterio')} className={clsx("whitespace-nowrap pb-2 text-sm font-bold border-b-2 transition-colors", activeTab === 'Módulo 3: Cognición y Criterio' ? "text-orange-600 border-orange-600" : "text-slate-400 border-transparent")}>Mód. 3</button>
        </div>

        {/* Lista de Unidades */}
        <div className="flex-1 overflow-y-auto p-4 space-y-6 pb-24">
          
          {/* PANEL DE HERRAMIENTAS */}
          <div className="grid grid-cols-2 gap-3 mb-2">
             <div 
                onClick={() => onNavigate && onNavigate(ViewState.SIGNALS)}
                className="bg-white rounded-xl p-3 shadow-sm border border-slate-100 flex flex-col items-center justify-center text-center cursor-pointer active:scale-[0.98] group"
             >
                <div className="bg-cyan-100 p-2 rounded-full mb-2 group-hover:bg-cyan-200 transition-colors">
                    <Hand size={20} className="text-cyan-600" />
                </div>
                <span className="text-xs font-bold text-slate-700 leading-tight">Guía Visual de Señales</span>
             </div>

             <div 
                onClick={() => {
                    if (progress >= 100 && onNavigate) {
                        onNavigate(ViewState.EXAM);
                    }
                }}
                className={clsx(
                    "rounded-xl p-3 shadow-sm border flex flex-col items-center justify-center text-center transition-all",
                    progress >= 100 
                        ? "bg-gradient-to-br from-green-600 to-emerald-600 text-white cursor-pointer active:scale-[0.98] shadow-green-500/30" 
                        : "bg-slate-100 text-slate-400 border-slate-200 opacity-80 cursor-not-allowed"
                )}
             >
                <div className={clsx("p-2 rounded-full mb-2", progress >= 100 ? "bg-white/20" : "bg-slate-200")}>
                    <Award size={20} className={progress >= 100 ? "text-white" : "text-slate-400"} />
                </div>
                <span className="text-xs font-bold leading-tight">Examen de Certificación</span>
             </div>
          </div>

          {/* Módulos */}
          {Object.keys(modules).map(moduleTitle => {
              if (activeTab !== 'all' && activeTab !== moduleTitle) return null;

              return (
                  <div key={moduleTitle} className="space-y-3">
                      <h3 className="text-lg font-black text-slate-800 uppercase tracking-wide border-b border-orange-200 pb-1 mt-4 flex items-center gap-2">
                         <GraduationCap size={18} className="text-orange-600" /> {moduleTitle}
                      </h3>
                      {modules[moduleTitle].map((unit) => {
                          const isCompleted = completedIds.includes(unit.id);
                          const isMasterClass = unit.id.includes('masterclass') || unit.id.includes('read');
                          const isTask = unit.id.includes('task');
                          
                          return (
                              <div 
                              key={unit.id}
                              onClick={() => !unit.isLocked && setSelectedUnit(unit)}
                              className={clsx(
                                  "group bg-white rounded-xl p-3 shadow-sm border flex gap-4 transition-all relative overflow-hidden",
                                  unit.isLocked ? "opacity-70 grayscale cursor-not-allowed border-slate-100" : "hover:shadow-md cursor-pointer active:scale-[0.98]",
                                  isCompleted ? "border-green-200 bg-green-50/30" : isMasterClass ? "border-orange-200 bg-orange-50/20" : isTask ? "border-blue-200 bg-blue-50/20" : "border-slate-100"
                              )}
                              >
                              <div className={clsx(
                                  "w-20 shrink-0 rounded-lg flex items-center justify-center relative overflow-hidden",
                                  unit.type === 'video' ? "bg-slate-900" : isMasterClass ? "bg-orange-600" : isTask ? "bg-blue-600" : "bg-orange-100"
                              )}>
                                  {unit.type === 'video' && unit.thumbnail && (
                                      <img src={unit.thumbnail} alt={unit.title} className="absolute inset-0 w-full h-full object-cover opacity-60" />
                                  )}
                                  
                                  <div className="relative z-10">
                                      {unit.isLocked ? <Lock size={20} className="text-slate-400" /> : 
                                       unit.type === 'video' ? <Play size={24} className="text-white" /> : 
                                       isMasterClass ? 
                                          (unit.id.includes('prep') ? <Briefcase size={24} className="text-white" /> : <BrainCircuit size={24} className="text-white" />) 
                                       : isTask ? <ClipboardList size={24} className="text-white" /> : <FileText size={24} className="text-orange-600" />}
                                  </div>
                              </div>

                              <div className="flex-1 flex flex-col justify-center py-1">
                                  <div className="flex justify-between items-start">
                                      <span className={clsx(
                                          "text-[10px] font-bold uppercase tracking-wider mb-1",
                                          isMasterClass ? "text-orange-700" : isTask ? "text-blue-700" : "text-orange-600"
                                      )}>
                                          {unit.type === 'video' ? 'Clase en Video' : isMasterClass ? 'Master Class PDF' : isTask ? 'Tarea Práctica' : 'Lectura Técnica'}
                                      </span>
                                      {unit.isLocked && <span className="text-[8px] bg-slate-100 text-slate-500 px-1.5 py-0.5 rounded font-bold border border-slate-200">PRO</span>}
                                  </div>
                                  <h3 className="text-sm font-bold text-slate-800 leading-tight mb-2 line-clamp-2">
                                      {unit.title}
                                  </h3>
                                  <div className="flex items-center gap-3 text-xs text-slate-400 mt-auto">
                                      {isCompleted ? (
                                          <span className="flex items-center gap-1 text-green-600 font-bold"><CheckCircle2 size={12} /> Completado</span>
                                      ) : (
                                          <span className="flex items-center gap-1"><Clock size={12} /> {unit.duration}</span>
                                      )}
                                  </div>
                              </div>
                              </div>
                          );
                      })}
                  </div>
              );
          })}
        </div>
      </div>

      {/* MODAL: VISOR DE CONTENIDO */}
      {selectedUnit && (
        <div className="absolute inset-0 z-50 bg-slate-900 flex flex-col animate-in slide-in-from-bottom duration-300">
          <div className="flex items-center justify-between p-4 border-b border-white/10 bg-slate-900/50 backdrop-blur-md sticky top-0 z-50">
             <h2 className="text-white font-bold text-sm truncate pr-4">{selectedUnit.title}</h2>
             <button onClick={() => setSelectedUnit(null)} className="p-2 bg-white/10 text-white rounded-full hover:bg-white/20 shrink-0">
                <X size={20} />
             </button>
          </div>

          <div className="flex-1 overflow-y-auto bg-slate-900 relative flex flex-col items-center">
             {selectedUnit.type === 'video' ? (
                 <div className="w-full min-h-full flex items-center justify-center bg-black relative">
                    {!videoError ? (
                        <iframe 
                            width="100%" height="100%" 
                            src={`https://www.youtube.com/embed/${selectedUnit.youtubeId}?autoplay=1&rel=0`} 
                            title={selectedUnit.title}
                            frameBorder="0" 
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                            allowFullScreen
                            className="aspect-video w-full max-w-4xl max-h-[50vh] z-10"
                            onError={() => setVideoError(true)}
                        ></iframe>
                    ) : (
                        <div className="flex flex-col items-center justify-center p-8 text-center">
                            <AlertTriangle className="text-yellow-500 mb-4" size={48} />
                            <p className="text-white font-bold mb-2">No se puede reproducir aquí</p>
                            <a 
                               href={`https://www.youtube.com/watch?v=${selectedUnit.youtubeId}`} 
                               target="_blank" 
                               rel="noopener noreferrer"
                               className="bg-red-600 text-white px-6 py-3 rounded-lg font-bold flex items-center gap-2 hover:bg-red-700 transition-colors"
                            >
                                <ExternalLink size={20} /> Ver directamente en YouTube
                            </a>
                        </div>
                    )}
                 </div>
             ) : selectedUnit.pdfUrl ? (
                 <div className="p-8 max-w-sm w-full text-center my-auto">
                    <div className="bg-orange-100 p-6 rounded-full inline-flex mb-6 ring-8 ring-orange-500/20">
                        <FileText size={64} className="text-orange-600" />
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-2">Documento Oficial</h3>
                    <p className="text-slate-400 mb-8 text-sm">
                        Este módulo contiene una presentación de alta calidad. Haz clic abajo para abrirla en el visor oficial.
                    </p>
                    <a 
                        href={selectedUnit.pdfUrl} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="w-full bg-white text-orange-600 font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition-all hover:bg-orange-50 shadow-xl mb-4 animate-pulse"
                    >
                        <FileDown size={20} /> ABRIR DOCUMENTO
                    </a>
                    <p className="text-xs text-slate-500">Recuerda marcar como completado al regresar.</p>
                 </div>
             ) : (
                 <div className="p-6 max-w-2xl mx-auto w-full">
                    <div className="bg-white text-slate-900 p-6 rounded-xl shadow-xl">
                        <div className="flex items-center gap-2 mb-6 border-b border-slate-100 pb-4">
                            {selectedUnit.id.includes('task') ? <ClipboardList className="text-blue-600" /> : <StickyNote className="text-orange-600" />}
                            <span className={clsx("text-xs font-bold uppercase", selectedUnit.id.includes('task') ? "text-blue-600" : "text-slate-400")}>
                                {selectedUnit.id.includes('task') ? 'Tarea Práctica' : 'Material de Estudio'}
                            </span>
                        </div>
                        <div 
                            className="prose prose-sm prose-orange max-w-none text-slate-700 leading-relaxed"
                            dangerouslySetInnerHTML={{ __html: selectedUnit.textContent || '' }}
                        />

                        {selectedUnit.id.includes('task') && !completedIds.includes(selectedUnit.id) && (
                            <div className="mt-8 bg-slate-50 p-5 rounded-xl border border-blue-100">
                                <h4 className="text-sm font-bold text-blue-800 mb-2 flex items-center gap-2">
                                    <Send size={16} /> Entrega tu Tarea
                                </h4>
                                <p className="text-xs text-slate-500 mb-3">
                                    Sube tu video a YouTube/Vimeo y pega el enlace aquí para completar el módulo.
                                </p>
                                <div className="relative">
                                    <LinkIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                                    <input 
                                        type="text" 
                                        placeholder="https://youtube.com/watch?v=..." 
                                        className="w-full pl-9 pr-4 py-3 bg-white border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-800"
                                        value={submissionLink}
                                        onChange={(e) => setSubmissionLink(e.target.value)}
                                    />
                                </div>
                            </div>
                        )}

                    </div>
                 </div>
             )}
          </div>
          
          <div className="p-4 border-t border-white/10 bg-slate-900">
             <button 
                onClick={() => handleMarkComplete(selectedUnit.id)} 
                className={clsx(
                    "w-full font-bold py-3.5 rounded-xl flex items-center justify-center gap-2 transition-all active:scale-95 shadow-lg",
                    completedIds.includes(selectedUnit.id) 
                        ? "bg-green-600 hover:bg-green-500 text-white shadow-green-900/20" 
                        : selectedUnit.id.includes('task') 
                            ? "bg-blue-600 hover:bg-blue-500 text-white shadow-blue-900/20"
                            : "bg-green-600 hover:bg-green-500 text-white shadow-green-900/20"
                )}
             >
                {selectedUnit.id.includes('task') && !completedIds.includes(selectedUnit.id) ? <Send size={20} /> : <CheckCircle2 size={20} />}
                {completedIds.includes(selectedUnit.id) ? "Completado" : selectedUnit.id.includes('task') ? "Enviar Tarea y Completar" : "Marcar como Completado"}
             </button>
          </div>
        </div>
      )}

    </div>
  );
};

export default ClassroomView;