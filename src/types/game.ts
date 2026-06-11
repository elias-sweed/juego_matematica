/** Niveles de dificultad del juego */
export type Level = 'inicio' | 'intermedio' | 'avanzado';

/** Pantallas de navegación */
export type Screen = 'home' | 'levels' | 'game' | 'results';

/** Tipo de pregunta para renderizado visual */
export type QuestionVisualType = 'default' | 'objects' | 'comparison' | 'pattern';

/** Opción de respuesta */
export interface QuestionOption {
  id: string;
  label: string;
  icon?: string;
}

/** Datos visuales opcionales para preguntas ilustradas */
export interface QuestionVisual {
  type: QuestionVisualType;
  /** Emoji del objeto a contar */
  emoji?: string;
  /** Cantidad de objetos a mostrar */
  count?: number;
  /** Elementos para comparación lado a lado */
  left?: { label: string; value: number; emoji?: string };
  right?: { label: string; value: number; emoji?: string };
  /** Secuencia numérica para patrones */
  sequence?: number[];
}

/** Estructura de una pregunta */
export interface Question {
  id: string;
  nivel: Level;
  enunciado: string;
  opciones: QuestionOption[];
  respuestaCorrecta: string;
  explicacion: string;
  visual?: QuestionVisual;
}

/** Resultado de una respuesta individual */
export interface AnswerResult {
  questionId: string;
  correct: boolean;
  selectedOption: string;
}

/** Progreso guardado en localStorage */
export interface SavedProgress {
  unlockedLevels: Level[];
  completedLevels: Level[];
  bestScores: Partial<Record<Level, number>>;
}

/** Estado del juego en curso */
export interface GameSession {
  level: Level;
  currentIndex: number;
  score: number;
  answers: AnswerResult[];
  isFinished: boolean;
}

/** Información de cada nivel para la pantalla de selección */
export interface LevelInfo {
  id: Level;
  title: string;
  subtitle: string;
  emoji: string;
  color: string;
  questionCount: number;
}

/** Medalla obtenida según rendimiento */
export type MedalType = 'bronze' | 'silver' | 'gold' | 'trophy';

/** Constantes del juego */
export const POINTS_PER_CORRECT = 10;
export const QUESTIONS_PER_LEVEL = 10;

export const LEVEL_ORDER: Level[] = ['inicio', 'intermedio', 'avanzado'];

export const LEVEL_INFO: Record<Level, LevelInfo> = {
  inicio: {
    id: 'inicio',
    title: 'Inicio',
    subtitle: 'Sumas, restas y conteo',
    emoji: '🌱',
    color: '#4ade80',
    questionCount: QUESTIONS_PER_LEVEL,
  },
  intermedio: {
    id: 'intermedio',
    title: 'Intermedio',
    subtitle: 'Dos cifras y series',
    emoji: '🚀',
    color: '#60a5fa',
    questionCount: QUESTIONS_PER_LEVEL,
  },
  avanzado: {
    id: 'avanzado',
    title: 'Avanzado',
    subtitle: 'Hasta 100 y patrones',
    emoji: '🏆',
    color: '#f472b6',
    questionCount: QUESTIONS_PER_LEVEL,
  },
};
