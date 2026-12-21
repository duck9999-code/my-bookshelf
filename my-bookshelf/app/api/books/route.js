import books from '@/data/books';

export async function GET(request) {
  const genre = request.nextUrl.searchParams.get('genre');
  const filtered = genre ? books.filter((book) => book.genre === genre) : books;
  return Response.json(filtered);
}
