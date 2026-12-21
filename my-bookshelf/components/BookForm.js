'use client';

import { useState } from 'react';
import { genres } from '@/data/books';

export default function BookForm({ onAdd }) {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [genre, setGenre] = useState('novel');

  function handleSubmit(e) {
    e.preventDefault();

    if (!title.trim()) return;

    onAdd({
      id: Date.now(),
      title: title.trim(),
      author: author.trim(),
      genre,
      rating: 0,
      isRead: false,
      isBest: false,
      isCustom: true,
    });

    setTitle('');
    setAuthor('');
    setGenre('novel');
  }

  return (
    <form className="book-form" onSubmit={handleSubmit}>
      <h2>새 책 추가</h2>
      <div className="form-row">
        <label>
          제목
          <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="책 제목" required />
        </label>
        <label>
          저자
          <input type="text" value={author} onChange={(e) => setAuthor(e.target.value)} placeholder="저자 이름" />
        </label>
        <label>
          장르
          <select aria-label="장르" value={genre} onChange={(e) => setGenre(e.target.value)}>
            {genres.filter((item) => item.key !== 'all').map((item) => (
              <option key={item.key} value={item.key}>{item.label}</option>
            ))}
          </select>
        </label>
        <button type="submit" className="primary" disabled={!title.trim()}>추가</button>
      </div>
    </form>
  );
}
