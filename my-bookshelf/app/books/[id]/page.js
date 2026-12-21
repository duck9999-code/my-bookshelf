import Link from 'next/link';
import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import books, { genres } from '@/data/books';
import { getBook } from '@/lib/books';

export function generateStaticParams() {
  return books.map((book) => ({ id: String(book.id) }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const book = await getBook(id);
  return { title: book ? book.title : '책을 찾을 수 없음' };
}

async function BookDetail({ params }) {
  const { id } = await params;
  const book = await getBook(id);

  if (!book) notFound();

  const genreName = genres.find((genre) => genre.key === book.genre)?.label || book.genre;
  const stars = '★'.repeat(book.rating) + '☆'.repeat(5 - book.rating);

  return (
    <article className="detail-card">
      <span className="genre-label">{genreName}</span>
      <h1>{book.title}</h1>
      <p className="author">저자: {book.author}</p>
      <p className="detail-rating">{stars} <span>{book.rating}/5</span></p>
      <h2>책 소개</h2>
      <p>{book.desc}</p>
      <p className="subtitle">별점은 초기 도서 데이터 기준이며, 개인 독서 기록은 책장에서 관리합니다.</p>
    </article>
  );
}

export default function BookDetailPage({ params }) {
  return (
    <main>
      <Link className="back-link" href="/">← 책 목록으로 돌아가기</Link>
      <Suspense fallback={<p className="empty-message">책 정보를 불러오는 중...</p>}>
        <BookDetail params={params} />
      </Suspense>
    </main>
  );
}
