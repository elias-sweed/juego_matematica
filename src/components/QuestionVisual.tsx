import type { QuestionVisual as QuestionVisualType } from '../types/game';

interface QuestionVisualProps {
  visual: QuestionVisualType;
}

export function QuestionVisual({ visual }: QuestionVisualProps) {
  if (visual.type === 'objects' && visual.emoji && visual.count) {
    const items = Array.from({ length: visual.count }, (_, i) => i);
    return (
      <div className="question-visual question-visual--objects">
        <div className="question-visual__grid">
          {items.map((i) => (
            <span key={i} className="question-visual__item">
              {visual.emoji}
            </span>
          ))}
        </div>
      </div>
    );
  }

  if (visual.type === 'comparison' && visual.left && visual.right) {
    return (
      <div className="question-visual question-visual--comparison">
        <div className="question-visual__side">
          <span className="question-visual__side-label">{visual.left.label}</span>
          {visual.left.emoji && (
            <div className="question-visual__mini-grid">
              {Array.from({ length: visual.left.value }, (_, i) => (
                <span key={i}>{visual.left!.emoji}</span>
              ))}
            </div>
          )}
          <span className="question-visual__number">{visual.left.value}</span>
        </div>
        <span className="question-visual__vs">VS</span>
        <div className="question-visual__side">
          <span className="question-visual__side-label">{visual.right.label}</span>
          {visual.right.emoji && (
            <div className="question-visual__mini-grid">
              {Array.from({ length: visual.right.value }, (_, i) => (
                <span key={i}>{visual.right!.emoji}</span>
              ))}
            </div>
          )}
          <span className="question-visual__number">{visual.right.value}</span>
        </div>
      </div>
    );
  }

  if (visual.type === 'pattern' && visual.sequence) {
    return (
      <div className="question-visual question-visual--pattern">
        {visual.sequence.map((num, i) => (
          <span key={i} className="question-visual__pattern-num">
            {num}
          </span>
        ))}
        <span className="question-visual__pattern-unknown">?</span>
      </div>
    );
  }

  return null;
}
