import books from '@/data/books';

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function getBooks() {
  'use cache';
  await delay(600);
  return books;
}

export async function getBook(id) {
  'use cache';
  await delay(400);
  return books.find((book) => book.id === Number(id));
}
