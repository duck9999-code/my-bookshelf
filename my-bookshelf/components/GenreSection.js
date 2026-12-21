import BookCard from './BookCard';

export default function GenreSection({ label, books, onToggleRead, onChangeRating, onDelete }) {
  return (
    <section className="genre-section">
      <h2>{label} <span>({books.length}권)</span></h2>
      {books.length === 0 ? (
        <p className="empty-message">아직 등록된 책이 없습니다.</p>
      ) : (
        <div className="book-grid">
          {books.map((book) => (
            <BookCard
              key={book.id}
              {...book}
              onToggleRead={onToggleRead}
              onChangeRating={onChangeRating}
              onDelete={onDelete}
            />
          ))}
        </div>
      )}
    </section>
  );
}
