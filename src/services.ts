/**
 * Frontend data boundary. The capstone deck names PostgreSQL, manual data-model
 * design, OpenAPI generation and AI-augmented backend services. This frontend
 * currently runs against mock data; replace these functions with fetch clients
 * generated from the agreed OpenAPI contract when backend endpoints exist.
 */
import { books, type Book } from './data/books';

export const bookstoreService = {
  async listBooks(): Promise<Book[]> { return Promise.resolve(books); },
  async getBook(id: number): Promise<Book | undefined> { return Promise.resolve(books.find(book => book.id === id)); },
  async searchBooks(term: string): Promise<Book[]> {
    const q = term.trim().toLowerCase();
    return Promise.resolve(q ? books.filter(book => `${book.title} ${book.author} ${book.category}`.toLowerCase().includes(q)) : books);
  }
};
