import { getBooks } from '@/lib/books';
import BookShelf from '@/components/BookShelfNoSSR';

export default async function Home() {
  const books = await getBooks();

  return (
    <main>
      <h1>📚 나의 책장</h1>
      <p className="subtitle">나만의 소중한 책들을 기록하는 공간입니다.</p>
      <BookShelf books={books} />
    </main>
  );
}
