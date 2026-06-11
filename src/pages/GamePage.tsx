import { useEffect, useRef } from 'react';
import type { GameSession, Question } from '../types/game';
import { QUESTIONS_PER_LEVEL, LEVEL_INFO } from '../types/game';
import { ProgressBar } from '../components/ProgressBar';
import { ScoreDisplay } from '../components/ScoreDisplay';
import { OptionCard } from '../components/OptionCard';
import { QuestionVisual } from '../components/QuestionVisual';
import { FeedbackOverlay } from '../components/FeedbackOverlay';
import { SuccessAnimation } from '../components/SuccessAnimation';
import { Button } from '../components/Button';
import { useSound } from '../hooks/useSound';

interface FeedbackData {
  isCorrect: boolean;
  message: string;
  explanation: string;
  correctLabel: string;
}

interface GamePageProps {
  session: GameSession;
  question: Question;
  feedback: FeedbackData | null;
  onSelectAnswer: (optionId: string) => void;
  onNext: () => void;
  onQuit: () => void;
}

const AUTO_ADVANCE_MS = 2200;

export function GamePage({
  session,
  question,
  feedback,
  onSelectAnswer,
  onNext,
  onQuit,
}: GamePageProps) {
  const { playSuccess, playError } = useSound();
  const levelInfo = LEVEL_INFO[session.level];
  const questionNumber = session.currentIndex + 1;
  const lastAnswer = session.answers[session.answers.length - 1];
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Sonido al responder
  useEffect(() => {
    if (!feedback) return;
    if (feedback.isCorrect) {
      playSuccess();
    } else {
      playError();
    }
  }, [feedback, playSuccess, playError]);

  // Avance automático seguido tras mostrar feedback
  useEffect(() => {
    if (!feedback) return;

    timerRef.current = setTimeout(() => {
      onNext();
    }, AUTO_ADVANCE_MS);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [feedback, onNext]);

  const handleContinue = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    onNext();
  };

  return (
    <div className="page game-page">
      <header className="game-page__header">
        <Button variant="outline" onClick={onQuit}>
          ← Salir
        </Button>
        <div
          className="game-page__level-badge"
          style={{ background: levelInfo.color }}
        >
          {levelInfo.emoji} {levelInfo.title}
        </div>
        <ScoreDisplay score={session.score} />
      </header>

      <ProgressBar
        current={questionNumber}
        total={QUESTIONS_PER_LEVEL}
        label={`Pregunta ${questionNumber}`}
      />

      {/* Banner instantáneo visible siempre arriba */}
      {feedback && (
        <div
          className={`game-page__status ${feedback.isCorrect ? 'game-page__status--ok' : 'game-page__status--bad'}`}
        >
          {feedback.isCorrect ? '✅ ¡Correcto!' : '❌ ¡Intenta otra vez!'}
        </div>
      )}

      <div className="game-page__question-area">
        <SuccessAnimation show={!!feedback?.isCorrect} />

        <h2 className="game-page__question">{question.enunciado}</h2>

        {question.visual && <QuestionVisual visual={question.visual} />}

        <div className="game-page__options">
          {question.opciones.map((option) => {
            const isSelected = lastAnswer?.selectedOption === option.id;
            const showResult = !!feedback;
            const isCorrectOption = option.id === question.respuestaCorrecta;

            return (
              <OptionCard
                key={option.id}
                label={option.label}
                icon={option.icon}
                selected={isSelected}
                correct={showResult && isCorrectOption}
                incorrect={
                  showResult && isSelected && feedback
                    ? !feedback.isCorrect
                    : false
                }
                disabled={!!feedback}
                onClick={() => onSelectAnswer(option.id)}
              />
            );
          })}
        </div>

        {feedback && (
          <FeedbackOverlay
            isCorrect={feedback.isCorrect}
            message={feedback.message}
            explanation={feedback.explanation}
            correctLabel={feedback.correctLabel}
            onContinue={handleContinue}
          />
        )}
      </div>
    </div>
  );
}
