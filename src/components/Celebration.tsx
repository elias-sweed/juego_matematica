export function Celebration() {
  return (
    <div className="celebration" aria-hidden="true">
      {Array.from({ length: 20 }, (_, i) => (
        <span
          key={i}
          className="celebration__confetti"
          style={{
            left: `${(i * 5) % 100}%`,
            animationDelay: `${i * 0.15}s`,
            animationDuration: `${2 + (i % 3)}s`,
          }}
        >
          {['🎊', '🎉', '⭐', '✨', '🌟', '🎈'][i % 6]}
        </span>
      ))}
    </div>
  );
}
