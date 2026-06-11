import { useState, useCallback, useMemo, useRef } from 'react';
import type {
  Level,
  Screen,
  GameSession,
  AnswerResult,
  SavedProgress,
  MedalType,
} from '../types/game';
import {
  POINTS_PER_CORRECT,
  LEVEL_ORDER,
  QUESTIONS_PER_LEVEL,
} from '../types/game';
import { getQuestionsByLevel } from '../data/questions';
import { useLocalStorage } from './useLocalStorage';

const STORAGE_KEY = 'matematicas-juego-progress';

const DEFAULT_PROGRESS: SavedProgress = {
  unlockedLevels: ['inicio'],
  completedLevels: [],
  bestScores: {},
};

interface UseGameStateReturn {
  screen: Screen;
  progress: SavedProgress;
  session: GameSession | null;
  currentQuestion: ReturnType<typeof getQuestionsByLevel>[number] | null;
  feedback: FeedbackState | null;
  goToHome: () => void;
  goToLevels: () => void;
  startLevel: (level: Level) => void;
  startFirstLevel: () => void;
  selectAnswer: (optionId: string) => void;
  nextQuestion: () => void;
  resetProgress: () => void;
  getMedal: (correctCount: number) => MedalType;
  getStarCount: (correctCount: number) => number;
}

interface FeedbackState {
  isCorrect: boolean;
  message: string;
  explanation: string;
  correctLabel: string;
}

const POSITIVE_MESSAGES = [
  '¡Genial! 🌟',
  '¡Correcto! 🎉',
  '¡Excelente! ⭐',
  '¡Muy bien! 👏',
  '¡Súper! 🚀',
  '¡Fantástico! ✨',
];

const ENCOURAGING_MESSAGES = [
  '¡Casi! Sigue intentando 💪',
  '¡No te rindas! Tú puedes 🌈',
  '¡Aprendemos juntos! 📚',
  '¡La próxima lo logras! 🎯',
];

export function useGameState(): UseGameStateReturn {
  const [screen, setScreen] = useState<Screen>('home');
  const [progress, setProgress] = useLocalStorage<SavedProgress>(
    STORAGE_KEY,
    DEFAULT_PROGRESS,
  );
  const [session, setSession] = useState<GameSession | null>(null);
  const [feedback, setFeedback] = useState<FeedbackState | null>(null);
  const isAnsweringRef = useRef(false);
  const sessionRef = useRef<GameSession | null>(null);
  sessionRef.current = session;

  const levelQuestions = useMemo(() => {
    if (!session) return [];
    return getQuestionsByLevel(session.level);
  }, [session]);

  const currentQuestion = useMemo(() => {
    if (!session || session.currentIndex >= levelQuestions.length) return null;
    return levelQuestions[session.currentIndex];
  }, [session, levelQuestions]);

  const goToHome = useCallback(() => {
    setScreen('home');
    setSession(null);
    setFeedback(null);
    isAnsweringRef.current = false;
  }, []);

  const goToLevels = useCallback(() => {
    setScreen('levels');
    setSession(null);
    setFeedback(null);
    isAnsweringRef.current = false;
  }, []);

  const startLevel = useCallback((level: Level) => {
    isAnsweringRef.current = false;
    setFeedback(null);
    setSession({
      level,
      currentIndex: 0,
      score: 0,
      answers: [],
      isFinished: false,
    });
    setScreen('game');
  }, []);

  const startFirstLevel = useCallback(() => {
    startLevel('inicio');
  }, [startLevel]);

  const selectAnswer = useCallback((optionId: string) => {
    if (isAnsweringRef.current) return;

    setSession((prevSession) => {
      if (!prevSession) return prevSession;

      const questions = getQuestionsByLevel(prevSession.level);
      const question = questions[prevSession.currentIndex];
      if (!question) return prevSession;

      isAnsweringRef.current = true;

      const isCorrect = optionId === question.respuestaCorrecta;
      const correctOption = question.opciones.find(
        (o) => o.id === question.respuestaCorrecta,
      );

      const answer: AnswerResult = {
        questionId: question.id,
        correct: isCorrect,
        selectedOption: optionId,
      };

      const messages = isCorrect ? POSITIVE_MESSAGES : ENCOURAGING_MESSAGES;

      setFeedback({
        isCorrect,
        message: messages[Math.floor(Math.random() * messages.length)],
        explanation: question.explicacion,
        correctLabel: correctOption?.label ?? '',
      });

      return {
        ...prevSession,
        score: isCorrect
          ? prevSession.score + POINTS_PER_CORRECT
          : prevSession.score,
        answers: [...prevSession.answers, answer],
      };
    });
  }, []);

  const finishLevel = useCallback(
    (finishedSession: GameSession) => {
      setProgress((prev) => {
        const newCompleted = prev.completedLevels.includes(finishedSession.level)
          ? prev.completedLevels
          : [...prev.completedLevels, finishedSession.level];

        const currentBest = prev.bestScores[finishedSession.level] ?? 0;
        const newBestScores = {
          ...prev.bestScores,
          [finishedSession.level]: Math.max(currentBest, finishedSession.score),
        };

        const levelIndex = LEVEL_ORDER.indexOf(finishedSession.level);
        const nextLevel = LEVEL_ORDER[levelIndex + 1];
        const newUnlocked = nextLevel
          ? [...new Set([...prev.unlockedLevels, nextLevel])]
          : prev.unlockedLevels;

        return {
          unlockedLevels: newUnlocked,
          completedLevels: newCompleted,
          bestScores: newBestScores,
        };
      });

      setSession({ ...finishedSession, isFinished: true });
      isAnsweringRef.current = false;
      setFeedback(null);
      setScreen('results');
    },
    [setProgress],
  );

  const nextQuestion = useCallback(() => {
    setFeedback(null);
    isAnsweringRef.current = false;

    const prev = sessionRef.current;
    if (!prev) return;

    const nextIndex = prev.currentIndex + 1;

    if (nextIndex >= QUESTIONS_PER_LEVEL) {
      finishLevel(prev);
      return;
    }

    setSession({ ...prev, currentIndex: nextIndex });
  }, [finishLevel]);

  const resetProgress = useCallback(() => {
    setProgress(DEFAULT_PROGRESS);
    setSession(null);
    setFeedback(null);
    isAnsweringRef.current = false;
    setScreen('home');
  }, [setProgress]);

  const getMedal = useCallback((correctCount: number): MedalType => {
    if (correctCount === QUESTIONS_PER_LEVEL) return 'trophy';
    if (correctCount >= 8) return 'gold';
    if (correctCount >= 5) return 'silver';
    return 'bronze';
  }, []);

  const getStarCount = useCallback((correctCount: number): number => {
    if (correctCount >= 9) return 3;
    if (correctCount >= 6) return 2;
    if (correctCount >= 3) return 1;
    return 0;
  }, []);

  return {
    screen,
    progress,
    session,
    currentQuestion,
    feedback,
    goToHome,
    goToLevels,
    startLevel,
    startFirstLevel,
    selectAnswer,
    nextQuestion,
    resetProgress,
    getMedal,
    getStarCount,
  };
}
