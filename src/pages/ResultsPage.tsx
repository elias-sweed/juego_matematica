import { useEffect } from 'react';
import type { GameSession } from '../types/game';
import { QUESTIONS_PER_LEVEL, LEVEL_INFO } from '../types/game';
import { ScoreDisplay } from '../components/ScoreDisplay';
import { StarRating } from '../components/StarRating';
import { MedalDisplay } from '../components/MedalDisplay';
import { Celebration } from '../components/Celebration';
import { Button } from '../components/Button';
import { useSound } from '../hooks/useSound';

interface ResultsPageProps {
  session: GameSession;
  getMedal: (correctCount: number) => import('../types/game').MedalType;
  getStarCount: (correctCount: number) => number;
  onPlayAgain: () => void;
  onLevels: () => void;
  onHome: () => void;
}

export function ResultsPage({
  session,
  getMedal,
  getStarCount,
  onPlayAgain,
  onLevels,
  onHome,
}: ResultsPageProps) {
  const { playCelebration } = useSound();
  const correctCount = session.answers.filter((a) => a.correct).length;
  const medal = getMedal(correctCount);
  const stars = getStarCount(correctCount);
  const levelInfo = LEVEL_INFO[session.level];

  useEffect(() => {
    playCelebration();
  }, [playCelebration]);

  return (
    <div className="page results-page">
      <Celebration />

      <header className="results-page__header">
        <h2 className="results-page__title">🎉 ¡Nivel completado!</h2>
        <p className="results-page__level">
          {levelInfo.emoji} {levelInfo.title}
        </p>
      </header>

      <div className="results-page__stats">
        <ScoreDisplay score={session.score} />
        <div className="results-page__detail">
          <span>✅ {correctCount} correctas</span>
          <span>❌ {QUESTIONS_PER_LEVEL - correctCount} incorrectas</span>
        </div>
      </div>

      <StarRating count={stars} />
      <MedalDisplay type={medal} />

      <div className="results-page__actions">
        <Button variant="primary" size="large" fullWidth onClick={onPlayAgain}>
          Jugar de nuevo 🔄
        </Button>
        <Button variant="secondary" fullWidth onClick={onLevels}>
          Otro nivel 📋
        </Button>
        <Button variant="outline" fullWidth onClick={onHome}>
          Inicio 🏠
        </Button>
      </div>
    </div>
  );
}
