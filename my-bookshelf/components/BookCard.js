import Link from 'next/link';
import StarRating from '@/components/StarRating';
import { genres } from '@/data/books';

export default function BookCard({
  id,
  title,
  author,
  genre,
  rating = 0,
  isRead = false,
  isBest = false,
  isCustom = false,
  onToggleRead,
  onChangeRating,
  onDelete,
}) {
  const genreName = genres.find((item) => item.key === genre)?.label || genre;

  return (
    <div className="book-card">
      <div className="book-labels">
        <span className="genre-label">{genreName}</span>
        {isCustom && <span className="custom-badge">내가 추가</span>}
        {isBest && <span className="best-badge">BEST</span>}
      </div>
      <h3>{isCustom ? title : <Link href={`/books/${id}`}>{title}</Link>}</h3>
      <p className="author">저자: {author || '미입력'}</p>
      <StarRating rating={rating} onChange={(value) => onChangeRating(id, value)} />
      <div className="book-actions">
        <button
          type="button"
          className={isRead ? 'read-btn completed' : 'read-btn'}
          onClick={() => onToggleRead(id)}
        >
          {isRead ? '✅ 다 읽음' : '📖 읽는 중'}
        </button>
        <button type="button" className="delete-btn" onClick={() => onDelete(id)}>삭제</button>
      </div>
    </div>
  );
}
