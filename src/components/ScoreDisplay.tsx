interface ScoreDisplayProps {
  score: number;
}

export function ScoreDisplay({ score }: ScoreDisplayProps) {
  return (
    <div className="score-display" aria-label={`Puntuación: ${score} puntos`}>
      <span className="score-display__icon">⭐</span>
      <span className="score-display__value">{score}</span>
      <span className="score-display__label">puntos</span>
    </div>
  );
}
