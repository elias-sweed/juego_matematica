import { Button } from './Button';

interface FeedbackPanelProps {
  isCorrect: boolean;
  message: string;
  explanation: string;
  correctLabel: string;
  onContinue: () => void;
}

export function FeedbackPanel({
  isCorrect,
  message,
  explanation,
  correctLabel,
  onContinue,
}: FeedbackPanelProps) {
  return (
    <div className={`feedback-panel ${isCorrect ? 'feedback-panel--correct' : 'feedback-panel--incorrect'}`}>
      <div className="feedback-panel__header">
        <span className="feedback-panel__icon">
          {isCorrect ? '🎉' : '💡'}
        </span>
        <h3 className="feedback-panel__message">{message}</h3>
      </div>

      {!isCorrect && (
        <p className="feedback-panel__correct-answer">
          La respuesta correcta es: <strong>{correctLabel}</strong>
        </p>
      )}

      <p className="feedback-panel__explanation">{explanation}</p>

      <Button variant={isCorrect ? 'success' : 'primary'} size="large" fullWidth onClick={onContinue}>
        {isCorrect ? '¡Siguiente! →' : 'Continuar →'}
      </Button>
    </div>
  );
}
