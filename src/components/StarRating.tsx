interface StarRatingProps {
  count: number;
  max?: number;
}

export function StarRating({ count, max = 3 }: StarRatingProps) {
  return (
    <div className="star-rating" aria-label={`${count} de ${max} estrellas`}>
      {Array.from({ length: max }, (_, i) => (
        <span
          key={i}
          className={`star-rating__star ${i < count ? 'star-rating__star--active' : ''}`}
        >
          ⭐
        </span>
      ))}
    </div>
  );
}
