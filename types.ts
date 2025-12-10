export interface Interpretation {
  id: string;
  pregunta: string;
  respuesta: string;
  video_ref?: string;
}

export interface OfficiatingGuide {
  posicion: string;
  senal: string;
  diagrama_ref?: string;
}

export interface Rule {
  id: string;
  titulo: string;
  categoria: 'dribling' | 'contacto' | 'reloj' | 'conducta' | 'general' | 'equipamiento' | 'equipos' | 'violacion' | 'falta' | 'administracion' | 'tanteo';
  texto_regla: string;
  interpretaciones_vinculadas?: Interpretation[];
  guia_arbitros?: OfficiatingGuide;
  palabras_clave?: string[];
  imagen_url?: string;
}

export interface Signal {
  id: string;
  nombre: string;
  categoria: 'reloj' | 'tanteo' | 'administrativa' | 'violacion' | 'falta' | 'numeros';
  descripcion: string;
  imagen_url: string;
}

export enum ViewState {
  HOME = 'HOME',
  SEARCH = 'SEARCH',
  SIGNALS = 'SIGNALS',
  JUDGE = 'JUDGE',
  RULE_DETAIL = 'RULE_DETAIL',
  TRIVIA = 'TRIVIA',
  REPORT = 'REPORT',
  CLASSROOM = 'CLASSROOM',
  EXAM = 'EXAM'
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  isThinking?: boolean;
}

export interface LocalScore {
  initials: string;
  score: number;
  date: number;
}

// 👇 DEFINICIÓN ACTUALIZADA PARA CURSOS
export type ContentType = 'video' | 'article';

export interface LearningUnit {
  id: string;
  title: string;
  type: ContentType;
  duration: string;
  category: string; // Simplificado para flexibilidad
  thumbnail?: string; // Para videos
  youtubeId?: string; // Para videos
  pdfUrl?: string;    // 👈 NUEVO: URL del PDF para Master Classes
  isLocked?: boolean;
  textContent?: string; // (Opcional por si quieres mantener alguna nota breve)
}

export interface ExamQuestion {
  id: number;
  text: string;
  options: string[];
  correctAnswer: number;
}