import type { CSSProperties } from 'react';
import type { LevelInfo } from '../types/game';
import { Button } from './Button';

interface LevelCardProps {
  info: LevelInfo;
  unlocked: boolean;
  completed: boolean;
  bestScore?: number;
  onSelect: () => void;
}

export function LevelCard({
  info,
  unlocked,
  completed,
  bestScore,
  onSelect,
}: LevelCardProps) {
  return (
    <div
      className={`level-card ${unlocked ? '' : 'level-card--locked'} ${completed ? 'level-card--completed' : ''}`}
      style={{ '--level-color': info.color } as CSSProperties}
    >
      <div className="level-card__header">
        <span className="level-card__emoji">{unlocked ? info.emoji : '🔒'}</span>
        <div>
          <h3 className="level-card__title">{info.title}</h3>
          <p className="level-card__subtitle">{info.subtitle}</p>
        </div>
      </div>

      <div className="level-card__meta">
        <span>📝 {info.questionCount} preguntas</span>
        {completed && bestScore !== undefined && (
          <span>⭐ Mejor: {bestScore} pts</span>
        )}
        {completed && <span className="level-card__badge">✅ Completado</span>}
      </div>

      <Button
        variant={unlocked ? 'primary' : 'outline'}
        size="large"
        fullWidth
        disabled={!unlocked}
        onClick={onSelect}
      >
        {unlocked ? (completed ? 'Jugar de nuevo' : '¡Jugar!') : 'Bloqueado'}
      </Button>
    </div>
  );
}
