interface SuccessAnimationProps {
  show: boolean;
}

export function SuccessAnimation({ show }: SuccessAnimationProps) {
  if (!show) return null;

  return (
    <div className="success-animation" aria-hidden="true">
      <span className="success-animation__particle">✨</span>
      <span className="success-animation__particle">🌟</span>
      <span className="success-animation__particle">⭐</span>
      <span className="success-animation__particle">🎉</span>
      <span className="success-animation__particle">✨</span>
    </div>
  );
}
