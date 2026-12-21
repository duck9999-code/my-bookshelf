'use client';

import { useState, useEffect } from 'react';
import { genres } from '@/data/books';
import GenreSection from '@/components/GenreSection';
import BookForm from '@/components/BookForm';

const STORAGE_KEY = 'my-bookshelf-books';

export default function BookShelf({ books: initialBooks }) {
  const [books, setBooks] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      const parsed = saved ? JSON.parse(saved) : null;
      return Array.isArray(parsed) ? parsed : initialBooks;
    } catch {
      return initialBooks;
    }
  });
  const [search, setSearch] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('all');

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(books));
  }, [books]);

  const totalBooks = books.length;
  const readBooks = books.filter((book) => book.isRead).length;
  const progress = totalBooks === 0 ? 0 : Math.round((readBooks / totalBooks) * 100);
  const bestRatedBooks = books.filter((book) => book.rating === 5);

  const filteredBooks = books.filter((book) => {
    const matchesSearch = book.title.toLowerCase().includes(search.toLowerCase().trim());
    const matchesGenre = selectedGenre === 'all' || book.genre === selectedGenre;
    return matchesSearch && matchesGenre;
  });

  function toggleRead(id) {
    setBooks((prev) => prev.map((book) => book.id === id ? { ...book, isRead: !book.isRead } : book));
  }

  function changeRating(id, rating) {
    setBooks((prev) => prev.map((book) => book.id === id ? { ...book, rating } : book));
  }

  function addBook(book) {
    setBooks((prev) => [...prev, book]);
    setSearch('');
    setSelectedGenre('all');
  }

  function deleteBook(id) {
    setBooks((prev) => prev.filter((book) => book.id !== id));
  }

  return (
    <>
      <section className="stats">
        <h2>📊 나의 독서 현황</h2>
        <div className="stats-grid">
          <div>전체 책 <strong>{totalBooks}<small>권</small></strong></div>
          <div>다 읽은 책 <strong>{readBooks}<small>권</small></strong></div>
          <div>독서 진행률 <strong>{progress}<small>%</small></strong></div>
        </div>
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${progress}%` }} />
        </div>
      </section>

      {bestRatedBooks.length > 0 && (
        <p className="notice">⭐ 최고의 별점 5점 책: {bestRatedBooks.map((book) => book.title).join(', ')}</p>
      )}

      <BookForm onAdd={addBook} />

      <section className="bookshelf">
        <h2>📚 책 목록</h2>
        <div className="search-box">
          <span>🔍</span>
          <input
            type="text"
            aria-label="책 제목 검색"
            placeholder="책 제목을 검색하세요"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="category-tabs">
          {genres.map((genre) => (
            <button
              key={genre.key}
              type="button"
              onClick={() => setSelectedGenre(genre.key)}
              className={selectedGenre === genre.key ? 'tab active' : 'tab'}
            >
              {genre.label}
            </button>
          ))}
        </div>

        <div className="result-info">
          <h2>검색 결과</h2>
          <span>총 <strong>{filteredBooks.length}</strong>권</span>
        </div>

        {filteredBooks.length === 0 ? (
          <div className="empty-message">
            <h3>검색 결과가 없습니다.</h3>
            <p>다른 책 제목이나 장르를 선택해 보세요.</p>
          </div>
        ) : (
          genres
            .filter((genre) => genre.key !== 'all' && (selectedGenre === 'all' || selectedGenre === genre.key))
            .map((genre) => (
              <GenreSection
                key={genre.key}
                label={genre.label}
                books={filteredBooks.filter((book) => book.genre === genre.key)}
                onToggleRead={toggleRead}
                onChangeRating={changeRating}
                onDelete={deleteBook}
              />
            ))
        )}
      </section>
    </>
  );
}
