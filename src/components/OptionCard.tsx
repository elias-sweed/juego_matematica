interface OptionCardProps {
  label: string;
  icon?: string;
  selected?: boolean;
  correct?: boolean;
  incorrect?: boolean;
  disabled?: boolean;
  onClick: () => void;
}

export function OptionCard({
  label,
  icon,
  selected,
  correct,
  incorrect,
  disabled,
  onClick,
}: OptionCardProps) {
  const classes = [
    'option-card',
    selected ? 'option-card--selected' : '',
    correct ? 'option-card--correct' : '',
    incorrect ? 'option-card--incorrect' : '',
    disabled ? 'option-card--disabled' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button
      type="button"
      className={classes}
      onClick={onClick}
      disabled={disabled}
      aria-pressed={selected}
    >
      {icon && <span className="option-card__icon">{icon}</span>}
      <span className="option-card__label">{label}</span>
    </button>
  );
}
