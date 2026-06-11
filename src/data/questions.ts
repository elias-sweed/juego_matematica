import type { Question } from '../types/game';

/**
 * Banco de 30 preguntas de matemáticas para segundo grado.
 * 10 por nivel: inicio, intermedio y avanzado.
 */
export const questions: Question[] = [
  // ═══════════════════════════════════════════
  // NIVEL INICIO (10 preguntas) — números hasta 50
  // ═══════════════════════════════════════════
  {
    id: 'ini-01',
    nivel: 'inicio',
    enunciado: '¿Cuánto es 3 + 4?',
    opciones: [
      { id: 'a', label: '6' },
      { id: 'b', label: '7' },
      { id: 'c', label: '8' },
      { id: 'd', label: '5' },
    ],
    respuestaCorrecta: 'b',
    explicacion: '3 + 4 = 7. Suma los dos números juntos.',
  },
  {
    id: 'ini-02',
    nivel: 'inicio',
    enunciado: '¿Cuánto es 5 + 2?',
    opciones: [
      { id: 'a', label: '6' },
      { id: 'b', label: '8' },
      { id: 'c', label: '7' },
      { id: 'd', label: '9' },
    ],
    respuestaCorrecta: 'c',
    explicacion: '5 + 2 = 7. ¡Muy bien!',
  },
  {
    id: 'ini-03',
    nivel: 'inicio',
    enunciado: '¿Cuánto es 8 − 3?',
    opciones: [
      { id: 'a', label: '4' },
      { id: 'b', label: '6' },
      { id: 'c', label: '5' },
      { id: 'd', label: '3' },
    ],
    respuestaCorrecta: 'c',
    explicacion: '8 − 3 = 5. Restamos 3 de 8.',
  },
  {
    id: 'ini-04',
    nivel: 'inicio',
    enunciado: '¿Cuánto es 10 − 4?',
    opciones: [
      { id: 'a', label: '5' },
      { id: 'b', label: '7' },
      { id: 'c', label: '6' },
      { id: 'd', label: '4' },
    ],
    respuestaCorrecta: 'c',
    explicacion: '10 − 4 = 6. ¡Excelente!',
  },
  {
    id: 'ini-05',
    nivel: 'inicio',
    enunciado: '¿Cuántas manzanas hay?',
    opciones: [
      { id: 'a', label: '5' },
      { id: 'b', label: '7' },
      { id: 'c', label: '6' },
      { id: 'd', label: '8' },
    ],
    respuestaCorrecta: 'b',
    explicacion: 'Hay 7 manzanas. ¡Cuenta una por una!',
    visual: { type: 'objects', emoji: '🍎', count: 7 },
  },
  {
    id: 'ini-06',
    nivel: 'inicio',
    enunciado: '¿Cuántas estrellas ves?',
    opciones: [
      { id: 'a', label: '10' },
      { id: 'b', label: '11' },
      { id: 'c', label: '12' },
      { id: 'd', label: '9' },
    ],
    respuestaCorrecta: 'c',
    explicacion: 'Hay 12 estrellas. ¡Buen conteo!',
    visual: { type: 'objects', emoji: '⭐', count: 12 },
  },
  {
    id: 'ini-07',
    nivel: 'inicio',
    enunciado: '¿Cuál cantidad es MAYOR?',
    opciones: [
      { id: 'a', label: '5', icon: '🔵' },
      { id: 'b', label: '8', icon: '🔵' },
      { id: 'c', label: 'Son iguales' },
      { id: 'd', label: 'No sé' },
    ],
    respuestaCorrecta: 'b',
    explicacion: '8 es mayor que 5. ¡Compara los números!',
    visual: {
      type: 'comparison',
      left: { label: 'Grupo A', value: 5, emoji: '🟦' },
      right: { label: 'Grupo B', value: 8, emoji: '🟩' },
    },
  },
  {
    id: 'ini-08',
    nivel: 'inicio',
    enunciado: '¿Cuál cantidad es MENOR?',
    opciones: [
      { id: 'a', label: '9', icon: '🔴' },
      { id: 'b', label: '6', icon: '🟢' },
      { id: 'c', label: 'Son iguales' },
      { id: 'd', label: 'Ninguna' },
    ],
    respuestaCorrecta: 'b',
    explicacion: '6 es menor que 9. ¡Bien hecho!',
    visual: {
      type: 'comparison',
      left: { label: 'Grupo A', value: 9, emoji: '🟥' },
      right: { label: 'Grupo B', value: 6, emoji: '🟩' },
    },
  },
  {
    id: 'ini-09',
    nivel: 'inicio',
    enunciado: '¿Cuánto es 6 + 3?',
    opciones: [
      { id: 'a', label: '8' },
      { id: 'b', label: '10' },
      { id: 'c', label: '9' },
      { id: 'd', label: '7' },
    ],
    respuestaCorrecta: 'c',
    explicacion: '6 + 3 = 9. ¡Sigue así!',
  },
  {
    id: 'ini-10',
    nivel: 'inicio',
    enunciado: '¿Cuánto es 15 − 5?',
    opciones: [
      { id: 'a', label: '9' },
      { id: 'b', label: '11' },
      { id: 'c', label: '10' },
      { id: 'd', label: '8' },
    ],
    respuestaCorrecta: 'c',
    explicacion: '15 − 5 = 10. ¡Completaste el nivel Inicio!',
  },

  // ═══════════════════════════════════════════
  // NIVEL INTERMEDIO (10 preguntas) — dos cifras
  // ═══════════════════════════════════════════
  {
    id: 'int-01',
    nivel: 'intermedio',
    enunciado: '¿Cuánto es 23 + 15?',
    opciones: [
      { id: 'a', label: '37' },
      { id: 'b', label: '38' },
      { id: 'c', label: '39' },
      { id: 'd', label: '36' },
    ],
    respuestaCorrecta: 'b',
    explicacion: '23 + 15 = 38. Suma las unidades y las decenas.',
  },
  {
    id: 'int-02',
    nivel: 'intermedio',
    enunciado: '¿Cuánto es 45 − 12?',
    opciones: [
      { id: 'a', label: '32' },
      { id: 'b', label: '34' },
      { id: 'c', label: '33' },
      { id: 'd', label: '31' },
    ],
    respuestaCorrecta: 'c',
    explicacion: '45 − 12 = 33. ¡Buen trabajo!',
  },
  {
    id: 'int-03',
    nivel: 'intermedio',
    enunciado: '¿Qué número sigue en la serie?',
    opciones: [
      { id: 'a', label: '9' },
      { id: 'b', label: '10' },
      { id: 'c', label: '11' },
      { id: 'd', label: '12' },
    ],
    respuestaCorrecta: 'b',
    explicacion: 'La serie va de 2 en 2: 2, 4, 6, 8, 10.',
    visual: { type: 'pattern', sequence: [2, 4, 6, 8] },
  },
  {
    id: 'int-04',
    nivel: 'intermedio',
    enunciado: '¿Qué número sigue?',
    opciones: [
      { id: 'a', label: '18' },
      { id: 'b', label: '25' },
      { id: 'c', label: '20' },
      { id: 'd', label: '22' },
    ],
    respuestaCorrecta: 'c',
    explicacion: 'La serie va de 5 en 5: 5, 10, 15, 20.',
    visual: { type: 'pattern', sequence: [5, 10, 15] },
  },
  {
    id: 'int-05',
    nivel: 'intermedio',
    enunciado: '¿Cuál número es MAYOR?',
    opciones: [
      { id: 'a', label: '34' },
      { id: 'b', label: '43' },
      { id: 'c', label: 'Son iguales' },
      { id: 'd', label: '33' },
    ],
    respuestaCorrecta: 'b',
    explicacion: '43 es mayor que 34. Mira las decenas primero.',
    visual: {
      type: 'comparison',
      left: { label: 'Número A', value: 34 },
      right: { label: 'Número B', value: 43 },
    },
  },
  {
    id: 'int-06',
    nivel: 'intermedio',
    enunciado: 'Había 5 pájaros y llegaron 3 más. ¿Cuántos hay ahora?',
    opciones: [
      { id: 'a', label: '7' },
      { id: 'b', label: '9' },
      { id: 'c', label: '8' },
      { id: 'd', label: '6' },
    ],
    respuestaCorrecta: 'c',
    explicacion: '5 + 3 = 8 pájaros. ¡Problema resuelto!',
    visual: { type: 'objects', emoji: '🐦', count: 8 },
  },
  {
    id: 'int-07',
    nivel: 'intermedio',
    enunciado: '¿Cuánto es 28 + 11?',
    opciones: [
      { id: 'a', label: '38' },
      { id: 'b', label: '40' },
      { id: 'c', label: '39' },
      { id: 'd', label: '37' },
    ],
    respuestaCorrecta: 'c',
    explicacion: '28 + 11 = 39. ¡Muy bien!',
  },
  {
    id: 'int-08',
    nivel: 'intermedio',
    enunciado: '¿Cuánto es 50 − 23?',
    opciones: [
      { id: 'a', label: '26' },
      { id: 'b', label: '28' },
      { id: 'c', label: '27' },
      { id: 'd', label: '29' },
    ],
    respuestaCorrecta: 'c',
    explicacion: '50 − 23 = 27. ¡Excelente resta!',
  },
  {
    id: 'int-09',
    nivel: 'intermedio',
    enunciado: '¿Qué número sigue en la serie?',
    opciones: [
      { id: 'a', label: '35' },
      { id: 'b', label: '40' },
      { id: 'c', label: '45' },
      { id: 'd', label: '50' },
    ],
    respuestaCorrecta: 'b',
    explicacion: 'La serie va de 10 en 10: 10, 20, 30, 40.',
    visual: { type: 'pattern', sequence: [10, 20, 30] },
  },
  {
    id: 'int-10',
    nivel: 'intermedio',
    enunciado: '¿Cuánto es 19 + 21?',
    opciones: [
      { id: 'a', label: '38' },
      { id: 'b', label: '41' },
      { id: 'c', label: '40' },
      { id: 'd', label: '39' },
    ],
    respuestaCorrecta: 'c',
    explicacion: '19 + 21 = 40. ¡Completaste el nivel Intermedio!',
  },

  // ═══════════════════════════════════════════
  // NIVEL AVANZADO (10 preguntas) — hasta 100
  // ═══════════════════════════════════════════
  {
    id: 'ava-01',
    nivel: 'avanzado',
    enunciado: '¿Cuánto es 67 + 23?',
    opciones: [
      { id: 'a', label: '89' },
      { id: 'b', label: '90' },
      { id: 'c', label: '91' },
      { id: 'd', label: '88' },
    ],
    respuestaCorrecta: 'b',
    explicacion: '67 + 23 = 90. ¡Gran suma!',
  },
  {
    id: 'ava-02',
    nivel: 'avanzado',
    enunciado: '¿Cuánto es 85 − 37?',
    opciones: [
      { id: 'a', label: '47' },
      { id: 'b', label: '49' },
      { id: 'c', label: '48' },
      { id: 'd', label: '46' },
    ],
    respuestaCorrecta: 'c',
    explicacion: '85 − 37 = 48. ¡Muy bien calculado!',
  },
  {
    id: 'ava-03',
    nivel: 'avanzado',
    enunciado: '¿Qué número sigue en el patrón?',
    opciones: [
      { id: 'a', label: '14' },
      { id: 'b', label: '15' },
      { id: 'c', label: '16' },
      { id: 'd', label: '18' },
    ],
    respuestaCorrecta: 'b',
    explicacion: 'El patrón va de 3 en 3: 3, 6, 9, 12, 15.',
    visual: { type: 'pattern', sequence: [3, 6, 9, 12] },
  },
  {
    id: 'ava-04',
    nivel: 'avanzado',
    enunciado: '¿Cuál número es MAYOR?',
    opciones: [
      { id: 'a', label: '78' },
      { id: 'b', label: '87' },
      { id: 'c', label: 'Son iguales' },
      { id: 'd', label: '70' },
    ],
    respuestaCorrecta: 'b',
    explicacion: '87 es mayor que 78. Compara las decenas: 8 > 7.',
    visual: {
      type: 'comparison',
      left: { label: 'Número A', value: 78 },
      right: { label: 'Número B', value: 87 },
    },
  },
  {
    id: 'ava-05',
    nivel: 'avanzado',
    enunciado: 'María tenía 25 manzanas y comió 8. ¿Cuántas le quedan?',
    opciones: [
      { id: 'a', label: '16' },
      { id: 'b', label: '18' },
      { id: 'c', label: '17' },
      { id: 'd', label: '15' },
    ],
    respuestaCorrecta: 'c',
    explicacion: '25 − 8 = 17 manzanas. ¡Problema resuelto!',
    visual: { type: 'objects', emoji: '🍎', count: 17 },
  },
  {
    id: 'ava-06',
    nivel: 'avanzado',
    enunciado: '¿Cuánto es 45 + 35?',
    opciones: [
      { id: 'a', label: '79' },
      { id: 'b', label: '81' },
      { id: 'c', label: '80' },
      { id: 'd', label: '78' },
    ],
    respuestaCorrecta: 'c',
    explicacion: '45 + 35 = 80. ¡Excelente!',
  },
  {
    id: 'ava-07',
    nivel: 'avanzado',
    enunciado: '¿Cuánto es 100 − 42?',
    opciones: [
      { id: 'a', label: '57' },
      { id: 'b', label: '59' },
      { id: 'c', label: '58' },
      { id: 'd', label: '56' },
    ],
    respuestaCorrecta: 'c',
    explicacion: '100 − 42 = 58. ¡Llegaste al 100!',
  },
  {
    id: 'ava-08',
    nivel: 'avanzado',
    enunciado: '¿Qué número sigue en el patrón?',
    opciones: [
      { id: 'a', label: '13' },
      { id: 'b', label: '12' },
      { id: 'c', label: '14' },
      { id: 'd', label: '15' },
    ],
    respuestaCorrecta: 'c',
    explicacion: 'El patrón va de 3 en 3: 2, 5, 8, 11, 14.',
    visual: { type: 'pattern', sequence: [2, 5, 8, 11] },
  },
  {
    id: 'ava-09',
    nivel: 'avanzado',
    enunciado: '¿Cuánto es 30 + 25 + 5?',
    opciones: [
      { id: 'a', label: '55' },
      { id: 'b', label: '65' },
      { id: 'c', label: '60' },
      { id: 'd', label: '50' },
    ],
    respuestaCorrecta: 'c',
    explicacion: '30 + 25 = 55, y 55 + 5 = 60. ¡Cálculo mental genial!',
  },
  {
    id: 'ava-10',
    nivel: 'avanzado',
    enunciado: 'Había 60 dulces y se compartieron 20. ¿Cuántos quedan?',
    opciones: [
      { id: 'a', label: '30' },
      { id: 'b', label: '50' },
      { id: 'c', label: '40' },
      { id: 'd', label: '45' },
    ],
    respuestaCorrecta: 'c',
    explicacion: '60 − 20 = 40 dulces. ¡Completaste todos los niveles!',
    visual: { type: 'objects', emoji: '🍬', count: 10 },
  },
];

/** Obtiene las preguntas filtradas por nivel */
export function getQuestionsByLevel(level: Question['nivel']): Question[] {
  return questions.filter((q) => q.nivel === level);
}
