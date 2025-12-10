import React, { useState, useEffect } from 'react';
import { CheckCircle2, XCircle, Award, FileCheck, ArrowRight, Download, RefreshCcw, AlertCircle, Lock, Trophy, BookOpen, Timer, AlertTriangle } from 'lucide-react';
import { jsPDF } from 'jspdf';
import clsx from 'clsx';
import { ExamQuestion } from '../types';

// --- CONFIGURACIÓN DE REQUISITOS ---
const MIN_SCORE_PERCENT = 80; // 80% para aprobar (24/30)
const MIN_TRIVIA_STREAK = 50; // Nivel Leyenda requerido
const TOTAL_CLASSROOM_UNITS = 7; // 👈 AJUSTADO: 7 Unidades reales en el Aula

// --- BANCO DE PREGUNTAS (100 PREGUNTAS OFICIALES FIBA) ---
const FULL_QUESTION_BANK: ExamQuestion[] = [
  // --- BLOQUE 1: VIOLACIONES (20) ---
  { id: 1, text: "¿Cuándo finaliza un regate?", options: ["Al tocar el suelo", "Al tocar con ambas manos o descansar el balón", "Tras 3 pasos", "Al ser tocado por un defensa"], correctAnswer: 1 },
  { id: 2, text: "Jugador A1 rueda el balón por el suelo para no gastar el regate. ¿Es legal?", options: ["Sí", "No, es violación", "Solo en pista trasera", "Depende de la distancia"], correctAnswer: 0 },
  { id: 3, text: "Jugador A1 está en la zona restringida 2.9 segundos, recibe el balón y tira. ¿3 segundos?", options: ["Sí, inmediatamente", "No, se permite si hay tiro", "Solo si falla", "Depende del árbitro"], correctAnswer: 1 },
  { id: 4, text: "El balón vuelve a pista trasera si...", options: ["Toca la línea central", "Toca el campo trasero", "Lo toca un jugador con parte de su cuerpo en trasera", "Todas las anteriores"], correctAnswer: 3 },
  { id: 5, text: "A1 toca el balón con el pie intencionadamente.", options: ["Juego sigue", "Violación de pie", "Falta técnica", "Salto"], correctAnswer: 1 },
  { id: 6, text: "A1 salta con balón desde pista delantera, y cae en pista trasera con el balón. ¿Violación?", options: ["Sí, campo atrás", "No, es legal", "Solo si bota", "Depende si tenía control"], correctAnswer: 0 },
  { id: 7, text: "A1 toca el balón con el puño cerrado.", options: ["Legal", "Violación", "Falta", "Salto"], correctAnswer: 1 },
  { id: 8, text: "Saque de banda: A1 tarda 4.9 segundos en soltar el balón.", options: ["Violación", "Legal", "Advertencia", "Técnica"], correctAnswer: 1 },
  { id: 9, text: "Saque: A1 pisa la línea de banda mientras sostiene el balón.", options: ["Violación", "Legal", "Falta", "Repetir"], correctAnswer: 1 },
  { id: 10, text: "A1, tumbado en el suelo, rueda con el balón.", options: ["Legal", "Violación (Pasos)", "Falta", "Salto"], correctAnswer: 1 },
  { id: 11, text: "A1 cae al suelo sosteniendo el balón y resbala por el impulso.", options: ["Legal", "Violación (Pasos)", "Falta", "Salto"], correctAnswer: 0 },
  { id: 12, text: "A1 inicia regate levantando el pie de pivote antes de soltar el balón.", options: ["Legal", "Violación (Pasos)", "Legal en NBA", "Depende de la velocidad"], correctAnswer: 1 },
  { id: 13, text: "A1 levanta el pie de pivote para tirar a canasta.", options: ["Legal", "Violación", "Solo si salta", "Depende"], correctAnswer: 0 },
  { id: 14, text: "El balón se incrusta en el soporte de la canasta.", options: ["Violación", "Salto entre dos", "Juego sigue", "Técnica"], correctAnswer: 1 },
  { id: 15, text: "Goaltending: Tocar el tablero mientras el balón está en el aro.", options: ["Legal", "Interferencia (Vale canasta)", "Violación", "Técnica"], correctAnswer: 1 },
  { id: 16, text: "A1 pasa el balón a A2. El balón toca el aro y A3 coge el rebote. ¿Reloj de 24?", options: ["Continúa", "14 segundos", "24 segundos", "No se resetea"], correctAnswer: 1 },
  { id: 17, text: "Reloj de 24 suena, balón no toca aro, defensa controla claro.", options: ["Violación", "Juego continúa (Desestimar señal)", "Salto", "Saque defensa"], correctAnswer: 1 },
  { id: 18, text: "A1 bota, el balón toca el pie de B1 accidentalmente. ¿Se reinicia cuenta de 24?", options: ["Sí, a 14", "Sí, a 24", "No, la cuenta sigue", "Depende"], correctAnswer: 2 },
  { id: 19, text: "A1 defendido de cerca (menos de 1m) por 5 segundos sin botar.", options: ["Nada", "Violación 5 segundos (estrechamente marcado)", "Lucha", "Falta"], correctAnswer: 1 },
  { id: 20, text: "A1 toca el balón con el pie intencionadamente.", options: ["Juego sigue", "Violación de pie", "Falta técnica", "Salto"], correctAnswer: 1 },

  // --- BLOQUE 2: FALTAS (25) ---
  { id: 21, text: "Criterio C3 de Antideportiva (Transición). Clave:", options: ["Último hombre", "Contacto innecesario lateral/trasero", "Golpe fuerte", "Intención"], correctAnswer: 1 },
  { id: 22, text: "Doble falta requiere:", options: ["Mismo equipo", "Dos oponentes, faltas personales, casi al mismo tiempo", "Técnica y personal", "Diferentes jugadas"], correctAnswer: 1 },
  { id: 23, text: "Defensor salta vertical dentro de su cilindro. Atacante choca.", options: ["Falta defensor", "No falta (Verticalidad)", "Falta en ataque", "Salto"], correctAnswer: 1 },
  { id: 24, text: "Contacto leve para crear espacio ('Push off').", options: ["Legal", "Falta en ataque", "Técnica", "Advertencia"], correctAnswer: 1 },
  { id: 25, text: "¿Cuántas técnicas descalifican?", options: ["1", "2", "3", "5"], correctAnswer: 1 },
  { id: 26, text: "¿Cuántas antideportivas descalifican?", options: ["1", "2", "3", "5"], correctAnswer: 1 },
  { id: 27, text: "1 Técnica + 1 Antideportiva. ¿Descalificación?", options: ["Sí", "No", "Depende del árbitro", "Solo si son seguidas"], correctAnswer: 0 },
  { id: 28, text: "Falta técnica a entrenador 'B'. ¿Tiros?", options: ["1", "2", "1 y banda", "2 y banda"], correctAnswer: 0 },
  { id: 29, text: "Falta técnica a entrenador 'C' (Directa). ¿Sanción?", options: ["1 tiro", "2 tiros", "1 tiro y banda", "Descalificación"], correctAnswer: 0 },
  { id: 30, text: "Jugador A1 insulta al árbitro.", options: ["Antideportiva", "Técnica", "Descalificante", "Advertencia"], correctAnswer: 1 },
  { id: 31, text: "Jugador A1 golpea a B1 (Puñetazo).", options: ["Antideportiva", "Técnica", "Descalificante", "Personal"], correctAnswer: 2 },
  { id: 32, text: "Falta en acción de tiro de 3 puntos (no entra).", options: ["2 tiros", "3 tiros", "Banda", "1 tiro"], correctAnswer: 1 },
  { id: 33, text: "Falta en acción de tiro de 2 puntos (entra).", options: ["Vale + 1 tiro", "Vale + 2 tiros", "No vale", "Banda"], correctAnswer: 0 },
  { id: 34, text: "Falta antideportiva. Sanción:", options: ["1 tiro y banda", "2 tiros y banda", "2 tiros y rebote", "Banda"], correctAnswer: 1 },
  { id: 35, text: "Falta descalificante. Sanción:", options: ["2 tiros y banda", "1 tiro y banda", "2 tiros y rebote", "Salto"], correctAnswer: 0 },
  { id: 36, text: "Principio del Cilindro aplica a:", options: ["Solo defensa", "Solo ataque", "Ambos", "Nadie"], correctAnswer: 2 },
  { id: 37, text: "Defensor pone las manos sobre el atacante (Handchecking).", options: ["Legal si no empuja", "Falta si afecta RSBQ", "Siempre legal", "Advertencia"], correctAnswer: 1 },
  { id: 38, text: "Falta de A1 en ataque. ¿Tiros para B si está en bonus?", options: ["Sí", "No (Falta equipo control balón)", "1 y 1", "Depende"], correctAnswer: 1 },
  { id: 39, text: "Falta técnica antes del salto inicial.", options: ["No se pita", "Se administra, luego salto", "Se administra, saca el tirador", "Se anula"], correctAnswer: 1 },
  { id: 40, text: "Simulación (Flopping) sin contacto.", options: ["Falta personal", "Falta técnica (o advertencia previa)", "Antideportiva", "Legal"], correctAnswer: 1 },
  { id: 41, text: "A1 agarra del uniforme a B1.", options: ["Personal", "Antideportiva C1", "Técnica", "Legal"], correctAnswer: 1 },
  { id: 42, text: "Falta táctica en últimos 2 min del 4Q (Saque).", options: ["Personal", "Antideportiva C5", "Técnica", "Descalificante"], correctAnswer: 1 },
  { id: 43, text: "Bloqueo ciego en movimiento.", options: ["Legal", "Falta en ataque (Pantalla ilegal)", "Técnica", "Salto"], correctAnswer: 1 },
  { id: 44, text: "Defensor invade cilindro del tirador al aterrizar.", options: ["Falta personal (o antideportiva si es peligroso)", "Legal", "Técnica", "Violación"], correctAnswer: 0 },
  { id: 45, text: "¿Quién tira la técnica al banquillo?", options: ["Capitán", "Cualquier jugador en pista/banca", "Cualquier jugador", "El entrenador elige"], correctAnswer: 2 },

  // --- BLOQUE 3: ADMINISTRACIÓN Y REGLAS GENERALES (25) ---
  { id: 46, text: "Distancia máxima del sacador en saque de banda.", options: ["1 metro", "50 cm", "No hay límite", "2 metros"], correctAnswer: 0 },
  { id: 47, text: "¿Cuándo se puede conceder tiempo muerto?", options: ["Siempre", "Balón muerto y reloj parado", "Durante tiro libre", "Con balón vivo"], correctAnswer: 1 },
  { id: 48, text: "Duración de un tiempo muerto.", options: ["45s", "60s", "30s", "90s"], correctAnswer: 1 },
  { id: 49, text: "Intervalo entre cuartos (1º y 2º).", options: ["1 min", "2 min", "3 min", "5 min"], correctAnswer: 1 },
  { id: 50, text: "Intervalo de medio tiempo.", options: ["10 min", "15 min", "20 min", "12 min"], correctAnswer: 1 },
  { id: 51, text: "Jugadores mínimos para empezar partido.", options: ["4", "5", "3", "No importa"], correctAnswer: 1 },
  { id: 52, text: "Jugadores mínimos para continuar partido.", options: ["1", "2", "3", "4"], correctAnswer: 1 },
  { id: 53, text: "Capitán hace de entrenador si no hay.", options: ["Sí", "No", "Solo si es mayor", "Depende liga"], correctAnswer: 0 },
  { id: 54, text: "Error corregible: Tira A1 en lugar de A2. Anota.", options: ["Se cancelan y tira A2", "Valen", "Técnica", "Salto"], correctAnswer: 0 },
  { id: 55, text: "Tiempo para corregir error de reloj.", options: ["Hasta que el árbitro firme acta", "Solo en el cuarto", "Siguiente bola muerta", "Inmediato"], correctAnswer: 0 },
  { id: 56, text: "Challenge por falta no pitada.", options: ["Sí", "No", "Solo últimos 2 min", "Antideportiva"], correctAnswer: 1 },
  { id: 57, text: "Challenge exitoso. ¿Se devuelve?", options: ["Sí", "No", "Solo el primero", "Depende"], correctAnswer: 0 },
  { id: 58, text: "Jugador sangra. ¿Sustitución?", options: ["Sí, siempre", "Sí, salvo cura en TM", "No", "Depende"], correctAnswer: 1 },
  { id: 59, text: "Camiseta por fuera.", options: ["Legal", "Ordena meterla", "Técnica", "Nada"], correctAnswer: 1 },
  { id: 60, text: "Color del Taping en dedos.", options: ["Cualquiera", "Mismo color dominante", "Negro", "Blanco"], correctAnswer: 0 },
  { id: 61, text: "Número 00 y 0 en el mismo equipo.", options: ["Legal", "Ilegal", "Solo uno", "Depende"], correctAnswer: 0 },
  { id: 62, text: "Entrenador pide TM después de que balón está a disposición para 1er tiro libre.", options: ["Se concede", "No se concede", "Técnica", "Espera al 2do"], correctAnswer: 1 },
  { id: 63, text: "Final de partido con empate. ¿Tiros libres?", options: ["Si hay falta simultánea a bocina", "Nunca", "Solo técnicas", "Solo antideportivas"], correctAnswer: 0 },
  { id: 64, text: "Saque de posesión alterna (Flecha). A1 comete violación.", options: ["Saca B, A mantiene flecha", "Saca B, A pierde flecha", "Repetir", "Salto"], correctAnswer: 1 },
  { id: 65, text: "Balón se encaja entre aro y tablero.", options: ["Juego sigue", "Salto entre dos", "Técnica", "Saque defensa"], correctAnswer: 1 },
  { id: 66, text: "Golpe en la cabeza en acto de tiro (sin falta).", options: ["Juego sigue", "Parar juego inmediato (sospecha lesión)", "Esperar posesión", "Técnica"], correctAnswer: 1 },
  { id: 67, text: "Jugador con 5 faltas. ¿Puede sentarse en el banco?", options: ["Sí", "No, vestuario", "Solo si es capitán", "Depende"], correctAnswer: 0 },
  { id: 68, text: "Jugador descalificado. ¿Puede sentarse en el banco?", options: ["Sí", "No, vestuario o fuera del edificio", "Solo si no protestó", "Depende"], correctAnswer: 1 },
  { id: 69, text: "¿Quién firma el acta al final?", options: ["Anotador", "Principal (Crew Chief)", "Comisario", "Todos"], correctAnswer: 1 },
  { id: 70, text: "Protesta de partido. ¿Cuándo firma capitán?", options: ["Al final, en acta", "15 min después", "Al principio", "24h después"], correctAnswer: 0 },

  // --- BLOQUE 4: MECÁNICA 3PO Y PSICOLOGÍA (30) ---
  { id: 71, text: "Mecánica 3PO. Balón en esquina lado débil. ¿Responsable?", options: ["Lead", "Centre", "Trail", "Cualquiera"], correctAnswer: 0 },
  { id: 72, text: "Ubicación árbitros en tiempo muerto.", options: ["Centro", "Cerca de mesa", "Bajo aros", "Donde quieran"], correctAnswer: 1 },
  { id: 73, text: "Señal: Puño cerrado arriba.", options: ["Violación", "Falta", "Tiempo muerto", "Salto"], correctAnswer: 1 },
  { id: 74, text: "Señal: Palma abierta arriba.", options: ["Violación/Parar reloj", "Falta", "Puntos", "Cambio"], correctAnswer: 0 },
  { id: 75, text: "Señal: Rotación de puños.", options: ["Pasos", "Dobles", "Falta", "Cambio"], correctAnswer: 0 },
  { id: 76, text: "Señal: Movimiento de tijera con brazos.", options: ["Anular canasta", "Técnica", "Antideportiva", "Falta"], correctAnswer: 0 },
  { id: 77, text: "Rotación en 3PO. ¿Quién inicia?", options: ["Lead", "Trail", "Centre", "Mesa"], correctAnswer: 0 },
  { id: 78, text: "Responsabilidad línea de fondo.", options: ["Lead", "Trail", "Centre", "Nadie"], correctAnswer: 0 },
  { id: 79, text: "Responsabilidad línea lateral (mesa) en pista delantera.", options: ["Trail", "Lead", "Centre", "Comisario"], correctAnswer: 0 },
  { id: 80, text: "Tiro de 3 puntos. Trail levanta brazo. ¿Qué hace Centre?", options: ["Nada", "Levanta brazo también (Dual coverage)", "Mira los pies", "Corre"], correctAnswer: 1 },
  { id: 81, text: "Switch en faltas. ¿Quién va a la mesa?", options: ["El que pita", "El más cercano", "El Crew Chief", "Cualquiera"], correctAnswer: 0 },
  { id: 82, text: "Comunicación con entrenadores. Regla clave:", options: ["Nunca hablar", "Escucha activa y respuestas cortas", "Gritar más fuerte", "Ignorar"], correctAnswer: 1 },
  { id: 83, text: "Lenguaje corporal al pitar.", options: ["Dudoso", "Sharp (Nítido/Fuerte)", "Agresivo", "Pasivo"], correctAnswer: 1 },
  { id: 84, text: "Gestión del error. Técnica del...", options: ["Flush (Tirar cadena)", "Repasar mentalmente", "Compensar", "Pedir perdón"], correctAnswer: 0 },
  { id: 85, text: "Pitar corriendo.", options: ["Recomendado", "Prohibido (Stop and call)", "A veces", "Solo en transición"], correctAnswer: 1 },
  { id: 86, text: "RSBQ significa:", options: ["Run, Shoot, Ball, Quick", "Rhythm, Speed, Balance, Quickness", "Ref, Stop, Basket, Quit", "Ninguna"], correctAnswer: 1 },
  { id: 87, text: "Eye Contact. ¿Cuándo?", options: ["Nunca", "En cada bola muerta", "Solo al final", "En el descanso"], correctAnswer: 1 },
  { id: 88, text: "Llegada al pabellón. Mínimo:", options: ["15 min", "30 min", "60-90 min", "Cuando empiece"], correctAnswer: 2 },
  { id: 89, text: "Pre-Game conference. ¿Importante?", options: ["No", "Vital para unificar criterio", "Solo para novatos", "Opcional"], correctAnswer: 1 },
  { id: 90, text: "Revisar equipamiento (redes, reloj) es tarea de:", options: ["Árbitros", "Entrenadores", "Público", "Nadie"], correctAnswer: 0 },
  { id: 91, text: "¿Quién administra el salto inicial?", options: ["Crew Chief", "Umpire 1", "Umpire 2", "Mesa"], correctAnswer: 0 },
  { id: 92, text: "Posición en himnos/presentación.", options: ["Sentados", "De pie frente a mesa", "Calentando", "En vestuario"], correctAnswer: 1 },
  { id: 93, text: "Señalización de número. ¿Manos?", options: ["Una mano", "Dos manos (decenas y unidades)", "Con los dedos", "Verbal"], correctAnswer: 1 },
  { id: 94, text: "Tiro libre. ¿Quién vigila al tirador?", options: ["Lead", "Trail", "Centre", "Mesa"], correctAnswer: 1 },
  { id: 95, text: "Tiro libre. ¿Quién vigila el rebote lado opuesto?", options: ["Lead", "Trail", "Centre", "Nadie"], correctAnswer: 0 },
  { id: 96, text: "Saque línea de fondo. ¿Quién administra?", options: ["Lead", "Trail", "Centre", "Cualquiera"], correctAnswer: 0 },
  { id: 97, text: "Violación de 8 segundos. ¿Quién cuenta?", options: ["Trail", "Lead", "Centre", "Mesa"], correctAnswer: 0 },
  { id: 98, text: "Interferencia. ¿Señal?", options: ["Tijera", "Movimiento de barrido sobre aro", "Puño", "Palma"], correctAnswer: 1 },
  { id: 99, text: "Falta en ataque. Señal.", options: ["Puño a la palma", "Empujar", "Agarrar", "Bloqueo"], correctAnswer: 0 },
  { id: 100, text: "Uso del silbato.", options: ["Suave", "Fuerte y decidido", "Continuo", "Cortito"], correctAnswer: 1 }
];

