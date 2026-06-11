import type { MedalType } from '../types/game';

interface MedalDisplayProps {
  type: MedalType;
}

const MEDAL_INFO: Record<MedalType, { emoji: string; label: string }> = {
  bronze: { emoji: '🥉', label: 'Medalla de Bronce' },
  silver: { emoji: '🥈', label: 'Medalla de Plata' },
  gold: { emoji: '🥇', label: 'Medalla de Oro' },
  trophy: { emoji: '🏆', label: '¡Trofeo de Campeón!' },
};

export function MedalDisplay({ type }: MedalDisplayProps) {
  const info = MEDAL_INFO[type];

  return (
    <div className={`medal-display medal-display--${type}`}>
      <span className="medal-display__emoji">{info.emoji}</span>
      <span className="medal-display__label">{info.label}</span>
    </div>
  );
}
