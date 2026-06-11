import type { Level, SavedProgress } from '../types/game';
import { LEVEL_ORDER, LEVEL_INFO } from '../types/game';
import { LevelCard } from '../components/LevelCard';
import { Button } from '../components/Button';

interface LevelSelectPageProps {
  progress: SavedProgress;
  onSelectLevel: (level: Level) => void;
  onBack: () => void;
}

export function LevelSelectPage({
  progress,
  onSelectLevel,
  onBack,
}: LevelSelectPageProps) {
  return (
    <div className="page level-select-page">
      <header className="level-select-page__header">
        <Button variant="outline" onClick={onBack}>
          ← Volver
        </Button>
        <h2 className="level-select-page__title">Elige tu nivel</h2>
      </header>

      <div className="level-select-page__grid">
        {LEVEL_ORDER.map((levelId) => (
          <LevelCard
            key={levelId}
            info={LEVEL_INFO[levelId]}
            unlocked={progress.unlockedLevels.includes(levelId)}
            completed={progress.completedLevels.includes(levelId)}
            bestScore={progress.bestScores[levelId]}
            onSelect={() => onSelectLevel(levelId)}
          />
        ))}
      </div>
    </div>
  );
}