interface ExamViewProps {
  onFinish: () => void;
}

const ExamView: React.FC<ExamViewProps> = ({ onFinish }) => {
  const [step, setStep] = useState<'intro' | 'test' | 'result'>('intro');
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [examQuestions, setExamQuestions] = useState<any[]>([]);
  const [answers, setAnswers] = useState<number[]>([]);
  const [candidateName, setCandidateName] = useState('');
  
  // TIMER
  const [timeLeft, setTimeLeft] = useState(EXAM_DURATION_SECONDS);

  // REQUISITOS
  const [requirements, setRequirements] = useState({
    examPassed: false,
    triviaLevel: 0,
    classroomProgress: 0
  });

  useEffect(() => {
    const triviaStreak = parseInt(localStorage.getItem('fiba_streak') || '0', 10);
    const completedUnits = JSON.parse(localStorage.getItem('fiba_completed_units') || '[]').length;
    // LEER LA MARCA DE EXAMEN APROBADO (PERSISTENCIA)
    const examPassedStorage = localStorage.getItem('fiba_exam_passed') === 'true';
    
    setRequirements(prev => ({
        ...prev,
        examPassed: examPassedStorage,
        triviaLevel: triviaStreak,
        classroomProgress: completedUnits
    }));
  }, [step]);

  // TIMER EFFECT
  useEffect(() => {
    if (step === 'test' && timeLeft > 0) {
        const timer = setInterval(() => setTimeLeft(prev => prev - 1), 1000);
        return () => clearInterval(timer);
    } else if (timeLeft === 0 && step === 'test') {
        setStep('result'); // Auto-submit
    }
  }, [step, timeLeft]);

  // INICIAR EXAMEN (Shuffle)
  const startExam = () => {
    // Mezclar y seleccionar 30
    const shuffled = [...FULL_QUESTION_BANK].sort(() => 0.5 - Math.random());
    setExamQuestions(shuffled.slice(0, QUESTIONS_PER_EXAM));
    setAnswers([]);
    setCurrentQuestionIdx(0);
    setTimeLeft(EXAM_DURATION_SECONDS);
    setStep('test');
  };

  // FORMATO TIEMPO
  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  const handleAnswer = (optionIdx: number) => {
    const newAnswers = [...answers, optionIdx];
    setAnswers(newAnswers);
    
    if (currentQuestionIdx < examQuestions.length - 1) {
      setCurrentQuestionIdx(prev => prev + 1);
    } else {
      setStep('result');
    }
  };

  // RESULTADOS
  const correctCount = answers.reduce((acc, ans, idx) => {
    return acc + (examQuestions[idx] && ans === examQuestions[idx].correctAnswer ? 1 : 0);
  }, 0);
  
  const examScore = Math.round((correctCount / QUESTIONS_PER_EXAM) * 100);
  const currentExamPassed = examScore >= MIN_SCORE_PERCENT;

  // GUARDAR ÉXITO
  if (currentExamPassed && step === 'result') {
     localStorage.setItem('fiba_exam_passed', 'true');
  }

  // CUMPLIMIENTO TOTAL
  const isExamRequirementMet = requirements.examPassed || currentExamPassed;
  const isTriviaReady = requirements.triviaLevel >= MIN_TRIVIA_STREAK;
  const isClassroomReady = requirements.classroomProgress >= TOTAL_CLASSROOM_UNITS;
  const isCertified = isExamRequirementMet && isTriviaReady && isClassroomReady;

  const generateCertificate = () => {
    if (!candidateName.trim()) { alert("Ingresa tu nombre."); return; }
    const doc = new jsPDF('landscape');
    const width = doc.internal.pageSize.getWidth();
    const height = doc.internal.pageSize.getHeight();

    doc.setDrawColor(234, 88, 12); doc.setLineWidth(4); doc.rect(10, 10, width - 20, height - 20);
    doc.setDrawColor(15, 23, 42); doc.setLineWidth(1); doc.rect(15, 15, width - 30, height - 30);
    doc.setFont("times", "bold"); doc.setTextColor(15, 23, 42); doc.setFontSize(28);
    doc.text("ACADEMIA DE ARBITRAJE VIRTUAL", width / 2, 45, { align: "center" });
    doc.setFontSize(48); doc.text("CERTIFICADO OFICIAL", width / 2, 70, { align: "center" });
    doc.setFontSize(16); doc.setFont("helvetica", "normal");
    doc.text("Este documento certifica que:", width / 2, 90, { align: "center" });
    doc.setFont("times", "bolditalic"); doc.setFontSize(40); doc.setTextColor(234, 88, 12);
    doc.text(candidateName.toUpperCase(), width / 2, 110, { align: "center" });
    doc.setTextColor(15, 23, 42); doc.setFont("helvetica", "normal"); doc.setFontSize(14);
    doc.text("Ha demostrado excelencia teórica y práctica cumpliendo todos los requisitos:", width / 2, 130, { align: "center" });
    doc.setFontSize(12);
    
    const displayScore = isExamRequirementMet ? (examScore >= MIN_SCORE_PERCENT ? examScore : "Aprobado") : examScore;

    doc.text(`• Aprobación de Examen Teórico (${displayScore}%)`, width / 2, 140, { align: "center" });
    doc.text(`• Nivel LEYENDA en Toma de Decisiones`, width / 2, 147, { align: "center" });
    doc.text(`• Formación Académica Completa`, width / 2, 154, { align: "center" });
    doc.text(`Expedido el: ${new Date().toLocaleDateString()}`, width / 2, 165, { align: "center" });
    const lineY = 185; doc.setLineWidth(0.5); doc.line(60, lineY, 120, lineY); doc.line(180, lineY, 240, lineY);
    doc.setFontSize(10); doc.text("Director de Formación", 90, lineY + 5, { align: "center" });
    doc.text("Certificación Digital CJOBA", 210, lineY + 5, { align: "center" });
    doc.save(`Licencia_Arbitro_${candidateName.replace(/\s+/g, '_')}.pdf`);
  };

  // --- VISTA 1: INTRO ---
  if (step === 'intro') {
    return (
      <div className="h-full flex flex-col items-center justify-center p-6 bg-slate-900 text-white text-center animate-in fade-in">
        <div className="bg-orange-500/20 p-6 rounded-full mb-4 ring-4 ring-orange-500/20 shadow-2xl">
            <Award size={64} className="text-orange-500" />
        </div>
        <h1 className="text-2xl font-black mb-2 uppercase tracking-tight">Certificación Nivel 1</h1>
        <p className="text-slate-400 mb-6 text-sm max-w-xs">
          Examen Final: 30 preguntas aleatorias. Tiempo límite: 40 minutos.
        </p>
        
        <div className="bg-slate-800 p-4 rounded-xl w-full max-w-sm mb-8 text-left border border-slate-700 space-y-3">
            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Requisitos Previos</h3>
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <Trophy size={18} className={isTriviaReady ? "text-green-500" : "text-slate-500"} />
                    <span className="text-sm">Rango Trivia: <strong>Leyenda</strong></span>
                </div>
                {isTriviaReady ? <CheckCircle2 size={18} className="text-green-500" /> : <span className="text-xs text-red-400 font-bold">{requirements.triviaLevel}/50</span>}
            </div>
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <BookOpen size={18} className={isClassroomReady ? "text-green-500" : "text-slate-500"} />
                    <span className="text-sm">Aula Virtual: <strong>100%</strong></span>
                </div>
                {isClassroomReady ? <CheckCircle2 size={18} className="text-green-500" /> : <span className="text-xs text-red-400 font-bold">{requirements.classroomProgress}/{TOTAL_CLASSROOM_UNITS}</span>}
            </div>
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <FileCheck size={18} className={requirements.examPassed ? "text-green-500" : "text-slate-500"} />
                    <span className="text-sm">Aprobar Examen (80%)</span>
                </div>
                {requirements.examPassed ? <CheckCircle2 size={18} className="text-green-500" /> : <span className="text-xs text-slate-400">Pendiente</span>}
            </div>
        </div>
        
        {requirements.examPassed ? (
           <button 
              onClick={() => setStep('result')}
              className="w-full max-w-sm bg-green-600 hover:bg-green-500 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition-all active:scale-95 shadow-lg"
           >
              <FileCheck size={20} /> Ver Resultados y Certificado
           </button>
        ) : (
           <button 
              onClick={startExam}
              className="w-full max-w-sm bg-gradient-to-r from-orange-600 to-orange-500 hover:from-orange-500 hover:to-orange-400 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition-all active:scale-95 shadow-lg shadow-orange-900/50"
           >
              Comenzar Examen <ArrowRight size={20} />
           </button>
        )}

        <button onClick={onFinish} className="mt-6 text-xs text-slate-500 hover:text-white underline">Volver</button>
      </div>
    );
  }

  // --- VISTA 2: TEST ---
  if (step === 'test' && examQuestions.length > 0) {
    const question = examQuestions[currentQuestionIdx];
    const progress = ((currentQuestionIdx + 1) / QUESTIONS_PER_EXAM) * 100;

    return (
      <div className="h-full flex flex-col bg-slate-50">
        {/* Header con Timer */}
        <div className="bg-slate-900 text-white px-4 py-3 flex justify-between items-center shrink-0 sticky top-0 z-10">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Examen Oficial</span>
            <div className={clsx("flex items-center gap-2 font-mono text-xl font-bold", timeLeft < 300 ? "text-red-500 animate-pulse" : "text-white")}>
                <Timer size={20} /> {formatTime(timeLeft)}
            </div>
        </div>

        <div className="h-2 bg-slate-200 w-full shrink-0">
            <div className="h-full bg-orange-600 transition-all duration-300" style={{ width: `${progress}%` }}></div>
        </div>
        
        <div className="flex-1 p-6 overflow-y-auto animate-in slide-in-from-right duration-300">
            <div className="flex justify-between items-center mb-6">
                <span className="text-xs font-bold text-orange-600 uppercase tracking-widest bg-orange-100 px-3 py-1 rounded-full">
                    Pregunta {currentQuestionIdx + 1} / {QUESTIONS_PER_EXAM}
                </span>
            </div>
            
            <h2 className="text-lg font-bold text-slate-900 mb-6 leading-relaxed">
                {question.text}
            </h2>

            <div className="space-y-3">
                {question.options.map((opt: string, idx: number) => (
                    <button
                        key={idx}
                        onClick={() => handleAnswer(idx)}
                        className="w-full text-left p-4 rounded-xl border-2 border-slate-200 bg-white hover:border-orange-500 hover:bg-orange-50 transition-all text-slate-700 text-sm font-medium active:scale-[0.98] group"
                    >
                        <div className="flex items-start gap-3">
                            <div className="w-6 h-6 rounded-full border-2 border-slate-300 group-hover:border-orange-500 flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold text-slate-400 group-hover:text-orange-600 transition-colors">
                                {String.fromCharCode(65 + idx)}
                            </div>
                            <span>{opt}</span>
                        </div>
                    </button>
                ))}
            </div>
        </div>
      </div>
    );
  }

  // --- VISTA 3: RESULTADOS ---
  return (
    <div className="h-full flex flex-col items-center p-6 bg-slate-50 text-center animate-in zoom-in-95 duration-500 overflow-y-auto">
        <div className={clsx("p-4 rounded-full mb-4 ring-8 ring-opacity-50 shadow-xl mt-8", currentExamPassed || requirements.examPassed ? "bg-green-100 ring-green-50" : "bg-red-100 ring-red-50")}>
            {currentExamPassed || requirements.examPassed ? <FileCheck size={48} className="text-green-600" /> : <XCircle size={48} className="text-red-600" />}
        </div>
        
        <h2 className="text-2xl font-black text-slate-900 mb-1">
            {currentExamPassed || requirements.examPassed ? "EXAMEN APROBADO" : "EXAMEN REPROBADO"}
        </h2>
        <div className={clsx("text-4xl font-black tracking-tighter mb-6", currentExamPassed || requirements.examPassed ? "text-green-600" : "text-red-600")}>
            {currentExamPassed ? `${examScore}%` : (requirements.examPassed ? "Histórico" : `${examScore}%`)}
        </div>

        <div className="w-full max-w-sm bg-white p-5 rounded-2xl shadow-sm border border-slate-200 mb-6 text-left">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Auditoría Final</h3>
            <div className="space-y-3">
                <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-700">1. Examen ({MIN_SCORE_PERCENT}%)</span>
                    {isExamRequirementMet ? <CheckCircle2 size={20} className="text-green-500" /> : <XCircle size={20} className="text-red-500" />}
                </div>
                <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-700">2. Rango Trivia</span>
                    {isTriviaReady ? <CheckCircle2 size={20} className="text-green-500" /> : <AlertTriangle size={20} className="text-yellow-500" />}
                </div>
                <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-700">3. Aula Virtual</span>
                    {isClassroomReady ? <CheckCircle2 size={20} className="text-green-500" /> : <AlertTriangle size={20} className="text-yellow-500" />}
                </div>
            </div>
        </div>

        {isCertified ? (
            <div className="w-full max-w-sm animate-in slide-in-from-bottom">
                <div className="bg-gradient-to-r from-orange-600 to-orange-500 p-1 rounded-2xl shadow-xl mb-4">
                    <div className="bg-white p-4 rounded-xl">
                        <label className="text-[10px] font-bold text-slate-400 uppercase">Nombre para el diploma</label>
                        <input type="text" placeholder="TU NOMBRE COMPLETO" value={candidateName} onChange={(e) => setCandidateName(e.target.value)} className="w-full border-b-2 border-slate-200 py-2 text-lg font-bold text-center text-slate-900 focus:outline-none uppercase placeholder:normal-case" />
                    </div>
                </div>
                <button onClick={generateCertificate} disabled={!candidateName.trim()} className="w-full bg-slate-900 hover:bg-slate-800 disabled:opacity-50 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition-all shadow-lg">
                    <Download size={20} /> DESCARGAR MI LICENCIA
                </button>
            </div>
        ) : (
            <div className="w-full max-w-sm">
                {(!currentExamPassed && !requirements.examPassed) ? (
                    <button onClick={startExam} className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2 transition-all mb-3">
                        <RefreshCcw size={18} /> Intentar de Nuevo
                    </button>
                ) : (
                    <div className="bg-yellow-50 border-yellow-200 p-3 rounded-lg text-yellow-800 text-xs mb-4 text-center">
                        ¡Examen aprobado! Completa la Trivia y el Aula para liberar tu título.
                    </div>
                )}
                <button onClick={onFinish} className="text-sm font-bold text-slate-500 underline py-2 w-full text-center">Volver al Menú</button>
            </div>
        )}
    </div>
  );
};

export default ExamView;