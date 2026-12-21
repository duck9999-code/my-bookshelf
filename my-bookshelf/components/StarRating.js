export default function StarRating({ rating = 0, onChange }) {
  return (
    <div className="rating" aria-label={`별점 ${rating}점`}>
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          className={star <= rating ? 'star filled' : 'star'}
          aria-label={`${star}점`}
          onClick={() => onChange(star)}
        >
          {star <= rating ? '★' : '☆'}
        </button>
      ))}
      <span className="rating-number">{rating}/5</span>
    </div>
  );
}
