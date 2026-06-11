import { Button } from './Button';

interface FeedbackOverlayProps {
  isCorrect: boolean;
  message: string;
  explanation: string;
  correctLabel: string;
  onContinue: () => void;
}

/** Panel de feedback superpuesto — siempre visible sin scroll */
export function FeedbackOverlay({
  isCorrect,
  message,
  explanation,
  correctLabel,
  onContinue,
}: FeedbackOverlayProps) {
  return (
    <div
      className={`feedback-overlay ${isCorrect ? 'feedback-overlay--correct' : 'feedback-overlay--incorrect'}`}
      role="alert"
    >
      <div className="feedback-overlay__content">
        <span className="feedback-overlay__big-icon">
          {isCorrect ? '✅' : '❌'}
        </span>
        <h3 className="feedback-overlay__message">{message}</h3>

        {!isCorrect && (
          <p className="feedback-overlay__correct">
            Respuesta: <strong>{correctLabel}</strong>
          </p>
        )}

        <p className="feedback-overlay__explanation">{explanation}</p>

        <Button
          variant={isCorrect ? 'success' : 'primary'}
          size="large"
          fullWidth
          onClick={onContinue}
        >
          {isCorrect ? '¡Siguiente! →' : '¡Vamos! →'}
        </Button>
      </div>
    </div>
  );
}
