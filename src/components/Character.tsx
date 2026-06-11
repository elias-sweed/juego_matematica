interface CharacterProps {
  mood?: 'happy' | 'excited' | 'thinking';
  size?: 'small' | 'large';
}

/** Personaje amigable del juego (robot matemático) */
export function Character({ mood = 'happy', size = 'large' }: CharacterProps) {
  const moodEmoji = {
    happy: '😊',
    excited: '🤩',
    thinking: '🤔',
  };

  return (
    <div
      className={`character character--${size} character--${mood}`}
      role="img"
      aria-label="Numi, tu amigo matemático"
    >
      <div className="character__body">
        <div className="character__antenna" />
        <div className="character__head">
          <div className="character__eyes">
            <span className="character__eye" />
            <span className="character__eye" />
          </div>
          <div className="character__face">{moodEmoji[mood]}</div>
        </div>
        <div className="character__chest">
          <span className="character__symbol">+</span>
          <span className="character__symbol">−</span>
          <span className="character__symbol">=</span>
        </div>
      </div>
      <p className="character__name">¡Hola! Soy Numi</p>
    </div>
  );
}
